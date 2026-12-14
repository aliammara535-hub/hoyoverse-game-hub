/* Builds data/hsr-lightcones.js: every Honkai: Star Rail Light Cone with its inventory art,
   path, rarity, passive and the characters it suits. Best characters come from this codex's
   own character sheets (build.best and build.alts) plus the wiki's featured character.
   Fan use only — text and art via the Star Rail wiki, assets © HoYoverse. */
import { mkdir } from "node:fs/promises";

globalThis.window = globalThis;
for (const f of ["../data/icons.js", "../data/hsr.js", "../data/hsr-roster.js"]) {
  try { await import(f); } catch (e) { console.log("skip", f, e.message); }
}

const WIKI = "https://honkai-star-rail.fandom.com";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const PATHS = [
  { id: "destruction", name: "Destruction" },
  { id: "hunt", name: "The Hunt" },
  { id: "erudition", name: "Erudition" },
  { id: "harmony", name: "Harmony" },
  { id: "nihility", name: "Nihility" },
  { id: "preservation", name: "Preservation" },
  { id: "abundance", name: "Abundance" },
  { id: "remembrance", name: "Remembrance" },
  { id: "elation", name: "Elation" }
];

const BLURB = {
  destruction: "High multipliers and self-buffs. The default cone path for on-field damage dealers who trade safety for output.",
  hunt: "Single-target damage. Hunt cones reward crit and speed, so they suit boss killers rather than wave clearers.",
  erudition: "Area damage. Erudition cones boost multi-target hits, ultimate damage and follow-up attacks.",
  harmony: "Team buffs. Almost every Harmony cone grants the whole party something, so it is rarely wasted.",
  nihility: "Debuffs and damage over time. Nihility cones boost effect hit rate, DoT and Break.",
  preservation: "Shields and taunts. Preservation cones turn DEF into team safety.",
  abundance: "Healing. Abundance cones add healing output, cleanse or energy for the healer.",
  remembrance: "Summons and memosprites. Remembrance cones boost the servant, not the wearer.",
  elation: "The 4.7 path. Elation cones push follow-up attacks and team-wide crit damage."
};

const FIT = {
  "hp": "a character whose kit scales with HP",
  "atk": "an attacker that scales with ATK",
  "def": "a character whose kit scales with DEF",
  "crit rate": "a damage dealer that builds crit rate",
  "crit dmg": "a damage dealer that builds crit damage",
  "break effect": "a Break Effect team",
  "effect hit rate": "a debuffer that needs debuffs to land",
  "energy regeneration rate": "a support that wants its ultimate back sooner",
  "speed": "a support that wants to act first"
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
    .replace(/\{\{Color\|[a-z]+\|([^{}]*)\}\}/gi, "$1")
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
  return norm(s).replace(/\s+/g, "-").slice(0, 70) || "cone";
}

