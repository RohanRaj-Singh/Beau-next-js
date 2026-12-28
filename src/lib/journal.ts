import { JOURNAL_ENTRIES } from '@/data/catalog';
import { withMemoryCache } from '@/lib/cache';
import type { JournalEntry, JournalSection } from '@/lib/types';
import { stripHtml } from '@/lib/utils';

const WP_BASE_URL = (process.env.WOO_BASE_URL ?? 'https://api.beau.pk').replace(/\/$/, '');

const FALLBACK_IMAGES = [
  '/beau/editorial/mood-02.jpeg',
  '/beau/editorial/mood-05.jpeg',
  '/beau/editorial/still-01.jpg',
  '/beau/editorial/mood-01.jpeg',
  '/beau/editorial/mood-03.jpeg',
];

/** Demo/placeholder WordPress posts that should not surface on the storefront. */
const PLACEHOLDER_POST =
  /monotonectally|synergistically|compellingly|credibly customize|holisticly|energistically|conveniently embrace|dramatically implement|crafting captivating headlines|the art of drawing readers|mastering the first impression|lorem ipsum/i;

interface WpPost {
  id: number;
  slug: string;
  date: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  categories?: number[];
  _embedded?: {
    'wp:featuredmedia'?: { source_url?: string }[];
  };
}

function htmlToSections(html: string): JournalSection[] {
  const blocks: JournalSection[] = [];
  const pattern = /<(h[1-6]|p)[^>]*>([\s\S]*?)<\/\1>/gi;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(html))) {
    const tag = match[1].toLowerCase();
    const text = stripHtml(match[2] ?? '');
    if (!text) continue;

    if (tag.startsWith('h')) {
      blocks.push({ heading: text, text: '' });
    } else {
      const last = blocks[blocks.length - 1];
      if (last && last.heading && !last.text) {
        last.text = text;
      } else {
        blocks.push({ text });
      }
    }
  }

  return blocks.filter((block) => block.text);
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-PK', { month: 'long', year: 'numeric' });
}

function estimateReadTime(sections: JournalSection[]): string {
  const words = sections.reduce(
    (count, section) => count + `${section.heading ?? ''} ${section.text}`.split(/\s+/).length,
    0,
  );
  return `${Math.max(2, Math.round(words / 200))} min read`;
}

async function getRemoteJournalEntries(): Promise<JournalEntry[]> {
  return withMemoryCache(
    'wp:journal-posts',
    async () => {
      const [postsResponse, categoriesResponse] = await Promise.all([
        fetch(`${WP_BASE_URL}/wp-json/wp/v2/posts?per_page=30&_embed=wp:featuredmedia`, {
          next: { revalidate: 600 },
          signal: AbortSignal.timeout(10000),
          headers: { Accept: 'application/json' },
        }),
        fetch(`${WP_BASE_URL}/wp-json/wp/v2/categories?per_page=100&_fields=id,name`, {
          next: { revalidate: 600 },
          signal: AbortSignal.timeout(10000),
          headers: { Accept: 'application/json' },
        }).catch(() => null),
      ]);

      if (!postsResponse.ok) {
        throw new Error(`WordPress posts responded with ${postsResponse.status}`);
      }
      const posts = (await postsResponse.json()) as WpPost[];
      if (!Array.isArray(posts) || posts.length === 0) return [];

      const categoryById = new Map<number, string>();
      if (categoriesResponse?.ok) {
        const categories = (await categoriesResponse.json()) as { id: number; name: string }[];
        for (const category of categories) {
          categoryById.set(category.id, stripHtml(category.name));
        }
      }

      const entries: JournalEntry[] = [];
      for (let index = 0; index < posts.length; index++) {
        const post = posts[index];
        const title = stripHtml(post.title?.rendered ?? '');
        const sections = htmlToSections(post.content?.rendered ?? '');
        const text = `${title} ${sections.map((section) => section.text).join(' ')}`;

        if (!title || sections.length === 0 || PLACEHOLDER_POST.test(text)) continue;

        const excerpt =
          stripHtml(post.excerpt?.rendered ?? '') || sections[0].text.slice(0, 180);
        const image =
          post._embedded?.['wp:featuredmedia']?.[0]?.source_url ??
          FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
        const categoryName = (post.categories ?? [])
          .map((id) => categoryById.get(id))
          .find(Boolean);

        entries.push({
          slug: post.slug,
          title,
          excerpt,
          category: categoryName ?? 'Journal',
          readTime: estimateReadTime(sections),
          image,
          date: formatDate(post.date),
          sections,
        });
      }

      return entries;
    },
    () => [],
  );
}

/**
 * Journal articles come from the WordPress site when real posts exist there,
 * otherwise the curated editorial entries in the catalogue are used.
 */
export async function getJournalEntries(): Promise<JournalEntry[]> {
  const remote = await getRemoteJournalEntries();
  return remote.length > 0 ? remote : JOURNAL_ENTRIES;
}

export async function getJournalEntry(slug: string): Promise<JournalEntry | undefined> {
  const entries = await getJournalEntries();
  return entries.find((entry) => entry.slug === slug);
}
