import { NextResponse } from "next/server";
import { XMLParser } from "fast-xml-parser";
import { supabase } from "@/lib/db";

type RssItem = {
  title?: string;
  link?: string;
  description?: string;
  pubDate?: string;

  enclosure?: { "@_url"?: string } | undefined;

  "media:content"?: { "@_url"?: string } | { "@_url"?: string }[] | undefined;
};

function pickImageUrl(it: RssItem): string | null {
  // 1) <media:content url="...">
  const mc = it["media:content"];
  if (Array.isArray(mc)) {
    const url = mc.find(x => x?.["@_url"])?.["@_url"];
    if (url) return url;
  } else if (mc?.["@_url"]) {
    return mc["@_url"] ?? null;
  }

  // 2) <enclosure url="...">
  if (it.enclosure?.["@_url"]) return it.enclosure["@_url"] ?? null;

  // 3) fallback: try to find first <img src="..."> inside description
  const desc = (it.description ?? "").toString();
  const m = desc.match(/<img[^>]+src=["']([^"']+)["']/i);
  return m?.[1] ?? null;
}
function toArray<T>(value: T | T[] | undefined): T[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

export async function POST() {
  const feedUrl = process.env.NEWS_RSS_URL;
  if (!feedUrl) {
    return NextResponse.json(
      { ok: false, error: "NEWS_RSS_URL is not set" },
      { status: 500 }
    );
  }

  const xml = await fetch(feedUrl).then((r) => r.text());

  const parser = new XMLParser({ ignoreAttributes: false });
  const parsed = parser.parse(xml) as {
    rss?: { channel?: { item?: RssItem | RssItem[] } };
  };

  const itemsArr = toArray(parsed.rss?.channel?.item);

  const rows = itemsArr
    .map((it) => {
      const title = (it.title ?? "").toString().trim();
      const url = (it.link ?? "").toString().trim();
      const summary = (it.description ?? "").toString().trim();
      const published_at = it.pubDate
        ? new Date(it.pubDate).toISOString()
        : new Date().toISOString();

      if (!title || !url) return null;
      
      const image_url = pickImageUrl(it);

      return {
        kind: "news" as const,
        title,
        url,
        summary,
        published_at,
        popularity: 0.4,
        image_url,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const { error, count } = await supabase
    .from("items")
    .upsert(rows, {
      onConflict: "url",
      ignoreDuplicates: true,
      count: "exact",
    });

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, ingested: rows.length, inserted: count ?? 0 });
}
