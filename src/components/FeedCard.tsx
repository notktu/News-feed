'use client';

import type { FeedItem } from "@/types/feed";

type Props = { item: FeedItem };

function fmtWhen(item: FeedItem) {
  const raw = item.kind === "event" ? item.start_time : item.published_at;
  if (!raw) return null;
  const d = new Date(raw);
  return d.toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

export default function FeedCard({ item }: Props) {
  const when = fmtWhen(item);

  return (
    <article className="rounded-2xl border border-white/10 bg-white/5 hover:bg-white/7 transition shadow-sm hover:shadow-md overflow-hidden">
      {item.image_url ? (
        <div className="relative">
          <img
            src={String(item.image_url)}
            alt={item.title}
            className="w-full h-44 object-cover"
            loading="lazy"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
      ) : null}

      <div className="p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
          <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10 uppercase tracking-wide">
            {item.kind}
          </span>

          {typeof item.km === "number" && (
            <span className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
              {item.km.toFixed(1)} km
            </span>
          )}

          {typeof item.score === "number" && (
            <span className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
              score {item.score.toFixed(3)}
            </span>
          )}

          {item.categories?.length ? (
            <span className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
              {item.categories[0]}
            </span>
          ) : null}
        </div>

        <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>

        {item.venue_name ? (
          <p className="text-sm text-zinc-400 mt-1">{item.venue_name}</p>
        ) : null}

        {when ? <p className="text-sm text-zinc-500 mt-1">{when}</p> : null}

        {item.summary ? (
          <p className="text-sm text-zinc-300 mt-3 line-clamp-3">
            {item.summary}
          </p>
        ) : null}

        <div className="mt-4">
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 hover:underline"
          >
            Open source <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </article>
  );
}
