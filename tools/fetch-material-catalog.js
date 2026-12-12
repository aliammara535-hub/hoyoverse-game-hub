/* Builds data/genshin-materials.js from the Genshin wiki: every boss drop, weekly drop,
   local specialty (flower/plant/ore), common enemy drop, elite drop and ascension gem.
   Downloads the inventory icon for each item. Fan use only — assets © HoYoverse. */
import { mkdir } from "node:fs/promises";

const WIKI = "https://genshin-impact.fandom.com";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const GROUPS = [
  { id: "boss", name: "Field boss drops", groups: ["Normal Boss Drops", "Boss Drops"],
    blurb: "One core per 40-resin world boss. About 20 cores take one character from level 40 to 90." },
  { id: "weekly", name: "Weekly boss drops", groups: ["Weekly Boss Drops"],
    blurb: "Trounce-domain drops. The first three weekly clears are discounted, so clear the ones you need." },
  { id: "flower", name: "Flowers, plants and ore", groups: ["Local Specialties"],
    blurb: "Local specialties: 168 of one item per character, respawning on a 48-hour cycle." },
  { id: "monster", name: "Common enemy drops", groups: ["General Enemy Drops"],
    blurb: "Hilichurls, slimes, Fatui, Treasure Hoarders and other regular enemies. Most series have three tiers." },
  { id: "elite", name: "Elite enemy drops", groups: ["Elite Enemy Drops"],
    blurb: "Drops from elite enemies: Ruin machines, Abyss creatures, Consecrated beasts and similar." },
  { id: "talent", name: "Talent books", groups: ["Talent Books", "Character Talent Materials"],
    blurb: "Teaching, Guide and Philosophies of each series. One series per region, open on three days a week." },
  { id: "weapon", name: "Weapon ascension materials", groups: ["Weapon Ascension Materials"],
    blurb: "Grain, piece, fragment and chunk of each weapon series, from Domains of Forgery." },
  { id: "gem", name: "Ascension gems", groups: ["Ascension Gems"],
    blurb: "Elemental crystals from bosses. Dust of Azoth changes a gem into another element." }
];

