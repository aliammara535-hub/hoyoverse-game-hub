/* Builds assets/img/items + data/icons.js: icons for weapons, artifact/relic/disc sets and materials
   used by every character sheet, resolved from the community wikis. Fan use only — assets © HoYoverse. */
import { mkdir } from "node:fs/promises";

globalThis.window = globalThis;
for (const f of [
  "../data/genshin.js", "../data/genshin-roster.js", "../data/genshin-roster2.js",
  "../data/hsr.js", "../data/zzz.js",
]) await import(f);

const GAMES = [globalThis.GAME_GENSHIN, globalThis.GAME_HSR, globalThis.GAME_ZZZ].filter(Boolean);
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const WIKI = {
  genshin: "https://genshin-impact.fandom.com",
  hsr: "https://honkai-star-rail.fandom.com",
  zzz: "https://zenless-zone-zero.fandom.com",
};

/** Lookup key used by the UI — must match iconKey() in js/app.js. */
function norm(s) {
  return String(s == null ? "" : s)
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/\bseries\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Original-case name variants, because wiki file titles are case sensitive after the first letter. */
function variants(name) {
  const s = String(name == null ? "" : name);
  const out = [];
  const seenTerms = new Set();
  const push = (v) => {
    const term = String(v || "").replace(/\b[24]pc\b/gi, " ").replace(/\s+/g, " ").trim();
    if (!term || seenTerms.has(term.toLowerCase())) return;
    const key = norm(term);
    if (key.length < 2) return;
    seenTerms.add(term.toLowerCase());
    out.push({ term, key });
  };
  push(s);
  const pieces = s.split(/\s+[—–]\s+/);
  push(pieces[0]);
  if (pieces.length > 1) push(pieces[pieces.length - 1]);
  pieces[0].split(/\s+\+\s+/).forEach(push);
  push(pieces[0].replace(/\([^)]*\)/g, " "));
  push(pieces[0].split(/\s+\/\s+/)[0]);
  pieces[0].split(/\s+\/\s+/)[0].split(/\s+\+\s+/).forEach((p) => push(p.replace(/\([^)]*\)/g, " ")));
  return out;
}

async function imageInfo(wiki, title) {
  const q = new URLSearchParams({ action: "query", titles: title, prop: "imageinfo", iiprop: "url|size", format: "json" });
  const r = await fetch(`${WIKI[wiki]}/api.php?${q}`, { headers: { "user-agent": UA } });
  if (!r.ok) return null;
  const page = Object.values((await r.json()).query?.pages || {})[0];
  return page?.imageinfo?.[0] || null;
}

async function searchFile(wiki, term) {
  const q = new URLSearchParams({ action: "query", list: "search", srsearch: term, srnamespace: "6", srlimit: "5", format: "json" });
  const r = await fetch(`${WIKI[wiki]}/api.php?${q}`, { headers: { "user-agent": UA } });
  if (!r.ok) return null;
  const want = norm(term);
  for (const h of (await r.json()).query?.search || []) {
    const t = h.title.replace(/^File:/, "");
    if (!norm(t).includes(want)) continue;
    // only inventory art, never article screenshots or character renders
    if (!/^(Item|Weapon|Light Cone|W-Engine|Drive Disc)\b/i.test(t)) continue;
    const info = await imageInfo(wiki, "File:" + t);
    if (info) return { title: t, info };
  }
  return null;
}

const patterns = {
  genshin: {
    weapon: (n) => [`File:Weapon ${n}.png`, `File:Item ${n}.png`],
    set: (n) => [`File:Item ${n}.png`],
    item: (n) => [`File:Item ${n}.png`],
  },
  hsr: {
    weapon: (n) => [`File:Item ${n}.png`, `File:Light Cone ${n}.png`],
    set: (n) => [`File:Item ${n}.png`],
    item: (n) => [`File:Item ${n}.png`],
  },
  zzz: {
    weapon: (n) => [`File:W-Engine ${n}.png`],
    set: (n) => [`File:Item ${n}.png`, `File:${n} Drive Disc.png`],
    item: (n) => [`File:Item ${n}.png`],
  },
};

