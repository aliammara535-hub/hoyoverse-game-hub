// Minimal static server for local preview (dev only), plus the Genshin news feed.
const root = import.meta.dir;
const port = 8123;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json",
};

// Official Genshin Impact feed on HoYoLAB. type 1 = notices, 2 = events, 3 = news.
const NEWS_URL = "https://bbs-api-os.hoyolab.com/community/post/wapi/getNewsList";
const NEWS_TYPES = { 1: "notice", 2: "event", 3: "news" };
const NEWS_TTL = 10 * 60 * 1000;
let newsCache = { at: 0, body: null };

function clean(text, max) {
  const s = String(text || "").replace(/\s+/g, " ").trim();
  return s.length > max ? s.slice(0, max - 1).trimEnd() + "…" : s;
}

async function fetchNews() {
  const jobs = Object.keys(NEWS_TYPES).map(async (type) => {
    const url = `${NEWS_URL}?gids=2&page_size=8&type=${type}`;
    const res = await fetch(url, {
      headers: { "x-rpc-language": "en-us", "user-agent": "HoYoverseGameHub/1.0" },
    });
    if (!res.ok) throw new Error(`HoYoLAB type ${type}: HTTP ${res.status}`);
    const json = await res.json();
    if (json.retcode !== 0) throw new Error(`HoYoLAB type ${type}: retcode ${json.retcode}`);
    return (json.data?.list || []).map((row) => {
      const post = row.post || {};
      return {
        id: String(post.post_id || ""),
        title: clean(post.subject, 160),
        summary: clean(post.content, 260),
        image: post.cover || (post.images && post.images[0]) || "",
        createdAt: post.created_at || 0,
        kind: NEWS_TYPES[type],
        url: `https://www.hoyolab.com/article/${post.post_id}`,
      };
    });
  });
  const items = (await Promise.all(jobs)).flat().sort((a, b) => b.createdAt - a.createdAt);
  return {
    source: "HoYoLAB — Genshin Impact official",
    fetchedAt: Date.now(),
    items,
  };
}

Bun.serve({
  port,
  hostname: "127.0.0.1",
  async fetch(req) {
    let path = decodeURIComponent(new URL(req.url).pathname);

    if (path === "/api/genshin-news") {
      const fresh = newsCache.body && Date.now() - newsCache.at < NEWS_TTL;
      if (!fresh) {
        try {
          newsCache = { at: Date.now(), body: await fetchNews() };
        } catch (err) {
          if (!newsCache.body) {
            return Response.json({ error: String(err.message || err), items: [] }, { status: 502 });
          }
        }
      }
      return Response.json(newsCache.body, { headers: { "cache-control": "no-store" } });
    }

    if (path === "/") path = "/index.html";
    const file = Bun.file(root + path);
    if (!(await file.exists())) return new Response("Not found", { status: 404 });
    const ext = path.slice(path.lastIndexOf("."));
    return new Response(file, {
      headers: {
        "content-type": types[ext] || "application/octet-stream",
        "cache-control": "no-store",
      },
    });
  },
});
console.log(`serving ${root} on http://127.0.0.1:${port}`);
