/* Adds item icons for the Nod-Krai and Snezhnaya sheets (weapons, artifact sets and materials)
   to assets/img/items and data/icons.js, without re-resolving the older roster.
   Fan use only — assets © HoYoverse, via the Genshin wiki. */
import { mkdir } from "node:fs/promises";

globalThis.window = globalThis;
const existing = await import("../data/icons.js");
await import("../data/genshin.js");
await import("../data/genshin-roster.js");
await import("../data/genshin-roster2.js");
await import("../data/genshin-nodkrai.js");

const WIKI = "https://genshin-impact.fandom.com";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const REGIONS = ["Nod-Krai", "Snezhnaya"];
const manifest = globalThis.GAME_ICONS;

function norm(s) {
  return String(s == null ? "" : s)
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/\bseries\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function variants(name) {
  const s = String(name == null ? "" : name);
  const out = [];
  const seen = new Set();
  const push = (v) => {
    const term = String(v || "").replace(/\b[24]pc\b/gi, " ").replace(/\s+/g, " ").trim();
    if (!term || seen.has(term.toLowerCase())) return;
    const key = norm(term);
    if (key.length < 2) return;
    seen.add(term.toLowerCase());
    out.push({ term, key });
  };
  push(s);
  const pieces = s.split(/\s+[—–]\s+/);
  push(pieces[0]);
  if (pieces.length > 1) push(pieces[pieces.length - 1]);
  pieces[0].split(/\s+\+\s+/).forEach(push);
  push(pieces[0].replace(/\([^)]*\)/g, " "));
  push(pieces[0].split(/\s+\/\s+/)[0]);
  return out;
}

async function imageInfo(title) {
  const q = new URLSearchParams({ action: "query", titles: title, prop: "imageinfo", iiprop: "url|size", format: "json" });
  const r = await fetch(`${WIKI}/api.php?${q}`, { headers: { "user-agent": UA } });
  if (!r.ok) return null;
  const page = Object.values((await r.json()).query?.pages || {})[0];
  return page?.imageinfo?.[0] || null;
}

async function searchFile(term) {
  const q = new URLSearchParams({ action: "query", list: "search", srsearch: term, srnamespace: "6", srlimit: "5", format: "json" });
  const r = await fetch(`${WIKI}/api.php?${q}`, { headers: { "user-agent": UA } });
  if (!r.ok) return null;
  const want = norm(term);
  for (const h of (await r.json()).query?.search || []) {
    const t = h.title.replace(/^File:/, "");
    if (!/^Item\b/i.test(t)) continue;
    if (!norm(t).includes(want)) continue;
    const info = await imageInfo("File:" + t);
    if (info) return { title: t, info };
  }
  return null;
}

const patterns = {
  weapon: (n) => [`File:Weapon ${n}.png`, `File:Item ${n}.png`],
  set: (n) => [`File:Item ${n}.png`],
  item: (n) => [`File:Item ${n}.png`],
};

function candidates(kind, rowKey, rawName) {
  const out = variants(rawName).map((v) => ({ term: v.term, key: v.key, patterns: patterns[kind] }));
  const paren = String(rawName || "").match(/\(([^)]+)\)/);
  if (/boss/i.test(rowKey || "") && paren) {
    out.unshift({ term: paren[1], key: norm(paren[1]), patterns: patterns.item });
  }
  if (/talent book/i.test(rowKey || "")) {
    const first = String(String(rawName || "").split(/\s+[—–]\s+/)[0]).split(/\s+\/\s+/)[0].replace(/\s+series$/i, "").trim();
    if (first) out.unshift({ term: "Guide to " + first, key: norm("Guide to " + first), patterns: patterns.item });
  }
  if (/gems/i.test(rowKey || "")) {
    const el = String(rawName || "").split(/\s/)[0];
    if (el) out.unshift({ term: el + " Gemstone", key: norm(el + " Gemstone"), patterns: patterns.item });
  }
  return out;
}

const cache = new Map();
async function resolve(kind, rowKey, name) {
  const key = kind + "|" + norm(name) + "|" + (rowKey || "");
  if (cache.has(key)) return cache.get(key);
  let found = null;
  for (const cand of candidates(kind, rowKey, name)) {
    for (const title of cand.patterns(cand.term)) {
      const info = await imageInfo(title);
      if (info) { found = { title, url: info.url, key: cand.key }; break; }
    }
    if (found) break;
  }
  const searchable = String(name || "").length <= 40 && !/[:/]/.test(name) && !/\s\+\s/.test(String(name || ""));
  if (!found && searchable) {
    for (const v of variants(name)) {
      const hit = await searchFile(v.term);
      if (hit) { found = { title: hit.title, url: hit.info.url, key: v.key }; break; }
    }
  }
  cache.set(key, found);
  return found;
}

function slug(s) {
  return norm(s).replace(/\s+/g, "-").slice(0, 60) || "item";
}

await mkdir("assets/img/items", { recursive: true });
const fileCache = new Map();
let downloaded = 0, missed = [];
const chars = globalThis.GAME_GENSHIN.characters.filter((c) => REGIONS.includes(c.region));

async function ensureFile(title, url) {
  if (fileCache.has(title)) return fileCache.get(title);
  const r = await fetch(url, {
    headers: { "user-agent": UA, referer: WIKI + "/", accept: "image/avif,image/webp,image/png,image/*,*/*;q=0.8" },
  });
  if (!r.ok) return null;
  const ct = r.headers.get("content-type") || "";
  if (!ct.startsWith("image/")) return null;
  const ext = ct.includes("webp") ? "webp" : ct.includes("png") ? "png" : "jpg";
  const dest = `assets/img/items/genshin-${slug(title)}.${ext}`;
  await Bun.write(dest, new Uint8Array(await r.arrayBuffer()));
  fileCache.set(title, dest);
  downloaded++;
  return dest;
}

const queue = [];
const seen = new Set();
for (const c of chars) {
  const jobs = [];
  [c.build?.best, ...(c.build?.alts || [])].forEach((w) => w && jobs.push(["weapon", "", w]));
  (c.build?.sets || []).forEach((s) => s && jobs.push(["set", "", s.name]));
  (c.materials || []).forEach((m) => m && jobs.push(["item", m.k, m.v]));
  for (const [kind, rowKey, name] of jobs) {
    const k = kind + "|" + norm(name) + "|" + (rowKey || "");
    if (!norm(name) || seen.has(k)) continue;
    seen.add(k);
    queue.push([kind, rowKey, name]);
  }
}

for (let i = 0; i < queue.length; i += 6) {
  await Promise.all(queue.slice(i, i + 6).map(async ([kind, rowKey, name]) => {
    const hit = await resolve(kind, rowKey, name);
    if (!hit) { missed.push(kind + ": " + name); return; }
    const local = await ensureFile(hit.title, hit.url);
    if (!local) { missed.push(kind + ": " + name); return; }
    for (const v of variants(name)) {
      const map = manifest.genshin;
      map[v.key] = map[v.key] || local;
    }
    manifest.genshin[hit.key] = local;
  }));
  if (i % 60 === 0) console.log(`${i}/${queue.length}`);
}

await Bun.write(
  "data/icons.js",
  `/* generated by tools/fetch-items.js — item icons © HoYoverse, via the community wikis */\nwindow.GAME_ICONS = ${JSON.stringify(manifest, null, 2)};\n`
);

console.log(`characters ${chars.length}, lookups ${queue.length}, downloaded ${downloaded}, unresolved ${missed.length}`);
if (missed.length) console.log("missing:\n" + missed.join("\n"));