/* 1. best characters from the codex's own character sheets */
const users = new Map();
for (const c of window.GAME_HSR.characters) {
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
console.log("codex cone links:", users.size);

/* 2. every Light Cone page in Category:Light Cones */
const pages = [];
for (let from = ""; ; ) {
  const j = await api({ action: "query", list: "categorymembers", cmtitle: "Category:Light Cones", cmlimit: "500", cmnamespace: "0", ...(from ? { cmcontinue: from } : {}) });
  for (const m of j.query?.categorymembers || []) pages.push(m.title);
  from = j.continue?.cmcontinue || "";
  if (!from) break;
}
console.log("pages:", pages.length);

const SYNC_ICONS = (window.GAME_ICONS && window.GAME_ICONS.hsr) || {};
const items = [];
for (let i = 0; i < pages.length; i += 20) {
  const batch = pages.slice(i, i + 20);
  const j = await api({ action: "query", prop: "revisions", rvprop: "content", rvslots: "main", titles: batch.join("|") });
  for (const p of Object.values(j.query?.pages || {})) {
    const wt = p.revisions?.[0]?.slots?.main?.["*"];
    if (!wt) continue;
    if (!/Light Cone Infobox/i.test(wt)) continue;
    const fields = {};
    for (const m of wt.matchAll(/^\|\s*([A-Za-z0-9_]+)[ \t]*=[ \t]*([\s\S]*?)(?=\n[ \t]*\||\n\}\})/gm)) {
      const k = m[1].toLowerCase();
      if (!(k in fields)) fields[k] = m[2].trim();
    }
    const rarity = Number(clean(fields.rarity)) || 0;
    if (!rarity) continue;
    let path = clean(fields.effect_path);
    let group = PATHS.find((g) => g.name.toLowerCase() === path.toLowerCase());
    if (!group) {
      const m = wt.match(/path of \[\[([^\]|]+)/);
      const guess = m ? m[1] : "";
      group = PATHS.find((g) => g.name.toLowerCase() === guess.toLowerCase());
    }
    if (!group) {
      console.log("no path:", p.title, path);
      continue;
    }

    const imgMatch = String(fields.image || "").match(/Light Cone[^\n|]*?\.[a-z]+/i);
    const imgTitle = imgMatch ? imgMatch[0] : "";

    let effect = String(fields.effect || "");
    effect = effect.replace(/\((var[1-5])\)/gi, (all, v) => {
      const rank = clean(fields["eff_rank1_" + v.toLowerCase()]);
      return rank !== "" ? rank : all;
    });
    // Some pages write {{Color|h|...}} around the number already; clean() strips the template.
    effect = clean(effect);
    if (effect.length > 240) effect = effect.slice(0, 240).replace(/\s+\S*$/, "") + "…";

    const featured = clean(fields.characters).split(/[,;]/).map((s) => s.trim()).filter(Boolean);
    const linked = (users.get(norm(p.title)) || []).map((u) => u.char);
    const best = linked.concat(featured.filter((n) => linked.indexOf(n) === -1 && n !== "None"));

    const statText = clean(fields.stat || fields.secondary_stat || "");
    items.push({
      name: p.title,
      group: group.id,
      rarity,
      path: group.name,
      passive: clean(fields.passive),
      effect,
      obtain: clean(fields.obtain).replace(/\s*\n\s*/g, ", "),
      stat: statText,
      best,
      fit: "Best fit: " + (FIT[statText.toLowerCase()] || "a " + group.name + " character that wants this passive"),
      imgTitle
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
  if (!info) info = await imageInfo(`Light Cone ${it.name}.png`);
  if (!info) { missed.push(it.name); return; }
  const base = `assets/img/items/hsr-${slug(it.imgTitle || "Light Cone " + it.name)}`;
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
const out = PATHS.map((g) => {
  const list = items
    .filter((it) => it.group === g.id)
    .sort((a, b) => (b.rarity - a.rarity) || a.name.localeCompare(b.name))
    .map((it) => ({
      name: it.name,
      rarity: it.rarity,
      ...(it.icon ? { icon: it.icon } : {}),
      type: it.path,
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
const pick = items.find((i) => i.canPick) || items.find((i) => i.rarity === 5 && i.icon) || items.find((i) => i.icon) || {};
const file =
  `/* generated by tools/fetch-lightcone-catalog.js — ${total} Star Rail Light Cones, art and text via the Star Rail wiki.\n` +
  `   Best characters come from the character sheets in this codex plus the wiki's featured character. Fan use only — assets © HoYoverse. */\n` +
  `window.GAME_WEAPONS = window.GAME_WEAPONS || {};\n` +
  `window.GAME_WEAPONS.hsr = ${JSON.stringify({ total, icon: pick.icon || "", groups: out }, null, 2)};\n`;
await Bun.write("data/hsr-lightcones.js", file);
console.log(`wrote data/hsr-lightcones.js — ${total} cones, ${items.filter((i) => i.icon).length} icons`);
if (missed.length) console.log("no icon for:", missed.join(", "));
