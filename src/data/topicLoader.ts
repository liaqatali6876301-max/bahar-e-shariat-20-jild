import type { TopicFullData, TopicMeta } from './topicsManifest';

interface ChunkPayload {
  chunkId: number;
  byTopic: Record<string, TopicFullData>;
}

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
  const promise = fetch(`/data/topics/chunk-${padded}.json`)
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as ChunkPayload;
      chunkCache.set(chunkId, data.byTopic);
      chunkInflight.delete(chunkId);
      return data.byTopic;
    })
    .catch((err) => {
      chunkInflight.delete(chunkId);
      throw err;
    });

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
