
import FeedClient from "./FeedClient";
import RefreshButton from "./RefreshButton";

export default function FeedPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-zinc-100">
      <div className="max-w-3xl mx-auto px-6 py-10">
        <header className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Local Feed</h1>
          <p className="text-zinc-400 mt-2">
            Ranked news + events near you. Freshness, distance, and popularity.
          </p>
        </header>

        <div className="mb-6">
          <RefreshButton />
        </div>

        <FeedClient />
      </div>
    </main>
  );
}
