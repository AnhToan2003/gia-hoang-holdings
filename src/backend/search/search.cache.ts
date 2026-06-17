// requires: npm install ioredis

type RedisClient = {
  get(key: string): Promise<string | null>;
  setex(key: string, ttl: number, value: string): Promise<unknown>;
  del(key: string): Promise<unknown>;
};

// eslint-disable-next-line prefer-const
let _redis: RedisClient | null = null;

async function client(): Promise<RedisClient | null> {
  if (!process.env.REDIS_URL) return null;
  if (_redis) return _redis;
  /*
  Phase 8 — real implementation:
  const { default: Redis } = await import("ioredis");
  _redis = new Redis(process.env.REDIS_URL, { lazyConnect: true, maxRetriesPerRequest: 1 });
  */
  return null;
}

export const TTL = {
  search:  60,   // 1 min — search results change frequently
  listing: 300,  // 5 min — paginated lists
  detail:  600,  // 10 min — single record
} as const;

export async function cacheGet<T>(key: string): Promise<T | null> {
  const c = await client();
  if (!c) return null;
  try {
    const raw = await c.get(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch { return null; }
}

export async function cacheSet<T>(key: string, value: T, ttl: number): Promise<void> {
  const c = await client();
  if (!c) return;
  try { await c.setex(key, ttl, JSON.stringify(value)); }
  catch { /* cache failure is non-fatal */ }
}

export async function cacheDelete(key: string): Promise<void> {
  const c = await client();
  if (!c) return;
  try { await c.del(key); }
  catch { /* non-fatal */ }
}

export function buildKey(prefix: string, params: Record<string, unknown>): string {
  const sorted = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null)
    .sort(([a], [b]) => a.localeCompare(b));
  return `${prefix}:${JSON.stringify(sorted)}`;
}
