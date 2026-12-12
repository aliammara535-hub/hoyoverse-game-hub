/* Builds data/genshin-weapons.js: every Genshin weapon with its inventory art, base stats,
   passive and the best characters for it. Best characters come from this codex's own
   character sheets (build.best and build.alts); weapons no sheet uses get a stat-fit note.
   Fan use only — text and art via the Genshin wiki, assets © HoYoverse. */
import { mkdir } from "node:fs/promises";

globalThis.window = globalThis;
for (const f of ["../data/icons.js", "../data/genshin.js", "../data/genshin-roster.js", "../data/genshin-roster2.js", "../data/genshin-nodkrai.js"]) {
  try { await import(f); } catch (e) { console.log("skip", f, e.message); }
}

const WIKI = "https://genshin-impact.fandom.com";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const GROUPS = [
  { id: "sword", name: "Swords", wiki: "Sword" },
  { id: "claymore", name: "Claymores", wiki: "Claymore" },
  { id: "polearm", name: "Polearms", wiki: "Polearm" },
  { id: "bow", name: "Bows", wiki: "Bow" },
  { id: "catalyst", name: "Catalysts", wiki: "Catalyst" }
];

const FIT = {
  "energy recharge": "a support or sub-DPS that needs its burst back faster",
  "crit rate": "a damage dealer that builds crit",
  "crit dmg": "a damage dealer that builds crit damage",
  "atk": "an on-field attacker that scales with ATK",
  "hp": "a character whose kit scales with HP",
  "def": "a character whose kit scales with DEF",
  "elemental mastery": "a reaction team (Swirl, Bloom or Hyperbloom)",
  "physical dmg bonus": "a physical normal-attack user"
};

function norm(s) {
  return String(s == null ? "" : s).toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/\b[24]pc\b/g, " ")
    .replace(/\bseries\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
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
    if (!/^Weapon\b/i.test(t)) continue;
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

/* 1. best characters from the codex's own character sheets */
const users = new Map(); // norm(weapon) -> [{ char, role }]
for (const c of window.GAME_GENSHIN.characters) {
  const add = (raw) => {
    const name = clean(String(raw).split(/\s+—\s+/)[0]);
    const key = norm(name);
    if (key.length < 3) return;
    if (!users.has(key)) users.set(key, []);
    const list = users.get(key);
    if (!list.some((u) => u.char === c.name)) list.push({ char: c.name, role: c.role || "" });
  };
  if (c.build && c.build.best) add(c.build.best);
  ((c.build && c.build.alts) || []).forEach(add);
}
console.log("codex weapon links:", users.size);

/* 2. every weapon page in Category:Weapons */
const pages = [];
for (let from = ""; ; ) {
  const j = await api({ action: "query", list: "categorymembers", cmtitle: "Category:Weapons", cmlimit: "500", cmnamespace: "0", ...(from ? { cmcontinue: from } : {}) });
  for (const m of j.query?.categorymembers || []) pages.push(m.title);
  from = j.continue?.cmcontinue || "";
  if (!from) break;
}
console.log("pages:", pages.length);

const SYNC_ICONS = (window.GAME_ICONS && window.GAME_ICONS.genshin) || {};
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
    const type = clean(fields.type);
    const group = GROUPS.find((g) => g.wiki.toLowerCase() === type.toLowerCase());
    if (!group) continue;
    const name = p.title;
    if (!fields.quality) continue;
    if (/\b(sword|claymore|polearm|bow|catalyst)$/i.test(name) && norm(name) === norm(type)) continue;

    // first gallery image: Weapon <Name>.png
    const imgField = String(fields.image || "");
    const imgMatch = imgField.match(/Weapon[^\n|]*?\.(?:png|jpg|jpeg|webp)/i);
    const imgTitle = imgMatch ? imgMatch[0] : "";

    // refine-1 values for the (varN) placeholders in the passive text
    let effect = String(fields.effect || "");
    effect = effect.replace(/\((var[1-5])\)/g, (all, v) => {
      const rank = clean(fields["eff_rank1_" + v.toLowerCase()]);
      return rank !== "" ? rank : all;
    });
    effect = clean(effect);
    if (effect.length > 240) effect = effect.slice(0, 240).replace(/\s+\S*$/, "") + "…";

    const statType = clean(fields["2nd_stat_type"]);
    const statVal = clean(fields["2nd_stat"]).replace(/^([0-9.]+%?)[a-z]*$/i, "$1");
    const linked = users.get(norm(name)) || [];

    items.push({
      name,
      group: group.id,
      rarity: Number(fields.quality) || 0,
      type,
      atk: parseFloat(String(fields.base_atk || "").replace(/[^0-9.].*$/, "")) || 0,
      stat: statType ? statType + (statVal ? " " + statVal : "") : "",
      passive: clean(fields.passive),
      effect,
      obtain: clean(fields.obtain),
      best: linked.map((u) => u.char),
      fit: "Best fit: " + (FIT[statType.toLowerCase()] || "a " + type.toLowerCase() + " user that wants " + (statType || "this stat")),
      imgTitle
    });
  }
  if (i % 100 === 0) console.log("parsed", i);
}
console.log("items:", items.length);

/* 3. icons: reuse data/icons.js first, download the rest */
await mkdir("assets/img/items", { recursive: true });
let done = 0;
const missed = [];
async function grab(it) {
  const known = SYNC_ICONS[norm(it.name)];
  if (known) { it.icon = known; return; }
  let hit = null;
  if (it.imgTitle) {
    const info = await imageInfo(it.imgTitle);
    if (info) hit = { title: it.imgTitle, info };
  }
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
      atk: it.atk,
      stat: it.stat,
      passive: it.passive,
      effect: it.effect,
      obtain: it.obtain,
      best: it.best,
      fit: it.fit
    }));
  return { id: g.id, name: g.name, blurb: blurbFor(g.id), items: list };
});

function blurbFor(id) {
  if (id === "sword") return "Fast, one-handed blades. Most sword characters are supports, healers or crit-scaling on-fielders.";
  if (id === "claymore") return "Heavy two-handed weapons. Big single hits, and the only way to break Geo shields fast.";
  if (id === "polearm") return "Long reach and fast normal-attack strings, the default for on-field DPS and shield bots.";
  if (id === "bow") return "Charged shots for on-field archers, or a pure stat stick for off-field supports.";
  return "Catalysts always apply the character's element on normal attacks, so the passive matters as much as the ATK.";
}

const total = out.reduce((n, g) => n + g.items.length, 0);
const pick = items.find((i) => i.name === "Wolf's Gravestone" && i.icon) || items.find((i) => i.rarity === 5 && i.icon) || {};
const file =
  `/* generated by tools/fetch-weapon-catalog.js — ${total} Genshin weapons, art and text via the Genshin wiki.\n` +
  `   Best characters come from the character sheets in this codex. Fan use only — assets © HoYoverse. */\n` +
  `window.GAME_WEAPONS = {\n  genshin: ${JSON.stringify({ total, icon: pick.icon || "", groups: out }, null, 2)}\n};\n`;
await Bun.write("data/genshin-weapons.js", file);
console.log(`wrote data/genshin-weapons.js — ${total} weapons, ${items.filter((i) => i.icon).length} icons`);
if (missed.length) console.log("no icon for:", missed.join(", "));
