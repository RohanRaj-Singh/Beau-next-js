interface CacheEntry {
  value: unknown;
  savedAt: number;
}

const globalStore = globalThis as typeof globalThis & {
  __beauMemoryCache?: Map<string, CacheEntry>;
};

/** Process-wide memory cache (survives across requests in one server instance). */
const store = (globalStore.__beauMemoryCache ??= new Map<string, CacheEntry>());

export function readMemoryCache<T>(key: string): T | undefined {
  return store.get(key)?.value as T | undefined;
}

export function writeMemoryCache<T>(key: string, value: T): T {
  store.set(key, { value, savedAt: Date.now() });
  return value;
}

/**
 * Serves fresh data when the loader succeeds and remembers it in memory.
 * If the backend is briefly unreachable, the last successful value is served
 * instead of an empty state; `fallback()` is only used on a cold instance.
 */
export async function withMemoryCache<T>(
  key: string,
  load: () => Promise<T>,
  fallback: () => T,
): Promise<T> {
  try {
    const value = await load();
    return writeMemoryCache(key, value);
  } catch (error) {
    const cached = readMemoryCache<T>(key);
    if (cached !== undefined) {
      console.warn(
        `[cache] serving last-known "${key}" after backend error: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      return cached;
    }
    return fallback();
  }
}