function norm(s) {
  return String(s == null ? "" : s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

async function api(params) {
  for (let a = 0; a < 3; a++) {
    try {
      const r = await fetch(`${WIKI}/api.php?${new URLSearchParams({ format: "json", ...params })}`, { headers: { "user-agent": UA } });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } catch (e) {
      if (a === 2) throw e;
      await Bun.sleep(600);
    }
  }
}

async function imageInfo(title) {
  const j = await api({ action: "query", titles: "File:" + title, prop: "imageinfo", iiprop: "url|size" });
  return Object.values(j.query?.pages || {})[0]?.imageinfo?.[0] || null;
}

async function searchFile(term) {
  const j = await api({ action: "query", list: "search", srsearch: term, srnamespace: "6", srlimit: "5" });
  const want = norm(term);
  for (const h of j.query?.search || []) {
    const t = h.title.replace(/^File:/, "");
    if (!/^Item\b/i.test(t)) continue;
    if (!norm(t).includes(want)) continue;
    const info = await imageInfo(t);
    if (info) return { title: t, info };
  }
  return null;
}

function clean(s) {
  return String(s || "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/\{\{Obf\|([^}]*)\}\}/g, "$1")
    .replace(/\{\{sic\|([^}]*)\}\}/g, "$1")
    .replace(/\{\{[^{}]*\}\}/g, " ")
    .replace(/\[\[([^\]|]*)\|([^\]]*)\]\]/g, "$2")
    .replace(/\[\[([^\]]*)\]\]/g, "$1")
    .replace(/'''?/g, "")
    .replace(/&shy;/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function slug(s) {
  return norm(s).replace(/\s+/g, "-").slice(0, 70) || "item";
}

/* 1. every item page in the six material categories */
const SOURCE_CATS = [
  "Category:Normal Boss Drops", "Category:Weekly Boss Drops", "Category:Local Specialties",
  "Category:General Enemy Drops", "Category:Elite Enemy Drops", "Category:Talent Books",
  "Category:Character Talent Materials",
  "Category:Weapon Ascension Materials", "Category:Ascension Gems"
];
const pages = [];
const seenPages = new Set();
for (const cat of SOURCE_CATS) {
  for (let from = ""; ; ) {
    const j = await api({ action: "query", list: "categorymembers", cmtitle: cat, cmlimit: "500", cmnamespace: "0", ...(from ? { cmcontinue: from } : {}) });
    for (const m of j.query?.categorymembers || []) {
      if (seenPages.has(m.title)) continue;
      seenPages.add(m.title);
      pages.push(m.title);
    }
    from = j.continue?.cmcontinue || "";
    if (!from) break;
  }
}
console.log("pages:", pages.length);

/* 2. wikitext infobox for every page, 20 titles per request */
const items = [];
for (let i = 0; i < pages.length; i += 20) {
  const batch = pages.slice(i, i + 20);
  const j = await api({ action: "query", prop: "revisions", rvprop: "content", rvslots: "main", titles: batch.join("|") });
  for (const p of Object.values(j.query?.pages || {})) {
    const wt = p.revisions?.[0]?.slots?.main?.["*"];
    if (!wt) continue;
    const fields = {};
    for (const m of wt.matchAll(/^\|\s*([A-Za-z0-9_]+)[ \t]*=[ \t]*([\s\S]*?)(?=\n[ \t]*\||\n\}\})/gm)) {
      const k = m[1].toLowerCase();
      if (!(k in fields)) fields[k] = m[2].trim();
    }
    if (!fields.image) continue; // umbrella pages have no art
    const tags = [clean(fields.group2), clean(fields.type), clean(fields.group)].map((x) => x.toLowerCase());
    const def = GROUPS.find((d) => d.groups.some((x) => tags.includes(x.toLowerCase())));
    if (!def) continue;
    if (!fields.quality && def.id !== "flower") continue; // umbrella series pages have no rarity
    const name = p.title;
    if (/\bmaterial$/i.test(name) || /^local specialty$/i.test(name)) continue;
    let desc = clean(fields.description)
      .replace(/Before completing [\s\S]*?After completing [^.]*?Character Ascension material\.?/, "Character Ascension material.");
    if (desc.length > 240) desc = desc.slice(0, 240).replace(/\s+\S*$/, "") + "…";
    const src = [];
    for (let s = 1; s <= 5; s++) {
      const v = clean(fields["source" + s]);
      if (!v || v.charAt(0) === "|" || /^\}\}/.test(v)) continue;
      if (v.length > 150) continue;
      if (!src.includes(v)) src.push(v);
    }
    items.push({
      name,
      group: def.id,
      rarity: Number(fields.quality) || 0,
      img: clean(fields.image),
      desc,
      src
    });
  }
  if (i % 100 === 0) console.log("parsed", i);
}
console.log("items:", items.length);

/* 3. icons */
await mkdir("assets/img/items", { recursive: true });
let done = 0;
const missed = [];
async function grab(it) {
  let hit = null;
  const wanted = it.img || `Item ${it.name}.png`;
  const info = await imageInfo(wanted);
  if (info) hit = { title: wanted, info };
  if (!hit) hit = await searchFile(it.name);
  if (!hit) { missed.push(it.name); return; }
  const base = `assets/img/items/genshin-${slug(hit.title)}`;
  const existing = (await Promise.all(["webp", "png", "jpg"].map(async (ext) => ((await Bun.file(`${base}.${ext}`).exists()) ? `${base}.${ext}` : "")))).find(Boolean);
  let dest = existing;
  if (!dest) {
    const r = await fetch(hit.info.url, { headers: { "user-agent": UA, referer: WIKI + "/" } });
    if (!r.ok) { missed.push(it.name); return; }
    const ct = r.headers.get("content-type") || "";
    if (!ct.startsWith("image/")) { missed.push(it.name); return; }
    const ext = ct.includes("webp") ? "webp" : ct.includes("png") ? "png" : "jpg";
    dest = `${base}.${ext}`;
    await Bun.write(dest, new Uint8Array(await r.arrayBuffer()));
  }
  it.icon = dest;
}

const queue = items.slice();
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const it = queue.shift();
    try { await grab(it); } catch { missed.push(it.name); }
    done++;
    if (done % 40 === 0) console.log("icons", done);
  }
}));

/* 4. write the data file */
const out = GROUPS.map((d) => {
  const list = items
    .filter((it) => it.group === d.id)
    .filter((it) => (d.id === "gem" ? /(Sliver|Fragment|Chunk|Gemstone)$/i.test(it.name) : true))
    .sort((a, b) => (b.rarity - a.rarity) || a.name.localeCompare(b.name))
    .map((it) => ({
      name: it.name,
      rarity: it.rarity,
      ...(it.icon ? { icon: it.icon } : {}),
      src: it.src,
      desc: it.desc
    }));
  return { id: d.id, name: d.name, blurb: d.blurb, items: list };
});

const total = out.reduce((n, g) => n + g.items.length, 0);
const file =
  `/* generated by tools/fetch-material-catalog.js — ${total} Genshin materials, text and art via the Genshin wiki.\n` +
  `   Fan use only — assets © HoYoverse. Re-run the script to refresh. */\n` +
  `window.GAME_MATERIALS = {\n  genshin: ${JSON.stringify({ total, groups: out }, null, 2)}\n};\n`;
await Bun.write("data/genshin-materials.js", file);
console.log(`wrote data/genshin-materials.js — ${total} items, ${items.filter((i) => i.icon).length} icons`);
if (missed.length) console.log("no icon for:", missed.join(", "));
