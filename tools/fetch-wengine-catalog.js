/* Builds data/zzz-wengines.js: every Zenless Zone Zero W-Engine with its art, rank, specialty,
   base stats, passive and the Agents it suits. Best Agents come from this codex's own
   character sheets (build.best and build.alts) plus the wiki's exclusive owner.
   Fan use only — text and art via the ZZZ wiki, assets © HoYoverse. */
import { mkdir } from "node:fs/promises";

globalThis.window = globalThis;
for (const f of ["../data/icons.js", "../data/zzz.js", "../data/zzz-roster.js"]) {
  try { await import(f); } catch (e) { console.log("skip", f, e.message); }
}

const WIKI = "https://zenless-zone-zero.fandom.com";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const GROUPS = [
  { id: "attack", name: "Attack", cat: "Attack Specialty W-Engines" },
  { id: "stun", name: "Stun", cat: "Stun Specialty W-Engines" },
  { id: "anomaly", name: "Anomaly", cat: "Anomaly Specialty W-Engines" },
  { id: "support", name: "Support", cat: "Support Specialty W-Engines" },
  { id: "defense", name: "Defense", cat: "Defense Specialty W-Engines" },
  { id: "other", name: "Other", cat: "" }
];

const BLURB = {
  attack: "Damage engines. Attack Agents spend the stun window with these, so the passive usually boosts damage or crit.",
  stun: "Daze engines. Stun Agents build the Daze bar with these, so Impact and stun speed matter more than damage.",
  anomaly: "Anomaly engines. They boost Anomaly Proficiency or Mastery, which is what Anomaly Agents scale with.",
  support: "Support engines. They give the team energy, ATK or damage, so the whole team gains from one engine.",
  defense: "Defense engines. They turn DEF and shields into team safety for Defense Agents.",
  other: "Engines the wiki does not sort into a specialty yet."
};

const RANK = { "S-Rank": 5, "A-Rank": 4, "B-Rank": 3 };

