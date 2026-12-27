#!/usr/bin/env node
/**
 * Pushes the editorial catalogue (src/data/catalog.ts) into WooCommerce.
 *
 * Dry-run by default — prints a diff and writes nothing.
 *   node scripts/sync-woo-products.mjs
 *
 * Apply changes (after reviewing the preview):
 *   node scripts/sync-woo-products.mjs --apply
 *
 * Optional flags:
 *   --prices       also sync regular_price / sale_price from the catalogue
 *   --categories   also create/assign the editorial product categories
 *   --ids 790,784  limit to specific WooCommerce product IDs
 *   --base-url URL override WOO_BASE_URL for this run
 *
 * Reads WOO_BASE_URL, WC_CONSUMER_KEY and WC_CONSUMER_SECRET from the
 * environment, .env.local, or .env (in that order).
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

import ts from 'typescript';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function readOption(name) {
  const withEquals = process.argv.find((arg) => arg.startsWith(`${name}=`));
  if (withEquals) return withEquals.slice(name.length + 1);
  const index = process.argv.indexOf(name);
  if (index !== -1 && process.argv[index + 1] && !process.argv[index + 1].startsWith('--')) {
    return process.argv[index + 1];
  }
  return undefined;
}

const options = {
  apply: process.argv.includes('--apply'),
  prices: process.argv.includes('--prices'),
  categories: process.argv.includes('--categories'),
  help: process.argv.includes('--help') || process.argv.includes('-h'),
  baseUrl: readOption('--base-url'),
  ids: readOption('--ids')
    ?.split(',')
    .map((value) => Number(value.trim()))
    .filter((value) => Number.isInteger(value) && value > 0),
};

if (options.help) {
  console.log(`Usage: node scripts/sync-woo-products.mjs [--apply] [--prices] [--categories] [--ids 790,784] [--base-url URL]

Without --apply this is a dry run: it prints what would change and writes nothing.
--prices      sync regular_price and sale_price from src/data/catalog.ts
--categories  create missing categories and assign them to products
--ids         only process the listed WooCommerce product IDs
--base-url    override WOO_BASE_URL (useful for a staging store)

Requires WOO_BASE_URL, WC_CONSUMER_KEY and WC_CONSUMER_SECRET in .env.local,
.env, or the shell environment.`);
  process.exit(0);
}

/* ---------------------------------- Env ----------------------------------- */

for (const file of ['.env.local', '.env']) {
  const filePath = path.join(ROOT, file);
  if (!fs.existsSync(filePath)) continue;
  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    const [, key, rawValue] = match;
    if (process.env[key] !== undefined) continue;
    let value = rawValue.trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}

const baseUrl = (options.baseUrl ?? process.env.WOO_BASE_URL ?? '').trim().replace(/\/+$/, '');
const consumerKey = process.env.WC_CONSUMER_KEY?.trim();
const consumerSecret = process.env.WC_CONSUMER_SECRET?.trim();

if (!baseUrl || !consumerKey || !consumerSecret) {
  console.error(
    'Missing WooCommerce credentials. Set WOO_BASE_URL, WC_CONSUMER_KEY and WC_CONSUMER_SECRET in .env.local (or the environment).',
  );
  process.exit(1);
}

const authorization = `Basic ${Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64')}`;

/* -------------------------------- Catalogue ------------------------------- */

function loadCatalog() {
  const source = fs.readFileSync(path.join(ROOT, 'src/data/catalog.ts'), 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const catalogModule = { exports: {} };
  const run = new vm.Script(
    `(function (exports, module) {\n${compiled}\n})`,
  ).runInThisContext();
  run(catalogModule.exports, catalogModule);
  if (!Array.isArray(catalogModule.exports.PRODUCTS)) {
    throw new Error('Could not read PRODUCTS from src/data/catalog.ts');
  }
  return catalogModule.exports.PRODUCTS;
}

/* --------------------------------- Helpers -------------------------------- */

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&#8217;/g, '’')
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”');
}

