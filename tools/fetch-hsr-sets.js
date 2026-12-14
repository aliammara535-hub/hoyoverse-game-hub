/* Builds data/hsr-sets.js: every Honkai: Star Rail relic set and planar ornament set with
   its 2-piece and 4-piece bonus, its art and the characters it suits. Best characters come
   from the build sheets in this codex (build.sets). Fan use only — text and art via the
   Star Rail wiki, assets © HoYoverse. */
import { mkdir } from "node:fs/promises";

globalThis.window = globalThis;
for (const f of ["../data/icons.js", "../data/hsr.js", "../data/hsr-roster.js"]) {
  try { await import(f); } catch (e) { console.log("skip", f, e.message); }
}

const WIKI = "https://honkai-star-rail.fandom.com";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

function norm(s) {
  return String(s == null ? "" : s).toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/\b[24]pc\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

async function api(params) {
  for (let a = 0; a < 4; a++) {
    try {
      const r = await fetch(`${WIKI}/api.php?` + new URLSearchParams({ format: "json", ...params }), { headers: { "user-agent": UA } });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } catch (e) {
      if (a === 3) throw e;
      await Bun.sleep(700);
    }
  }
}

async function imageInfo(title) {
  const j = await api({ action: "query", titles: "File:" + title, prop: "imageinfo", iiprop: "url|size" });
  return Object.values(j.query?.pages || {})[0]?.imageinfo?.[0] || null;
}

function clean(s) {
  return String(s || "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/\{\{Obf\|([^}]*)\}\}/g, "$1")
    .replace(/\{\{([A-Za-z ]+?)\}\}/g, " ")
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
  return norm(s).replace(/\s+/g, "-").slice(0, 70) || "set";
}

/* 1. best characters from the build sheets in this codex */
const users = new Map();
for (const c of window.GAME_HSR.characters) {
  const parts = [];
  for (const s of (c.build && c.build.sets) || []) {
    String(s.name).split(/\s+—\s+/)[0].split(/\s*\+\s*/).forEach((part) => parts.push(part));
  }
  for (const part of parts) {
    const key = norm(part);
    if (key.length < 3) continue;
    if (!users.has(key)) users.set(key, []);
    const list = users.get(key);
    if (!list.some((u) => u.char === c.name)) list.push({ char: c.name });
  }
}
console.log("codex set links:", users.size);

/* 2. every relic set page */
const pages = [];
for (let from = ""; ; ) {
  const j = await api({ action: "query", list: "categorymembers", cmtitle: "Category:Relic Sets", cmlimit: "500", cmnamespace: "0", ...(from ? { cmcontinue: from } : {}) });
  for (const m of j.query?.categorymembers || []) pages.push(m.title);
  from = j.continue?.cmcontinue || "";
  if (!from) break;
}
console.log("pages:", pages.length);

const items = [];
for (let i = 0; i < pages.length; i += 20) {
  const batch = pages.slice(i, i + 20);
  const j = await api({ action: "query", prop: "revisions", rvprop: "content", rvslots: "main", titles: batch.join("|") });
  for (const p of Object.values(j.query?.pages || {})) {
    const wt = p.revisions?.[0]?.slots?.main?.["*"];
    if (!wt || !/Relic Set Infobox/i.test(wt)) continue;
    const fields = {};
    for (const m of wt.matchAll(/^\|\s*([A-Za-z0-9_.]+)[ \t]*=[ \t]*([\s\S]*?)(?=\n[ \t]*\||\n\}\})/gm)) {
      const k = m[1].toLowerCase();
      if (!(k in fields)) fields[k] = m[2].trim();
    }
    const type = clean(fields.type);
    const group = /planar/i.test(type) ? "planar" : "cavern";
    const two = clean(fields["2pcbonus"]);
    const four = clean(fields["4pcbonus"]);
    if (!two && !four) continue;

    const rarity = Math.max.apply(null, String(clean(fields.rarity)).split("").map(Number).filter(Boolean).concat([0]));
    const imgMatch = String(fields.image1 || fields.image || "").match(/Item[^\n|]*?\.[a-z]+/i);
    const pieces = ["head", "hand", "body", "feet"].map((k) => clean(fields[k])).filter(Boolean);
    const linked = (users.get(norm(p.title)) || []).map((u) => u.char);

    items.push({
      name: p.title,
      group,
      rarity,
      two,
      four: group === "planar" ? "" : four,
      note: "",
      source: clean(fields["source2.1"] || fields.source2 || fields.source || "").replace(/\s*,\s*/g, ", "),
      pieces,
      best: linked,
      imgTitle: imgMatch ? imgMatch[0] : ""
    });
  }
}
console.log("items:", items.length);