function candidatesFor(game, kind, rowKey, rawName) {
  const P = patterns[game];
  const out = variants(rawName).map((v) => ({ term: v.term, key: v.key, patterns: P[kind] }));
  const raw = String(rawName || "");
  const paren = raw.match(/\(([^)]+)\)/);

  // "Anemo Hypostasis (Hurricane Seed)" / "Andrius, Wolf of the North (Tail of Boreas)"
  if (/boss/i.test(rowKey || "") && paren) {
    out.unshift({ term: paren[1], key: norm(paren[1]), patterns: P.item });
  }
  // "Mondstadt specialties (Cecilia, Philanemo Mushroom, ...)" -> first listed item stands for the row
  if (paren && /specialt/i.test(rowKey || "")) {
    const firstItem = paren[1].split(/,|\bor\b/)[0].trim();
    if (firstItem) out.unshift({ term: firstItem, key: norm(firstItem), patterns: P.item });
  }
  // "Ballad / Freedom / Resistance series" -> the talent book item
  if (/talent book/i.test(rowKey || "")) {
    const first = String(raw.split(/\s+[—–]\s+/)[0]).split(/\s+\/\s+/)[0].replace(/\s+series$/i, "").trim();
    if (first) out.unshift({ term: "Guide to " + first, key: norm("guide to " + first), patterns: P.item });
  }
  return out;
}

const cache = new Map();
async function resolve(game, kind, rowKey, name) {
  const key = game + "|" + kind + "|" + norm(name) + "|" + (rowKey || "");
  if (cache.has(key)) return cache.get(key);
  let found = null;
  for (const cand of candidatesFor(game, kind, rowKey, name)) {
    for (const title of cand.patterns(cand.term)) {
      const info = await imageInfo(game, title);
      if (info) { found = { title, url: info.url, key: cand.key }; break; }
    }
    if (found) break;
  }
  // Search only for short, item-like names — long category sentences never resolve to one icon.
  const searchable = String(name || "").length <= 40 && !/[:/]/.test(name) && !/\s\+\s/.test(String(name || ""));
  if (!found && searchable) {
    for (const v of variants(name)) {
      const hit = await searchFile(game, v.term);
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
const manifest = { genshin: {}, hsr: {}, zzz: {} };
const fileCache = new Map();
let downloaded = 0, reused = 0, misses = 0;

async function ensureFile(game, title, url) {
  const ck = game + "|" + title;
  if (fileCache.has(ck)) { reused++; return fileCache.get(ck); }
  const r = await fetch(url, {
    headers: { "user-agent": UA, referer: `${WIKI[game]}/`, accept: "image/avif,image/webp,image/png,image/*,*/*;q=0.8" },
  });
  if (!r.ok) return null;
  const ct = r.headers.get("content-type") || "";
  if (!ct.startsWith("image/")) return null;
  const ext = ct.includes("webp") ? "webp" : ct.includes("png") ? "png" : "jpg";
  const dest = `assets/img/items/${game}-${slug(title)}.${ext}`;
  await Bun.write(dest, new Uint8Array(await r.arrayBuffer()));
  fileCache.set(ck, dest);
  downloaded++;
  return dest;
}

for (const g of GAMES) {
  const seen = new Set();
  const queue = [];
  for (const c of g.characters) {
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
      const hit = await resolve(g.id, kind, rowKey, name);
      if (!hit) { misses++; return; }
      const local = await ensureFile(g.id, hit.title, hit.url);
      if (!local) { misses++; return; }
      for (const v of variants(name)) manifest[g.id][v.key] = manifest[g.id][v.key] || local;
      manifest[g.id][hit.key] = local;
    }));
  }
  console.log(`${g.id}: ${Object.keys(manifest[g.id]).length} icon keys, ${g.characters.length} characters, ${queue.length} lookups`);
}

const ELEMENTS = ["Pyro", "Hydro", "Electro", "Cryo", "Anemo", "Geo", "Dendro"];
manifest.genshin.__elements = {};
for (const el of ELEMENTS) {
  const info = await imageInfo("genshin", `File:Element ${el}.png`);
  if (!info) continue;
  const local = await ensureFile("genshin", "Element " + el, info.url);
  if (local) manifest.genshin.__elements[el] = local;
}

await Bun.write(
  "data/icons.js",
  `/* generated by tools/fetch-items.js — item icons © HoYoverse, via the community wikis */\nwindow.GAME_ICONS = ${JSON.stringify(manifest, null, 2)};\n`
);

console.log(`\ndownloaded ${downloaded}, reused ${reused}, unresolved ${misses}`);
console.log(`keys — genshin ${Object.keys(manifest.genshin).length}, hsr ${Object.keys(manifest.hsr).length}, zzz ${Object.keys(manifest.zzz).length}`);
