#!/usr/bin/env node
/**
 * Pushes the theme's editorial journal posts and policy pages to WordPress
 * (api.beau.pk) through the WP REST API using an Application Password.
 *
 * Dry-run by default — prints a plan and writes nothing:
 *   node scripts/sync-wp-content.mjs
 *
 * Apply:
 *   node scripts/sync-wp-content.mjs --apply
 *
 * Optional flags:
 *   --posts-only    only sync journal posts
 *   --pages-only    only sync policy pages
 *   --base-url URL  override WP_BASE_URL
 *
 * Requires WP_USERNAME and WP_APP_PASSWORD (Users → Profile → Application
 * Passwords in wp-admin). Reads .env.local / .env / process.env.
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
  postsOnly: process.argv.includes('--posts-only'),
  pagesOnly: process.argv.includes('--pages-only'),
  help: process.argv.includes('--help') || process.argv.includes('-h'),
  baseUrl: readOption('--base-url'),
};

if (options.help) {
  console.log(`Usage: node scripts/sync-wp-content.mjs [--apply] [--posts-only] [--pages-only] [--base-url URL]

Without --apply this is a dry run.

Requires WP_USERNAME and WP_APP_PASSWORD (WordPress Application Password) in
.env.local, .env, or the shell environment.`);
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

const baseUrl = (
  options.baseUrl ??
  process.env.WP_BASE_URL ??
  process.env.WOO_BASE_URL ??
  'https://api.beau.pk'
)
  .trim()
  .replace(/\/+$/, '');
const username = process.env.WP_USERNAME?.trim();
const appPassword = process.env.WP_APP_PASSWORD?.trim();

if (!username || !appPassword) {
  console.error(
    'Missing WordPress credentials. Add WP_USERNAME and WP_APP_PASSWORD (Application Password from wp-admin → Users → Profile) to .env.local.',
  );
  process.exit(1);
}

const authorization = `Basic ${Buffer.from(`${username}:${appPassword}`).toString('base64')}`;

/* -------------------------------- Local data ------------------------------ */

function loadModuleExport(file, exportName) {
  const source = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const moduleScope = { exports: {} };
  new vm.Script(`(function (exports, module) {\n${compiled}\n})`).runInThisContext()(
    moduleScope.exports,
    moduleScope,
  );
  if (!moduleScope.exports[exportName]) {
    throw new Error(`Could not read ${exportName} from ${file}`);
  }
  return moduleScope.exports[exportName];
}

/* --------------------------------- Helpers -------------------------------- */

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sectionsToHtml(sections, paragraphsKey = 'text') {
  return (sections ?? [])
    .map((section) => {
      const heading = section.heading ? `<h2>${escapeHtml(section.heading)}</h2>` : '';
      const blocks = Array.isArray(section.paragraphs)
        ? section.paragraphs
        : [section[paragraphsKey]];
      const body = blocks
        .filter(Boolean)
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join('\n');
      return `${heading}\n${body}`.trim();
    })
    .filter(Boolean)
    .join('\n\n');
}

