import type { TopicFullData, TopicMeta } from './topicsManifest';

interface ChunkPayload {
  chunkId: number;
  byTopic: Record<string, TopicFullData>;
}

const TOPICS_CACHE_NAME = 'bahar-topics-data-v1';
const chunkCache = new Map<number, Record<string, TopicFullData>>();
const chunkInflight = new Map<number, Promise<Record<string, TopicFullData>>>();

export function getCachedTopicChunk(
  chunkId: number
): Record<string, TopicFullData> | undefined {
  return chunkCache.get(chunkId);
}

export function getCachedTopicData(
  topic: TopicMeta
): TopicFullData | undefined {
  return chunkCache.get(topic.chunkId)?.[topic.id];
}

export async function loadTopicChunk(
  chunkId: number
): Promise<Record<string, TopicFullData>> {
  const cached = chunkCache.get(chunkId);
  if (cached) return cached;

  const existing = chunkInflight.get(chunkId);
  if (existing) return existing;

  const padded = String(chunkId).padStart(2, '0');
  const url = `/data/topics/chunk-${padded}.json`;

  const promise = (async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const resClone = res.clone();
      const data = (await res.json()) as ChunkPayload;
      chunkCache.set(chunkId, data.byTopic);
      if (typeof window !== 'undefined' && 'caches' in window) {
        caches
          .open(TOPICS_CACHE_NAME)
          .then((cache) => cache.put(url, resClone))
          .catch(() => {});
      }
      return data.byTopic;
    } catch (err) {
      if (typeof window !== 'undefined' && 'caches' in window) {
        const cacheHit = await caches.match(url);
        if (cacheHit) {
          const data = (await cacheHit.json()) as ChunkPayload;
          chunkCache.set(chunkId, data.byTopic);
          return data.byTopic;
        }
      }
      throw err;
    } finally {
      chunkInflight.delete(chunkId);
    }
  })();

  chunkInflight.set(chunkId, promise);
  return promise;
}

export async function loadTopicData(topic: TopicMeta): Promise<TopicFullData> {
  const byTopic = await loadTopicChunk(topic.chunkId);
  const entry = byTopic[topic.id];
  if (!entry) {
    throw new Error(`Topic ${topic.id} not found in chunk ${topic.chunkId}`);
  }
  return entry;
}