/* 3. icons */
await mkdir("assets/img/items", { recursive: true });
const missed = [];
const queue = items.slice();
let done = 0;
await Promise.all(Array.from({ length: 5 }, async () => {
  while (queue.length) {
    const it = queue.shift();
    try {
      let info = it.imgTitle ? await imageInfo(it.imgTitle) : null;
      if (!info) info = await imageInfo(`Item ${it.name}.png`);
      if (!info) { missed.push(it.name); continue; }
      const base = `assets/img/items/hsr-relic-${slug(it.name)}`;
      const existing = (await Promise.all(["webp", "png", "jpg"].map(async (ext) => ((await Bun.file(`${base}.${ext}`).exists()) ? `${base}.${ext}` : "")))).find(Boolean);
      let dest = existing;
      if (!dest) {
        const r = await fetch(info.url, { headers: { "user-agent": UA, referer: WIKI + "/" } });
        const ct = r.headers.get("content-type") || "";
        if (!r.ok || !ct.startsWith("image/")) { missed.push(it.name); continue; }
        const ext = ct.includes("webp") ? "webp" : ct.includes("png") ? "png" : "jpg";
        dest = `${base}.${ext}`;
        await Bun.write(dest, new Uint8Array(await r.arrayBuffer()));
      }
      it.icon = dest;
    } catch { missed.push(it.name); }
    done++;
    if (done % 25 === 0) console.log("icons", done);
  }
}));

/* 4. data file */
const GROUPS = [
  { id: "cavern", name: "Cavern Relics", blurb: "Two- and four-piece sets from Cavern of Corrosion runs. These are the main damage and support sets." },
  { id: "planar", name: "Planar Ornaments", blurb: "Two-piece ornaments from the Simulated and Divergent Universe. They only ever roll two pieces." }
];
const out = GROUPS.map((g) => {
  const list = items
    .filter((it) => it.group === g.id)
    .sort((a, b) => (b.rarity - a.rarity) || a.name.localeCompare(b.name))
    .map((it) => ({
      name: it.name,
      rarity: it.rarity,
      ...(it.icon ? { icon: it.icon } : {}),
      two: it.two,
      four: it.four,
      note: it.note,
      source: it.source,
      pieces: it.pieces,
      best: it.best
    }));
  return { id: g.id, name: g.name, blurb: g.blurb, items: list };
}).filter((g) => g.items.length);

const total = out.reduce((n, g) => n + g.items.length, 0);
const pick = items.find((i) => i.canPick) || items.find((i) => i.rarity === 5 && i.icon) || items.find((i) => i.icon) || {};
const file =
  `/* generated by tools/fetch-hsr-sets.js — ${total} Star Rail relic sets and planar ornaments, art and text via the Star Rail wiki.\n` +
  `   Best characters come from the build sheets in this codex. Fan use only — assets © HoYoverse. */\n` +
  `window.GAME_ARTIFACTS = window.GAME_ARTIFACTS || {};\n` +
  `window.GAME_ARTIFACTS.hsr = ${JSON.stringify({ total, icon: pick.icon || "", groups: out }, null, 2)};\n`;
await Bun.write("data/hsr-sets.js", file);
console.log(`wrote data/hsr-sets.js — ${total} sets, ${items.filter((i) => i.icon).length} icons`);
if (missed.length) console.log("no icon for:", missed.join(", "));
