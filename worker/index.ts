import packs from "../src/data/packs.json";

type Stats = { views: number; downloads: number };

// Link-preview bots and crawlers would fake views/downloads
const BOTS = /bot|crawl|spider|preview|whatsapp|facebookexternalhit|telegram|discord|slurp/i;

function isBot(request: Request): boolean {
  return BOTS.test(request.headers.get("user-agent") ?? "");
}

// Only slugs that really exist in packs.json are accepted
function findPack(slug: string) {
  return packs.find((p) => p.slug === slug);
}

// JSON reply; no-store = never cache, counts change all the time
function json(data: unknown, status = 200): Response {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // ── 1. DOWNLOAD: /download/<slug> → +1 download → redirect to Drive ──
    const dl = url.pathname.match(/^\/download\/([a-z0-9-]+)\/?$/);
    if (dl) {
      const pack = findPack(dl[1]);
      if (!pack || !pack.drive) return new Response("Pack not found", { status: 404 });

      if (!isBot(request)) {
        // waitUntil = finish in the background, the visitor doesn't wait
        ctx.waitUntil(
          env.DB.prepare(
            `INSERT INTO pack_stats (slug, downloads) VALUES (?1, 1)
             ON CONFLICT(slug) DO UPDATE SET downloads = downloads + 1`
          ).bind(pack.slug).run()     // bind = value sent separately → no SQL injection
        );
      }
      // 302 = temporary (a 301 gets cached → later clicks would skip the counter)
      return Response.redirect(pack.drive, 302);
    }

    // ── 2. STATS: /api/stats/<slug>  (POST = +1 view and read, GET = read only) ──
    const st = url.pathname.match(/^\/api\/stats\/([a-z0-9-]+)$/);
    if (st) {
      const pack = findPack(st[1]);
      if (!pack) return json({ error: "not found" }, 404);

      if (request.method !== "GET" && request.method !== "POST") {
        return json({ error: "method not allowed" }, 405);
      }

      if (request.method === "POST" && !isBot(request)) {
        // Only our own pages may count views (blocks other sites' scripts)
        const origin = request.headers.get("Origin");
        if (origin && origin !== url.origin) return json({ error: "forbidden" }, 403);

        // UPSERT + RETURNING: add the view AND get the new numbers in one query
        const row = await env.DB.prepare(
          `INSERT INTO pack_stats (slug, views) VALUES (?1, 1)
           ON CONFLICT(slug) DO UPDATE SET views = views + 1
           RETURNING views, downloads`
        ).bind(pack.slug).first<Stats>();
        return json(row);
      }

      // GET (or a bot's POST): just read
      const row = await env.DB.prepare(
        "SELECT views, downloads FROM pack_stats WHERE slug = ?1"
      ).bind(pack.slug).first<Stats>();
      return json(row ?? { views: 0, downloads: 0 });
    }

    // ── 3. Everything else → the normal static site ──
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;