export type FeedKind = 'news' | 'event';

export type FeedItem = {
  id?: string;
  kind: FeedKind;
  title: string;
  url: string;
  summary?: string | null;
  image_url?: string | null;
  venue_name?: string | null;
  lat?: number | null;
  lng?: number | null;
  km?: number;
  score?: number;
  start_time?: string | null;
  published_at?: string | null;
  categories?: string[] | null;
  popularity?: number | null;
};