function textOf(html) {
  return String(html ?? '')
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#8211;/g, '–')
    .replace(/&#8217;/g, '’')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/* ---------------------------------- API ----------------------------------- */

async function wp(pathname, { method = 'GET', body, headers = {}, retry = true } = {}) {
  const attempts = method === 'GET' || retry ? 3 : 1;
  let lastError;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    let response;
    try {
      response = await fetch(`${baseUrl}/wp-json/wp/v2${pathname}`, {
        method,
        headers: {
          Accept: 'application/json',
          Authorization: authorization,
          ...(body && !(body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
          ...headers,
        },
        body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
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
    if (response.status < 500 || !retry || attempt === attempts) throw error;
    lastError = error;
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  throw lastError;
}

async function uploadImage(imagePath, title) {
  const cleanPath = imagePath.replace(/^\//, '');
  const filePath = path.join(ROOT, 'public', cleanPath);
  if (!fs.existsSync(filePath)) throw new Error(`Image not found: ${filePath}`);
  const extension = path.extname(filePath).toLowerCase();
  const mime = extension === '.png' ? 'image/png' : 'image/jpeg';
  const form = new FormData();
  form.append('file', new Blob([fs.readFileSync(filePath)], { type: mime }), path.basename(filePath));
  form.append('title', title);
  form.append('alt_text', title);
  const media = await wp('/media', { method: 'POST', body: form, retry: false });
  if (!media?.id) throw new Error('Media upload did not return an id');
  return media.id;
}

async function ensureCategory(name) {
  const slug = slugify(name);
  const found = await wp(`/categories?slug=${encodeURIComponent(slug)}&_fields=id,name,slug`);
  if (Array.isArray(found) && found[0]?.id) return found[0].id;
  const created = await wp('/categories', { method: 'POST', body: { name, slug }, retry: false });
  console.log(`  + created category "${name}" (#${created.id})`);
  return created.id;
}

/* ---------------------------------- Posts --------------------------------- */

async function syncPosts() {
  const entries = loadModuleExport('src/data/catalog.ts', 'JOURNAL_ENTRIES');
  console.log(`\nJournal posts (${entries.length})`);

  for (const entry of entries) {
    const content = sectionsToHtml(entry.sections);
    const existingList = await wp(
      `/posts?slug=${encodeURIComponent(entry.slug)}&_fields=id,slug,title,content,featured_media`,
    );
    const existing = Array.isArray(existingList) ? existingList[0] : null;

    const sameTitle = existing && textOf(existing.title?.rendered) === entry.title;
    const sameContent = existing && textOf(existing.content?.rendered) === textOf(content);
    const hasImage = Boolean(existing?.featured_media);

    if (existing && sameTitle && sameContent && hasImage) {
      console.log(`· ${entry.slug} — up to date`);
      continue;
    }

    console.log(`${existing ? '~' : '+'} ${entry.slug} — ${existing ? 'would update' : 'would create'}${hasImage ? '' : ' (adds featured image)'}`);
    if (!options.apply) continue;

    const categoryId = await ensureCategory(entry.category);
    let featuredMedia = existing?.featured_media ?? 0;
    if (!featuredMedia) {
      featuredMedia = await uploadImage(entry.image, entry.title);
    }

    const payload = {
      title: entry.title,
      slug: entry.slug,
      excerpt: entry.excerpt,
      content,
      status: 'publish',
      categories: [categoryId],
      featured_media: featuredMedia,
    };

    if (existing) {
      await wp(`/posts/${existing.id}`, { method: 'POST', body: payload, retry: false });
    } else {
      await wp('/posts', { method: 'POST', body: payload, retry: false });
    }
    console.log('  ✓ synced');
  }
}

/* ---------------------------------- Pages --------------------------------- */

const PAGE_SLUGS = {
  'shipping-returns': 'returns-exchanges',
  terms: 'terms-conditions',
  privacy: 'privacy-policy-2',
};

async function syncPages() {
  const policies = loadModuleExport('src/data/policies.ts', 'POLICIES');
  console.log(`\nPolicy pages (${policies.length})`);

  for (const policy of policies) {
    const wpSlug = PAGE_SLUGS[policy.slug] ?? policy.slug;
    const content = `<p><strong>${escapeHtml(policy.intro)}</strong></p>\n\n${sectionsToHtml(
      policy.sections,
      'paragraphs',
    )}`;
    const existingList = await wp(
      `/pages?slug=${encodeURIComponent(wpSlug)}&_fields=id,slug,title,content`,
    );
    const existing = Array.isArray(existingList) ? existingList[0] : null;

    const sameTitle = existing && textOf(existing.title?.rendered) === policy.title;
    const sameContent = existing && textOf(existing.content?.rendered) === textOf(content);

    if (existing && sameTitle && sameContent) {
      console.log(`· ${wpSlug} — up to date`);
      continue;
    }

    console.log(`${existing ? '~' : '+'} ${wpSlug} — ${existing ? 'would update' : 'would create'}`);
    if (!options.apply) continue;

    const payload = {
      title: policy.title,
      slug: wpSlug,
      content,
      status: 'publish',
    };

    if (existing) {
      await wp(`/pages/${existing.id}`, { method: 'POST', body: payload, retry: false });
    } else {
      await wp('/pages', { method: 'POST', body: payload, retry: false });
    }
    console.log('  ✓ synced');
  }
}

/* ---------------------------------- Main ---------------------------------- */

console.log(`${options.apply ? 'Applying' : 'Dry run:'} WordPress content against ${baseUrl}`);
if (!options.apply) console.log('No changes will be written. Re-run with --apply to update WordPress.\n');

let failed = false;
try {
  if (!options.pagesOnly) await syncPosts();
  if (!options.postsOnly) await syncPages();
} catch (error) {
  failed = true;
  console.error(`\nSync failed: ${error.message}`);
  if (error.status === 401 || error.status === 403) {
    console.error(
      'Check WP_USERNAME and WP_APP_PASSWORD — the user needs permission to create posts, media and pages.',
    );
  }
}

console.log(
  failed
    ? '\nFinished with errors.'
    : options.apply
      ? '\nWordPress content sync complete.'
      : '\nDry run complete. Re-run with --apply to write to WordPress.',
);
process.exit(failed ? 1 : 0);