function textContent(value) {
  return decodeEntities(
    String(value ?? '')
      .replace(/<[^>]*>?/gm, ' ')
      .replace(/\s+/g, ' '),
  ).trim();
}

function snippet(value, max = 110) {
  const text = textContent(value);
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function priceString(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return '';
  return String(number);
}

/* ---------------------------------- API ----------------------------------- */

async function woo(pathname, { method = 'GET', body } = {}) {
  const attempts = method === 'POST' ? 1 : 3;
  let lastError;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    let response;
    try {
      response = await fetch(`${baseUrl}/wp-json/wc/v3${pathname}`, {
        method,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: authorization,
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(30000),
      });
    } catch (error) {
      lastError = new Error(`Could not reach ${baseUrl}: ${error.message}`);
      if (attempt < attempts) {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        continue;
      }
      throw lastError;
    }

    const text = await response.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = null;
      }
    }

    if (response.ok) return data;

    const message =
      data && typeof data === 'object' && data.message
        ? data.message
        : `${response.status} ${response.statusText}`;
    const error = new Error(`${method} ${pathname} failed (${response.status}): ${message}`);
    error.status = response.status;
    if (response.status < 500 || attempt === attempts) throw error;
    lastError = error;
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  throw lastError;
}

/* -------------------------------- Categories ------------------------------ */

const categoryCache = new Map();

async function resolveCategory(name, create) {
  if (categoryCache.has(name)) return categoryCache.get(name);
  const slug = slugify(name);
  const found = await woo(`/products/categories?slug=${encodeURIComponent(slug)}&per_page=100`);
  let category = Array.isArray(found) ? found[0] : null;
  if (!category && create) {
    category = await woo('/products/categories', { method: 'POST', body: { name, slug } });
    console.log(`  + created category "${name}" (#${category.id})`);
  }
  categoryCache.set(name, category ?? null);
  return category ?? null;
}

/* ---------------------------------- Diff ---------------------------------- */

function buildUpdate(product, current, category) {
  const payload = {};
  const changes = [];

  if (textContent(current.name) !== product.name) {
    payload.name = product.name;
    changes.push({ field: 'name', before: snippet(current.name), after: product.name });
  }

  if (textContent(current.short_description) !== product.shortDescription) {
    payload.short_description = product.shortDescription;
    changes.push({
      field: 'short_description',
      before: snippet(current.short_description),
      after: snippet(product.shortDescription),
    });
  }

  if (textContent(current.description) !== product.description) {
    payload.description = product.description;
    changes.push({
      field: 'description',
      before: snippet(current.description),
      after: snippet(product.description),
    });
  }

  const existingMeta = new Map((current.meta_data ?? []).map((entry) => [entry.key, entry]));
  const desiredMeta = [
    { key: '_beau_subtitle', value: product.subtitle },
    { key: '_beau_how_to_use', value: product.howToUse },
  ];
  const metaChanged = desiredMeta.filter(
    (entry) => String(existingMeta.get(entry.key)?.value ?? '') !== entry.value,
  );
  if (metaChanged.length > 0) {
    payload.meta_data = desiredMeta.map((entry) => {
      const existing = existingMeta.get(entry.key);
      return existing?.id ? { id: existing.id, key: entry.key, value: entry.value } : entry;
    });
    for (const entry of metaChanged) {
      changes.push({
        field: `meta:${entry.key}`,
        before: snippet(existingMeta.get(entry.key)?.value ?? '(empty)'),
        after: snippet(entry.value),
      });
    }
  }

  if (options.prices) {
    const desiredRegular = priceString(product.regularPrice);
    const desiredSale = product.price < product.regularPrice ? priceString(product.price) : '';
    const currentRegular = priceString(current.regular_price);
    const currentSale = priceString(current.sale_price);
    if (currentRegular !== desiredRegular || currentSale !== desiredSale) {
      payload.regular_price = desiredRegular;
      payload.sale_price = desiredSale;
      changes.push({
        field: 'price',
        before: `${currentRegular || '—'}${currentSale ? ` (sale ${currentSale})` : ''}`,
        after: `${desiredRegular}${desiredSale ? ` (sale ${desiredSale})` : ''}`,
      });
    }
  }

  if (options.categories) {
    const currentIds = (current.categories ?? []).map((item) => item.id);
    if (category && (currentIds.length !== 1 || currentIds[0] !== category.id)) {
      payload.categories = [{ id: category.id }];
      const before = (current.categories ?? []).map((item) => item.name).join(', ') || '(none)';
      changes.push({ field: 'categories', before, after: category.name });
    }
  }

  return { payload, changes };
}

