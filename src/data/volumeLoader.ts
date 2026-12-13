import { FullVolumeArchive, SawalnamaEntry } from './types';

const archiveCache = new Map<number, FullVolumeArchive>();
const pendingRequests = new Map<number, Promise<FullVolumeArchive>>();

const sawalnamaCache = new Map<number, SawalnamaEntry[]>();
const pendingSawalnama = new Map<number, Promise<SawalnamaEntry[]>>();

export async function loadFullVolumeArchive(
  volumeNumber: number
): Promise<FullVolumeArchive> {
  const cached = archiveCache.get(volumeNumber);
  if (cached) {
    return cached;
  }

  const inFlight = pendingRequests.get(volumeNumber);
  if (inFlight) {
    return inFlight;
  }

  const folderName = `jild-${String(volumeNumber).padStart(2, '0')}`;
  const promise = fetch(`/data/volumes/${folderName}.json`)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      return res.json() as Promise<FullVolumeArchive>;
    })
    .then((data) => {
      archiveCache.set(volumeNumber, data);
      pendingRequests.delete(volumeNumber);
      return data;
    })
    .catch((err) => {
      pendingRequests.delete(volumeNumber);
      throw err;
    });

  pendingRequests.set(volumeNumber, promise);
  return promise;
}

export function getCachedVolumeArchive(
  volumeNumber: number
): FullVolumeArchive | undefined {
  return archiveCache.get(volumeNumber);
}

export async function loadVolumeSawalnama(
  volumeNumber: number
): Promise<SawalnamaEntry[]> {
  const cached = sawalnamaCache.get(volumeNumber);
  if (cached) {
    return cached;
  }

  const inFlight = pendingSawalnama.get(volumeNumber);
  if (inFlight) {
    return inFlight;
  }

  const folderName = `jild-${String(volumeNumber).padStart(2, '0')}`;
  const promise = fetch(`/data/sawalnama/${folderName}.json`)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      return res.json() as Promise<SawalnamaEntry[]>;
    })
    .then((data) => {
      sawalnamaCache.set(volumeNumber, data);
      pendingSawalnama.delete(volumeNumber);
      return data;
    })
    .catch((err) => {
      pendingSawalnama.delete(volumeNumber);
      throw err;
    });

  pendingSawalnama.set(volumeNumber, promise);
  return promise;
}

export function getCachedVolumeSawalnama(
  volumeNumber: number
): SawalnamaEntry[] | undefined {
  return sawalnamaCache.get(volumeNumber);
}
