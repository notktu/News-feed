'use client';

import { useState } from 'react';

export default function RefreshButton() {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const run = async () => {
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch('/api/ingest/rss', { method: 'POST' });
      const json = await res.json();
      setMsg(json.ok ? `Refreshed: ingested ${json.ingested}` : `Error: ${json.error}`);
    } catch (e) {
      setMsg('Error: failed to refresh');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-3 mb-4">
      <button
        onClick={run}
        disabled={loading}
        className="rounded-xl border px-4 py-2 hover:shadow-sm disabled:opacity-50"
      >
        {loading ? 'Refreshing…' : 'Refresh news'}
      </button>
      {msg && <span className="text-sm text-gray-400">{msg}</span>}
    </div>
  );
}
