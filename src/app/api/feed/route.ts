import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/db";
import { haversineKm } from "@/lib/geo";
import { score } from "@/lib/ranking";

interface Item {
  id?: string;
  kind: "news" | "event";
  title: string;
  url: string;
  lat?: number | null;
  lng?: number | null;
  start_time?: string | null;
  published_at?: string | null;
  popularity?: number | null;
}
type ScoredItem = Item & { km?: number; score: number };
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const keyword = (searchParams.get("k") || "").trim();
  const lat = Number(searchParams.get("lat"));
  const lng = Number(searchParams.get("lng"));

  let query = supabase.from("items").select("*").limit(200);
  if (keyword) query = query.ilike("title", `%${keyword}%`);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const withScore: ScoredItem[] = (data ?? []).map((r: Item): ScoredItem => {
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lng) && r.lat != null && r.lng != null;
  const km = hasCoords ? haversineKm(lat, lng, Number(r.lat), Number(r.lng)) : undefined;

  const s = score({
    publishedAt: r.published_at ? new Date(r.published_at) : undefined,
    startTime: r.start_time ? new Date(r.start_time) : undefined,
    kind: r.kind,
    km,
    popularity: r.popularity ?? 0.5,
  });

  return { ...r, km, score: s };
});

  // highest score first
withScore.sort((a, b) => b.score - a.score);

  return NextResponse.json({ items: withScore.slice(0, 50) });
}
