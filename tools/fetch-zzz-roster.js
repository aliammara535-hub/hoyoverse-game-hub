/* Builds data/zzz-roster.js: every playable Zenless Zone Zero Agent.
   Names, Attributes, Specialties, ranks, signature W-Engines and release versions come
   from the Zenless Zone Zero wiki. The hand-written sheets in data/zzz.js stay as they are;
   this file only appends the Agents that are missing. Fan use only — assets © HoYoverse. */

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const API = "https://zenless-zone-zero.fandom.com/api.php";

async function api(params) {
  const q = new URLSearchParams({ ...params, format: "json" });
  const r = await fetch(`${API}?${q}`, { headers: { "user-agent": UA } });
  if (!r.ok) throw new Error(`wiki ${r.status}`);
  return r.json();
}

function clean(s) {
  return String(s == null ? "" : s)
    .replace(/<ref[^>]*\/>/g, "")
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\{\{[^{}]*\}\}/g, "")
    .replace(/\[\[([^\]|]*)\|([^\]]*)\]\]/g, "$2")
    .replace(/\[\[([^\]]*)\]\]/g, "$1")
    .replace(/'''?/g, "")
    .replace(/&shy;/g, "")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function slug(name) {
  return String(name)
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const today = "2026-12-12";

/* One archetype sheet per Specialty. Disc sets are the common endgame picks for the role. */
const SPEC_BUILD = {
  "Attack": {
    role: "Attack",
    sets: [
      { name: "Woodpecker Electro (4pc)", note: "Crit rate and a stacking ATK bonus — the safe default on a crit carry." },
      { name: "Elemental set for the Agent (4pc)", note: "Use the set for the Agent's own Attribute when the kit buffs that damage type." }
    ],
    main: ["Slot 4: CRIT Rate or CRIT DMG", "Slot 5: damage bonus for the Agent's Attribute", "Slot 6: ATK%"],
    sub: "CRIT Rate ≈ CRIT DMG > ATK% > PEN",
    talents: "Basic Attack > Special > Ultimate; the core passive carries a large share of the damage",
    energy: "Reach 50%+ CRIT Rate before you stack CRIT DMG. Energy Regen only matters for Ultimate uptime.",
    alts: ["Starlight Engine — free Attack W-Engine", "Marcato Desire — event Attack W-Engine", "Cannon Rotor — crit rate stat stick"],
    tips: ["This is an archetype sheet: confirm the exact best set and W-Engine for the kit in-game.", "Attack Agents spend the stun window — do not burst while the enemy is not stunned.", "Crit is the damage stat; Impact belongs to your Stun Agent."]
  },
  "Anomaly": {
    role: "Anomaly",
    sets: [
      { name: "Freedom Blues (4pc)", note: "Anomaly Proficiency and faster application — the generic pick." },
      { name: "Elemental anomaly set (4pc)", note: "The Attribute set for the Agent's own element, for its anomaly damage bonus." }
    ],
    main: ["Slot 4: Anomaly Proficiency", "Slot 5: damage bonus for the Agent's Attribute", "Slot 6: Anomaly Mastery or ATK%"],
    sub: "Anomaly Proficiency > ATK% > PEN; crit is wasted on an Anomaly Agent",
    talents: "Special > Basic Attack > Ultimate",
    energy: "Aim for 300+ Anomaly Proficiency. Add Anomaly Mastery only if the anomaly triggers too slowly.",
    alts: ["Rainforest Gourmet — Anomaly Proficiency", "Weeping Cradle — PEN and anomaly", "Roaring Ride — budget anomaly engine"],
    tips: ["This is an archetype sheet: confirm the exact best set and W-Engine for the kit in-game.", "Anomaly damage ignores crit — proficiency is the damage stat.", "A second applier of a different Attribute turns the team into a Disorder team."]
  },
  "Stun": {
    role: "Stun",
    sets: [
      { name: "Shockstar Disco (4pc)", note: "Impact — the daze bar fills faster, which is the whole job." },
      { name: "Swing Jazz (4pc)", note: "Energy for the Special and a team damage buff after the Ultimate." }
    ],
    main: ["Slot 4: ATK% or CRIT Rate (only for the Agent's own damage)", "Slot 5: damage bonus for the Attribute", "Slot 6: Impact"],
    sub: "Impact > ATK% > CRIT",
    talents: "Basic Attack > Special; the core passive usually adds daze or a debuff",
    energy: "Impact on slot 6 is the most important stat. Add Energy Regen if the Special is slow.",
    alts: ["Steam Oven — free Stun W-Engine", "Precious Fossilized Core — Impact stat stick", "Six Shooter — budget Impact engine"],
    tips: ["This is an archetype sheet: confirm the exact best set and W-Engine for the kit in-game.", "Leave the field once the enemy is stunned — the carry owns that window.", "Impact substats are small numbers that add up; do not skip them."]
  },
  "Support": {
    role: "Support",
    sets: [
      { name: "Astral Voice (4pc)", note: "Team ATK after the Ultimate — the standard support set." },
      { name: "Swing Jazz (4pc)", note: "Energy Regen and a team damage buff; use it when the buff is Ultimate-gated." }
    ],
    main: ["Slot 4: ATK% (or the stat the buff scales on)", "Slot 5: ATK% or the Agent's Attribute", "Slot 6: Energy Regen"],
    sub: "Energy Regen > ATK% > HP%",
    talents: "Special ≈ Core Passive > Ultimate; buffs scale with these levels",
    energy: "Ultimate uptime is the build. Stack Energy Regen and level the core passive high.",
    alts: ["Kaboom the Cannon — team ATK buff", "Slice of Time — Energy support", "Any own-faction Support W-Engine"],
    tips: ["This is an archetype sheet: confirm the exact best set and W-Engine for the kit in-game.", "Buff before the carry's window, not after it.", "Support Agents rarely need crit — spend the discs on Energy and the buff stat."]
  },
  "Defense": {
    role: "Defense",
    sets: [
      { name: "Proto Punk (4pc)", note: "Team damage bonus while a shield is up — the Defense default." },
      { name: "Soul Rock (4pc)", note: "DEF and damage reduction when the Agent is the one taking hits." }
    ],
    main: ["Slot 4: HP% or DEF%", "Slot 5: HP% or DEF%", "Slot 6: Energy Regen or Impact"],
    sub: "HP% / DEF% > Energy Regen > Effect-related stats the kit names",
    talents: "Special ≈ Core Passive > Ultimate",
    energy: "Build the stat the shield scales on, then Energy Regen so the shield is always ready.",
    alts: ["Any Defense W-Engine with HP or DEF", "Big Cylinder — budget defensive engine", "Original Transmorpher — HP engine"],
    tips: ["This is an archetype sheet: confirm the exact best set and W-Engine for the kit in-game.", "A shield goes up before the boss's big move, not after it.", "Defense Agents also supply a debuff or a buff — level the core passive for it."]
  },
  "Rupture": {
    role: "Rupture",
    sets: [
      { name: "Newest Rupture-oriented set (4pc)", note: "Rupture is a newer Specialty: farm the current set that lists the Agent." },
      { name: "Woodpecker Electro (4pc)", note: "Crit fallback only if the kit turns out to scale crit." }
    ],
    main: ["Slot 4: the stat the core passive converts (often CRIT or HP%)", "Slot 5: damage bonus for the Agent's Attribute", "Slot 6: ATK% or HP%"],
    sub: "Read the core passive first — Rupture kits convert a named stat into damage",
    talents: "Basic Attack ≈ Special > Ultimate",
    energy: "Rupture ignores some of the normal crit rules, so copy a guide only after you read the kit's own scaling.",
    alts: ["The Agent's signature W-Engine", "Any current Attack W-Engine with the converted stat", "A 4★ engine with ATK% while you save"],
    tips: ["This is an archetype sheet: confirm the exact best set and W-Engine for the kit in-game.", "Rupture is a new Specialty — community builds are still settling.", "The converted stat is the whole build; do not default to plain crit."]
  },
  "Armorer": {
    role: "Armorer",
    sets: [
      { name: "Newest Armorer-oriented set (4pc)", note: "Armorer is a 3.4 Specialty: farm the set that lists the Agent." },
      { name: "Fallback: current crit Attack set", note: "Only if the kit scales crit like an Attack Agent." }
    ],
    main: ["Unconfirmed at launch — check the core passive before locking discs", "Expect slot 6 ATK% or Energy Regen on a damage build"],
    sub: "Unconfirmed; build the resource the kit names",
    talents: "Unconfirmed",
    energy: "Brand-new Specialty: treat the first weeks as a test period rather than a farming target.",
    alts: ["The Agent's 3.4 signature W-Engine", "Any current engine with the kit's main stat", "Do not pull an old signature expecting it to fit"],
    tips: ["This is an archetype sheet: confirm the exact best set and W-Engine for the kit in-game.", "Armorer gear is new; do not pre-farm old sets for it.", "Level the core passive early — new Specialties hide their scaling there."]
  }
};

const CHIP = {
  Attack: "Attack", Anomaly: "Anomaly", Stun: "Stun", Support: "Support",
  Defense: "Defense", Rupture: "Rupture", Armorer: "Armorer"
};

const ALIAS = {
  "Ellen Joe": "ellen", "Zhu Yuan": "zhu-yuan", "Nekomiya Mana": "nekomata", "Von Lycaon": "lycaon",
  "Koleda Belobog": "koleda", "Grace Howard": "grace", "Soldier 11": "soldier-11", "Jane Doe": "jane-doe",
  "Burnice White": "burnice", "Tsukishiro Yanagi": "yanagi", "Hoshimi Miyabi": "miyabi", "Astra Yao": "astra",
  "Evelyn Chevalier": "evelyn", "Trigger": "trigger", "Vivian Banshee": "vivian", "Yixuan": "yixuan",
  "Sunbringer": "sunbringer", "Robin": "robin-zzz", "Kafka": "kafka-zzz"
};

async function categoryMembers(cat) {
  const j = await api({ action: "query", list: "categorymembers", cmtitle: "Category:" + cat, cmlimit: "500" });
  return (j.query?.categorymembers || []).map((m) => m.title).filter((t) => !t.startsWith("Category:") && !t.includes("/"));
}

async function mapOf(categories) {
  const out = {};
  for (const cat of categories) {
    const names = await categoryMembers(cat);
    for (const n of names) out[n] = cat.replace(/ (Attribute|Specialty) Agents$/, "").replace(/ Agents$/, "");
  }
  return out;
}

function parseDate(s) {
  const iso = /(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s || "");
  if (iso) return `${iso[1]}-${iso[2].padStart(2, "0")}-${iso[3].padStart(2, "0")}`;
  const m = /([A-Za-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(\d{4})/.exec(s || "");
  if (!m) return "";
  const months = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };
  const mo = months[m[1].toLowerCase()];
  if (!mo) return "";
  return `${m[3]}-${String(mo).padStart(2, "0")}-${m[2].padStart(2, "0")}`;
}

async function versionDates() {
  const j = await api({ action: "query", list: "allpages", apprefix: "Version/", aplimit: "200" });
  const pages = (j.query?.allpages || []).map((p) => p.title).filter((t) => /^Version\/\d/.test(t));
  const out = [];
  for (let i = 0; i < pages.length; i += 5) {
    await Promise.all(pages.slice(i, i + 5).map(async (page) => {
      const r = await api({ action: "parse", page, prop: "wikitext", formatversion: "2" });
      const t = r.parse?.wikitext || "";
      const v = /\|\s*version\s*=\s*([\d.]+)/.exec(t);
      const d = /\|\s*date\s*=\s*([^\n|]*)/.exec(t);
      const iso = d ? parseDate(d[1]) : "";
      if (v && iso) out.push({ version: v[1], date: iso });
    }));
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

function versionFor(date, versions) {
  if (!date) return null;
  let hit = null;
  for (const v of versions) if (v.date <= date) hit = v;
  return hit ? hit.version : null;
}

function compareVersion(a, b) {
  const pa = String(a).split(".").map(Number), pb = String(b).split(".").map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d;
  }
  return 0;
}

function blurbFrom(text, fallback) {
  const start = text.indexOf("{{Agent Infobox");
  if (start === -1) return fallback;
  const body = text.slice(text.indexOf("\n}}", start) + 3);
  const lines = body.split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("{") && !l.startsWith("|") && !l.startsWith("=") && !l.startsWith("[[File:") && !l.startsWith("[[Category:") && !l.startsWith("=="))
    .map(clean)
    .filter((l) => l.length >= 40);
  const generic = /^is a playable|^An? .* is a playable \[?\[?Agent/i;
  const pick = lines.find((l) => !generic.test(l) && l.length >= 60) || lines[0];
  if (!pick) return fallback;
  const cut = pick.slice(0, 240);
  const end = cut.search(/\.\s/);
  const out = (end > 50 ? cut.slice(0, end + 1) : cut).trim();
  return out.length > 200 ? out.slice(0, 197).trimEnd() + "…" : out;
}

globalThis.window = globalThis;
await import("../data/zzz.js");
const G = globalThis.GAME_ZZZ;
const existing = new Set(G.characters.map((c) => c.id));

const currentVersion = "3.4";
const [playable, upcoming, versions, attrMap, specMap, rankMap] = await Promise.all([
  categoryMembers("Playable Agents"),
  categoryMembers("Upcoming Agents"),
  versionDates(),
  mapOf(["Physical Attribute Agents", "Fire Attribute Agents", "Ice Attribute Agents", "Electric Attribute Agents", "Ether Attribute Agents", "Frost Attribute Agents", "Wind Attribute Agents", "Lumiflux Attribute Agents", "Auric Ink Attribute Agents", "Honed Edge Attribute Agents", "Genesis Flare Attribute Agents"]),
  mapOf(["Attack Specialty Agents", "Anomaly Specialty Agents", "Stun Specialty Agents", "Support Specialty Agents", "Defense Specialty Agents", "Rupture Specialty Agents", "Armorer Specialty Agents"]),
  mapOf(["S-Rank Agents", "A-Rank Agents", "I-Rank Agents"])
]);

const names = [...new Set([...playable, ...upcoming])].filter((n) => !ALIAS[n] || !existing.has(ALIAS[n]));
const built = [];
const skipped = [];

for (let i = 0; i < names.length; i += 4) {
  await Promise.all(names.slice(i, i + 4).map(async (title) => {
    if (existing.has(slug(title))) { skipped.push(title + " (already on the site)"); return; }

    const r = await api({ action: "parse", page: title, prop: "wikitext", formatversion: "2" });
    const text = r.parse?.wikitext || "";
    const box = text.slice(text.indexOf("{{Agent Infobox"), text.indexOf("\n}}", text.indexOf("{{Agent Infobox")) + 3) || text;
    const param = (k) => {
      const m = new RegExp("\\|\\s*" + k + "\\s*=\\s*([^\\n]*)").exec(box);
      const v = m ? clean(m[1]) : "";
      return /[|=]/.test(v) ? "" : v;
    };
    const name = param("name") || title;
    const element = attrMap[title];
    const specialty = specMap[title];
    if (!element || !specialty) { skipped.push(`${title} (no Attribute or Specialty)`); return; }
    const tpl = SPEC_BUILD[specialty];
    if (!tpl) { skipped.push(`${title} (unknown Specialty ${specialty})`); return; }

    const rank = (rankMap[title] || "S").charAt(0).toUpperCase();
    const rarity = rank === "A" ? 4 : 5;
    const released = parseDate(param("releaseDate"));
    let version = versionFor(released, versions);
    let status = "available";
    if (upcoming.includes(title) || (released && released > today)) { status = "upcoming"; version = "TBA"; }
    else if (!version) version = currentVersion;
    else if (version === currentVersion) status = "new";

    const sig = param("w-engine");
    const faction = (param("faction") || param("type2")).split(/[;,]/)[0].trim();
    const fallback = `A ${element} ${specialty} Agent${faction ? " from " + faction : ""} in Zenless Zone Zero.`;
    const blurb = blurbFrom(text, fallback);
    const chips = CHIP[specialty] || specialty;

    built.push({
      id: slug(title),
      name,
      wiki: title,
      rarity,
      element,
      role: tpl.role,
      gearType: specialty,
      status,
      version,
      blurb,
      build: {
        best: sig || "The Agent's signature W-Engine",
        bestNote: sig
          ? "Their signature W-Engine. Any engine with the same role and stat fits while you save for it."
          : "No signature W-Engine is listed on the wiki page yet; use an engine that matches the role and stat.",
        alts: tpl.alts,
        sets: tpl.sets,
        main: tpl.main,
        sub: tpl.sub,
        talents: tpl.talents,
        energy: tpl.energy
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: `Expert Challenge — ${chips}-type skill chips` },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — the sets named in the build" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: name + " shell", members: [name, "Stun Agent", "Support or Defense"], note: `The slots a ${specialty} Agent wants: daze for the stun window, then a buffer, shielder or healer. Swap the third slot for the content.` }
      ],
      tips: tpl.tips,
      matNote: "Archetype sheet: the signature engine, disc sets and team slots are the common picks for this Specialty. Check the core passive and the current patch notes before you spend energy."
    });
  }));
}

built.sort((a, b) => {
  if (a.version === "TBA" && b.version !== "TBA") return 1;
  if (b.version === "TBA" && a.version !== "TBA") return -1;
  return compareVersion(a.version, b.version) || a.name.localeCompare(b.name);
});

const file =
  `/* generated by tools/fetch-zzz-roster.js — ${built.length} extra playable Agents.\n` +
  `   Names, Attributes, Specialties, ranks, W-Engines and versions come from the Zenless Zone Zero wiki.\n` +
  `   The hand-written sheets in data/zzz.js are kept; this file only appends the rest. Fan use only — assets © HoYoverse. */\n` +
  `(function () {\n  var G = window.GAME_ZZZ;\n  if (!G) return;\n  G.characters = G.characters.concat(${JSON.stringify(built, null, 2)});\n})();\n`;
await Bun.write("data/zzz-roster.js", file);

console.log(`wrote data/zzz-roster.js — ${built.length} Agents, roster now ${G.characters.length + built.length}`);
console.log("skipped:", skipped.length);
skipped.forEach((s) => console.log("  " + s));
console.log("versions from the wiki:", versions.map((v) => v.version + "@" + v.date).join(" "));
built.forEach((c) => console.log("  " + c.version + " " + c.name + " (" + c.element + " / " + c.gearType + ")"));
const byEl = {}, bySpec = {}, byVer = {};
built.forEach((c) => {
  byEl[c.element] = (byEl[c.element] || 0) + 1;
  bySpec[c.gearType] = (bySpec[c.gearType] || 0) + 1;
  byVer[c.version] = (byVer[c.version] || 0) + 1;
});
console.log("elements:", JSON.stringify(byEl));
console.log("specialties:", JSON.stringify(bySpec));
console.log("versions:", JSON.stringify(byVer));
