import { NextResponse } from "next/server";
import { supabase } from "@/lib/db";

export async function POST() {
  const items = [
    {
      kind: "event",
      title: "Downtown Jazz Festival 🎷",
      url: "https://example.com/jazz-festival",
      venue_name: "City Square",
      lat: 43.65107,
      lng: -79.347015,
      start_time: "2025-11-15T18:00:00Z",
      categories: ["Music", "Festival"],
      popularity: 0.9,
    },
    {
      kind: "event",
      title: "Farmers Market at the Park",
      url: "https://example.com/farmers-market",
      venue_name: "Riverfront Park",
      lat: 43.654,
      lng: -79.380,
      start_time: "2025-11-11T09:00:00Z",
      categories: ["Food", "Community"],
      popularity: 0.6,
    },
    {
      kind: "event",
      title: "Tech Meetup: Building AI Apps",
      url: "https://example.com/tech-meetup",
      venue_name: "Innovation Hub",
      lat: 43.642,
      lng: -79.389,
      start_time: "2025-11-20T18:30:00Z",
      categories: ["Tech", "Networking"],
      popularity: 0.7,
    },
    {
      kind: "news",
      title: "City Announces New Green Spaces 🌳",
      url: "https://example.com/city-green-spaces",
      summary: "The city plans to open 5 new community parks next year.",
      published_at: "2025-11-09T08:00:00Z",
      categories: ["Environment"],
      popularity: 0.4,
    },
    {
      kind: "news",
      title: "Local Startup Raises $10M for Clean Energy",
      url: "https://example.com/clean-energy-startup",
      summary: "GreenPower Tech secures major funding to expand operations.",
      published_at: "2025-11-10T12:00:00Z",
      categories: ["Business", "Energy"],
      popularity: 0.8,
    },
    {
      kind: "event",
      title: "Beach Cleanup Day 🏖️",
      url: "https://example.com/beach-cleanup",
      venue_name: "Mission Beach",
      lat: 32.7700,
      lng: -117.2510,
      start_time: "2025-11-22T09:00:00Z",
      categories: ["Community", "Environment"],
      popularity: 0.7,
    },
  ];

  // Key change: upsert on URL and ignore duplicates to avoid 500s
  const { error, count } = await supabase
    .from("items")
    .upsert(items, { onConflict: "url", ignoreDuplicates: true, count: "exact" });

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true, count });
}
