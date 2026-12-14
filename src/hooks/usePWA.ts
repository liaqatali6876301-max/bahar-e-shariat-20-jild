import { useCallback, useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const TOTAL_TOPIC_CHUNKS = 20;
export const TOPICS_CACHE_NAME = 'bahar-topics-data-v1';

function getChunkUrl(chunkId: number): string {
  return `/data/topics/chunk-${String(chunkId).padStart(2, '0')}.json`;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);
  const [isIOS, setIsIOS] = useState<boolean>(false);

  useEffect(() => {
    const checkStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(checkStandalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = useCallback(async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    if (!deferredPrompt) return 'unavailable';
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return 'accepted';
    }
    return 'dismissed';
  }, [deferredPrompt]);

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

export function useOfflineBookSync() {
  const [cachedCount, setCachedCount] = useState<number>(0);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const checkCachedCount = useCallback(async () => {
    if (typeof window === 'undefined' || !('caches' in window)) return;
    try {
      let count = 0;
      for (let i = 1; i <= TOTAL_TOPIC_CHUNKS; i++) {
        const hit = await caches.match(getChunkUrl(i));
        if (hit) count++;
      }
      setCachedCount(count);
    } catch {
      // Ignore CacheStorage access restrictions
    }
  }, []);

  useEffect(() => {
    void checkCachedCount();
  }, [checkCachedCount]);

  const syncAllChunks = useCallback(async () => {
    if (isSyncing) return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setError('آف لائن ہونے کی وجہ سے باقی حصے ڈاؤن لوڈ نہیں ہو سکے؛ انٹرنیٹ آن کر کے دوبارہ کوشش کریں۔');
      return;
    }

    setIsSyncing(true);
    setError(null);

    try {
      const cache =
        'caches' in window ? await caches.open(TOPICS_CACHE_NAME) : null;
      let count = 0;

      for (let i = 1; i <= TOTAL_TOPIC_CHUNKS; i++) {
        const url = getChunkUrl(i);
        const existing = cache ? await cache.match(url) : await caches.match(url);
        if (existing) {
          count++;
          setCachedCount(count);
          continue;
        }

        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        if (cache) {
          await cache.put(url, res.clone());
        }
        count++;
        setCachedCount(count);
      }
    } catch {
      setError('کچھ حصے محفوظ نہ ہو سکے؛ انٹرنیٹ کنکشن چیک کر کے دوبارہ کوشش کریں۔');
      await checkCachedCount();
    } finally {
      setIsSyncing(false);
    }
  }, [isSyncing, checkCachedCount]);

  return {
    cachedCount,
    totalChunks: TOTAL_TOPIC_CHUNKS,
    isComplete: cachedCount >= TOTAL_TOPIC_CHUNKS,
    isSyncing,
    error,
    syncAllChunks,
    refreshStatus: checkCachedCount,
  };
}
