import { useCallback, useEffect, useState } from 'react';

const EMPTY_STATE = {
  windows: { available: false, fileName: 'Windows installer (.exe)' },
  linux: { available: false, fileName: 'Ubuntu installer (.deb)' },
  arch: { available: false, fileName: 'Arch Linux installer (.pkg.tar.zst)' },
  fedora: { available: false, fileName: 'Fedora installer (.rpm)' },
  macos: { available: false, fileName: 'Apple Silicon installer (.pkg)' },
  'macos-intel': { available: false, fileName: 'Intel installer (.pkg)' },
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
        macos: json.macos ?? EMPTY_STATE.macos,
        'macos-intel': json['macos-intel'] ?? EMPTY_STATE['macos-intel'],
        windows: json.windows ?? EMPTY_STATE.windows,
        linux: json.linux ?? EMPTY_STATE.linux,
        arch: json.arch ?? EMPTY_STATE.arch,
        fedora: json.fedora ?? EMPTY_STATE.fedora,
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
