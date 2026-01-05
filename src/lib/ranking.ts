export function score({
  publishedAt,
  startTime,
  kind,           // 'news' | 'event'
  km,             // distance in kilometers (optional for news)
  popularity = 0.5, // 0..1 (defaults to neutral)
}: {
  publishedAt?: Date;
  startTime?: Date;
  kind: 'news' | 'event';
  km?: number;
  popularity?: number;
}) {
  const now = Date.now();
  // Events are anchored on their start time; news on publish time
  const baseTime =
    kind === 'event'
      ? (startTime?.getTime() ?? now)
      : (publishedAt?.getTime() ?? now);

  const hoursOld = Math.max(0, (now - baseTime) / 36e5);

  // fade over ~48 hours (tweakable)
  const timeDecay = Math.exp(-hoursOld / 48);

  // distance matters for events; not for news
  const distanceBoost = kind === 'news' ? 1 : 1 / (1 + ((km ?? 0) / 10));

  // keep in [0,1]
  const pop = Math.min(1, Math.max(0, popularity));

  return timeDecay * distanceBoost * (0.5 + 0.5 * pop);
}
