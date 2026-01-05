import Link from "next/link";

export default function HomePage() {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">Local Feed</h1>
      <p className="text-gray-400 mb-6">
        A ranked feed of local news + events. Built with Next.js + Supabase.
      </p>

      <div className="grid gap-3">
        <Link
          href="/feed"
          className="rounded-2xl border px-4 py-3 hover:shadow-sm transition"
        >
          → Open your feed
        </Link>

        <a
          href="/api/feed"
          className="rounded-2xl border px-4 py-3 hover:shadow-sm transition"
        >
          → View feed JSON (debug)
        </a>
      </div>

      <div className="mt-8 text-sm text-gray-500">
        Tip: the real content lives at <code>/feed</code>.
      </div>
    </main>
  );
}
