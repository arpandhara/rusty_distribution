import { useCallback, useEffect, useState } from 'react';

const EMPTY_STATE = {
  windows: {
    available: false,
    fileName: 'rusty.exe',
    sizeBytes: null,
    sha256: null,
    url: null,
  },
  linux: {
    available: false,
    fileName: 'rusty-linux-x86_64.tar.gz',
    sizeBytes: null,
    sha256: null,
    url: null,
  },
};

export function useDownloads() {
  const [data, setData] = useState(EMPTY_STATE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/downloads', {
        signal,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }
      const json = await response.json();
      setData({
        windows: json.windows ?? EMPTY_STATE.windows,
        linux: json.linux ?? EMPTY_STATE.linux,
      });
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      setError(err instanceof Error ? err.message : 'Unable to load downloads.');
    } finally {
      if (!signal || !signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const refresh = useCallback(() => {
    load();
  }, [load]);

  return { data, loading, error, refresh };
}