/* ---------------------------------- Main ---------------------------------- */

const products = loadCatalog();
const targetProducts = options.ids?.length
  ? products.filter((product) => options.ids.includes(product.id))
  : products;

console.log(`${options.apply ? 'Applying' : 'Dry run:'} ${targetProducts.length} product(s) against ${baseUrl}`);
if (!options.apply) console.log('No changes will be written. Re-run with --apply to update WooCommerce.\n');

const backup = [];
let updated = 0;
let unchanged = 0;
let failed = 0;
const pendingCategories = new Set();

for (const product of targetProducts) {
  let current;
  try {
    current = await woo(`/products/${product.id}?context=edit`);
  } catch (error) {
    failed++;
    console.error(`! ${product.id} ${product.name}: could not fetch — ${error.message}`);
    continue;
  }

  backup.push(current);

  let category = null;
  let categoryNote = '';
  if (options.categories) {
    try {
      category = await resolveCategory(product.category, options.apply);
      if (!category) {
        categoryNote = `  ~ categories: "${product.category}" would be created`;
        pendingCategories.add(product.category);
      }
    } catch (error) {
      failed++;
      console.error(`! ${product.id}: category "${product.category}" lookup failed — ${error.message}`);
      continue;
    }
  }

  const { payload, changes } = buildUpdate(product, current, category);
  const hasChanges = changes.length > 0 || categoryNote.length > 0;

  if (!hasChanges) {
    unchanged++;
    console.log(`· ${product.id} ${product.name} — up to date`);
    continue;
  }

  console.log(`~ ${product.id} ${product.name}`);
  for (const change of changes) {
    console.log(`    ${change.field}`);
    console.log(`      - ${change.before}`);
    console.log(`      + ${change.after}`);
  }
  if (categoryNote) console.log(categoryNote);

  if (!options.apply) continue;

  if (Object.keys(payload).length === 0) {
    // Category was created above; retry now that we have its ID.
    const created = categoryCache.get(product.category);
    if (created) payload.categories = [{ id: created.id }];
  }

  try {
    await woo(`/products/${product.id}`, { method: 'PUT', body: payload });
    updated++;
    console.log(`    ✓ updated`);
  } catch (error) {
    failed++;
    console.error(`    ✗ update failed — ${error.message}`);
  }
}

if (options.apply && backup.length > 0) {
  const backupDir = path.join(ROOT, 'scripts', 'backups');
  fs.mkdirSync(backupDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = path.join(backupDir, `woo-products-${stamp}.json`);
  fs.writeFileSync(
    backupPath,
    JSON.stringify({ baseUrl, createdAt: new Date().toISOString(), products: backup }, null, 2),
  );
  console.log(`\nBackup of the previous WooCommerce data saved to ${path.relative(ROOT, backupPath)}`);
}

console.log(
  `\n${
    options.apply
      ? `Done: ${updated} updated, ${unchanged} unchanged, ${failed} failed.`
      : `Dry run: ${targetProducts.length - unchanged - failed} product(s) would be updated, ${unchanged} already up to date${
          pendingCategories.size ? `, ${pendingCategories.size} category(ies) would be created` : ''
        }.`
  }`,
);

process.exit(failed > 0 ? 1 : 0);
