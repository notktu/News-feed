'use client';

import { useEffect, useState } from 'react';
import FeedCard from '@/components/FeedCard';
import type { FeedItem } from '@/types/feed';

export default function FeedClient() {
  const [items, setItems] = useState<FeedItem[] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchFeed = async (lat?: number, lng?: number) => {
      try {
        setErr(null);

        const base = '/api/feed';
        const url =
          lat != null && lng != null ? `${base}?lat=${lat}&lng=${lng}` : base;

        const res = await fetch(url, { cache: 'no-store' });
        const json: { items?: FeedItem[]; error?: string } = await res.json();

        if (!res.ok) throw new Error(json.error || 'Failed to load feed');

        if (!cancelled) setItems(json.items ?? []);
      } catch (e) {
        const msg = e instanceof Error ? e.message : 'Failed to load feed';
        if (!cancelled) {
          setErr(msg);
          setItems([]); // stop loading spinner
        }
      }
    };

    // ✅ Always load something immediately
    fetchFeed();

    // ✅ Then try to improve ranking with location (but never block UI)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchFeed(pos.coords.latitude, pos.coords.longitude),
        () => {
          /* ignore; already loaded without location */
        },
        { timeout: 5000 } // prevents hanging forever
      );
    }

    return () => {
      cancelled = true;
    };
  }, []);

  if (err) return <p className="text-red-400">{err}</p>;
  if (items === null) return <p className="text-zinc-400">Loading feed…</p>;
  if (!items.length) return <p className="text-zinc-400">No items yet.</p>;

  return (
    <div className="grid gap-4">
      {items.map((it) => (
        <FeedCard key={it.id || it.url} item={it} />
      ))}
    </div>
  );
}