function norm(s) {
  return String(s == null ? "" : s).toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/\b[24]pc\b/g, " ")
    .replace(/\bseries\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

async function api(params) {
  for (let a = 0; a < 4; a++) {
    try {
      const r = await fetch(`${WIKI}/api.php?${new URLSearchParams({ format: "json", ...params })}`, { headers: { "user-agent": UA } });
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
    .replace(/\{\{Color\|[^|]*\|([^{}]*)\}\}/gi, "$1")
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
  return norm(s).replace(/\s+/g, "-").slice(0, 70) || "engine";
}

/* 1. best Agents from the codex's own character sheets */
const users = new Map();
for (const c of window.GAME_ZZZ.characters) {
  const add = (raw) => {
    const name = clean(String(raw).split(/\s+—\s+/)[0]);
    const key = norm(name);
    if (key.length < 3) return;
    if (!users.has(key)) users.set(key, []);
    const list = users.get(key);
    if (!list.some((u) => u.char === c.name)) list.push({ char: c.name });
  };
  if (c.build && c.build.best) add(c.build.best);
  ((c.build && c.build.alts) || []).forEach(add);
}
console.log("codex engine links:", users.size);

/* 2. every W-Engine page in Category:W-Engines, plus the rank and specialty categories */
async function catAll(title) {
  const out = [];
  for (let from = ""; ; ) {
    const j = await api({ action: "query", list: "categorymembers", cmtitle: title, cmlimit: "500", cmnamespace: "0", ...(from ? { cmcontinue: from } : {}) });
    for (const m of j.query?.categorymembers || []) out.push(m.title);
    from = j.continue?.cmcontinue || "";
    if (!from) break;
  }
  return out;
}

const pages = await catAll("Category:W-Engines");
console.log("pages:", pages.length);

const rankOf = new Map();
for (const rank of Object.keys(RANK)) {
  for (const t of await catAll("Category:" + rank + " W-Engines")) rankOf.set(t, RANK[rank]);
}
const specOf = new Map();
for (const gr of GROUPS) {
  if (!gr.cat) continue;
  for (const t of await catAll("Category:" + gr.cat)) specOf.set(t, gr.id);
}
const exclusive = new Set(await catAll("Category:Exclusive W-Engines"));
console.log("ranked:", rankOf.size, "sorted:", specOf.size, "exclusive:", exclusive.size);

const SYNC_ICONS = (window.GAME_ICONS && window.GAME_ICONS.zzz) || {};
const items = [];
for (let i = 0; i < pages.length; i += 20) {
  const batch = pages.slice(i, i + 20);
  const j = await api({ action: "query", prop: "revisions", rvprop: "content", rvslots: "main", titles: batch.join("|") });
  for (const p of Object.values(j.query?.pages || {})) {
    const wt = p.revisions?.[0]?.slots?.main?.["*"];
    if (!wt || !/W-Engine Infobox/i.test(wt)) continue;
    const rarity = rankOf.get(p.title) || 0;
    if (!rarity) continue;
    const group = GROUPS.find((g) => g.id === specOf.get(p.title)) || GROUPS[GROUPS.length - 1];

    const fields = {};
    for (const m of wt.matchAll(/^\|\s*([A-Za-z0-9_]+)[ \t]*=[ \t]*([\s\S]*?)(?=\n[ \t]*\||\n\}\})/gm)) {
      const k = m[1].toLowerCase();
      if (!(k in fields)) fields[k] = m[2].trim();
    }

    let effect = String(fields.effect || "");
    effect = effect.replace(/\((var[1-5])\)/gi, (all, v) => {
      const rank = clean(fields["eff_" + v.toLowerCase() + "_u1"]);
      return rank !== "" ? rank : all;
    });
    effect = clean(effect);
    if (effect.length > 240) effect = effect.slice(0, 240).replace(/\s+\S*$/, "") + "…";

    const base = clean(fields.base_stat);
    const advName = clean(fields.adv_stat_name);
    const adv = clean(fields.adv_stat);
    const stat = [base ? "Base ATK " + base : "", advName ? advName + (adv ? " " + adv : "") : ""].filter(Boolean).join(" · ");

    const owner = (wt.match(/\[\[([^\]|]+)\]\]'s \[\[Exclusive W-Engine\]\]/) || [])[1] || "";
    const linked = (users.get(norm(p.title)) || []).map((u) => u.char);
    const best = linked.concat(owner && linked.indexOf(owner) === -1 ? [owner] : []);

    const imgMatch = String(fields.image || "").match(/W-Engine[^\n|]*?\.[a-z]+/i);
    items.push({
      name: p.title,
      group: group.id,
      rarity,
      type: group.name,
      stat,
      passive: clean(fields.effect_name),
      effect,
      obtain: exclusive.has(p.title) ? "Exclusive W-Engine" : "",
      best,
      fit: "Best fit: an " + group.name + " Agent that wants this passive",
      imgTitle: imgMatch ? imgMatch[0] : ""
    });
  }
}
console.log("items:", items.length);

/* 3. icons: reuse data/icons.js first, download the rest */
await mkdir("assets/img/items", { recursive: true });
let done = 0;
const missed = [];
async function grab(it) {
  const known = SYNC_ICONS[norm(it.name)];
  if (known) { it.icon = known; return; }
  let info = null;
  if (it.imgTitle) info = await imageInfo(it.imgTitle);
  if (!info) info = await imageInfo(`W-Engine ${it.name}.png`);
  if (!info) info = await imageInfo(`W-Engine ${it.name} Icon.png`);
  if (!info) { missed.push(it.name); return; }
  const base = `assets/img/items/zzz-${slug(it.imgTitle || "W-Engine " + it.name)}`;
  const existing = (await Promise.all(["webp", "png", "jpg"].map(async (ext) => ((await Bun.file(`${base}.${ext}`).exists()) ? `${base}.${ext}` : "")))).find(Boolean);
  let dest = existing;
  if (!dest) {
    const r = await fetch(info.url, { headers: { "user-agent": UA, referer: WIKI + "/" } });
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
await Promise.all(Array.from({ length: 5 }, async () => {
  while (queue.length) {
    const it = queue.shift();
    try { await grab(it); } catch { missed.push(it.name); }
    done++;
    if (done % 25 === 0) console.log("icons", done);
  }
}));

/* 4. data file */
const out = GROUPS.map((g) => {
  const list = items
    .filter((it) => it.group === g.id)
    .sort((a, b) => (b.rarity - a.rarity) || a.name.localeCompare(b.name))
    .map((it) => ({
      name: it.name,
      rarity: it.rarity,
      ...(it.icon ? { icon: it.icon } : {}),
      type: it.type,
      stat: it.stat,
      passive: it.passive,
      effect: it.effect,
      obtain: it.obtain,
      best: it.best,
      fit: it.fit
    }));
  return { id: g.id, name: g.name, blurb: BLURB[g.id] || "", items: list };
}).filter((g) => g.items.length);

const total = out.reduce((n, g) => n + g.items.length, 0);
const pick = items.find((i) => i.rarity === 5 && i.icon) || items.find((i) => i.icon) || {};
const file =
  `/* generated by tools/fetch-wengine-catalog.js — ${total} Zenless Zone Zero W-Engines, art and text via the ZZZ wiki.\n` +
  `   Best Agents come from the character sheets in this codex plus the wiki's exclusive owner. Fan use only — assets © HoYoverse. */\n` +
  `window.GAME_WEAPONS = window.GAME_WEAPONS || {};\n` +
  `window.GAME_WEAPONS.zzz = ${JSON.stringify({ total, icon: pick.icon || "", groups: out }, null, 2)};\n`;
await Bun.write("data/zzz-wengines.js", file);
console.log(`wrote data/zzz-wengines.js — ${total} engines, ${items.filter((i) => i.icon).length} icons`);
if (missed.length) console.log("no icon for:", missed.join(", "));
