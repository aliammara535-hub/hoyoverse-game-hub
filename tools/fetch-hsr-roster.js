/* Builds data/hsr-roster.js: every playable Honkai: Star Rail character from 1.0 to 4.8.
   Names, combat types, paths, rarity, signature Light Cones and release versions come
   from the Star Rail wiki. The 18 hand-written sheets in data/hsr.js stay as they are;
   this file only appends the characters that are missing. Fan use only — assets © HoYoverse. */

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const API = "https://honkai-star-rail.fandom.com/api.php";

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

const ELEMENT_NOTE = {
  Physical: "Physical",
  Fire: "Fire",
  Ice: "Ice",
  Lightning: "Lightning",
  Wind: "Wind",
  Quantum: "Quantum",
  Imaginary: "Imaginary"
};

/* One archetype sheet per Path. Relic sets are the common endgame picks for the role. */
const PATH_BUILD = {
  "Destruction": {
    role: "Destruction · DPS",
    sets: [
      { name: "Musketeer of Wild Wheat (4pc)", note: "Attack and Speed, and a boost to basic attacks — the safe default on a crit carry." },
      { name: "Longevous Disciple (4pc)", note: "Use it when the kit scales on HP or loses HP on purpose." }
    ],
    main: ["Body: CRIT Rate or CRIT DMG", "Feet: ATK% (SPD to reach the team breakpoint)", "Sphere: damage bonus for the character's element", "Rope: ATK%"],
    sub: "CRIT Rate ≈ CRIT DMG > ATK% > SPD > Break Effect",
    talents: "Ultimate ≈ Skill > Basic ATK",
    energy: "134 SPD is the usual damage-dealer target; go higher only for a tuned rotation.",
    alts: ["On the Fall of an Aeon — free 5★ from Herta's store", "Something Irreplaceable — attack and self-healing", "Under the Blue Sky — 4★ crit rate"],
    tips: ["This is an archetype sheet: confirm the exact best set and Light Cone for the kit in-game.", "Build crit unless the kit says otherwise — a Break build needs a Break team around it.", "Level the Ultimate and Skill first; they carry most of the multiplier."]
  },
  "The Hunt": {
    role: "The Hunt · DPS",
    sets: [
      { name: "Musketeer of Wild Wheat (4pc)", note: "Attack and Speed; a clean default for a single-target crit carry." },
      { name: "Pioneer Diver of Dead Waters (4pc)", note: "Crit and damage against debuffed targets — strong in a debuff team." }
    ],
    main: ["Body: CRIT Rate or CRIT DMG", "Feet: ATK% (SPD to tune the turn order)", "Sphere: damage bonus for the character's element", "Rope: ATK%"],
    sub: "CRIT Rate ≈ CRIT DMG > ATK% > SPD > Break Effect",
    talents: "Skill ≈ Ultimate > Basic ATK",
    energy: "Tune Speed so the supports act before the carry; 134 SPD is the common floor.",
    alts: ["Cruising in the Stellar Sea — free 5★ from Herta's store", "Swordplay — 4★ with a stacking damage bonus", "Only Silence Remains — crit rate stat stick"],
    tips: ["This is an archetype sheet: confirm the exact best set and Light Cone for the kit in-game.", "Single-target carries want one big buff window, not spread-out damage.", "Crit beats Break on this path unless the kit converts Break into damage."]
  },
  "Erudition": {
    role: "Erudition · DPS",
    sets: [
      { name: "The Ashblazing Grand Duke (4pc)", note: "Follow-up attack damage and stacking attack — the AoE carry set." },
      { name: "Musketeer of Wild Wheat (4pc)", note: "Attack and Speed fallback while you farm." }
    ],
    main: ["Body: CRIT Rate or CRIT DMG", "Feet: ATK% (SPD if the team needs it)", "Sphere: damage bonus for the character's element", "Rope: ATK%"],
    sub: "CRIT Rate ≈ CRIT DMG > ATK% > SPD",
    talents: "Ultimate ≈ Talent > Skill",
    energy: "Erudition carries usually run at 134 SPD or slower with a Speed-tuned support.",
    alts: ["Night on the Milky Way — attack and AoE damage", "The Birth of the Self — free follow-up cone", "Today Is Another Peaceful Day — energy-scaled damage"],
    tips: ["This is an archetype sheet: confirm the exact best set and Light Cone for the kit in-game.", "Erudition is for multi-target content; single-target fights waste much of the kit.", "Keep the whole field alive so the splash damage has targets."]
  },
  "Harmony": {
    role: "Harmony · Support",
    sets: [
      { name: "Messenger Traversing Hackerspace (4pc)", note: "Speed for the whole team after the ultimate — the standard support set." },
      { name: "2pc Messenger + 2pc HP or DEF set", note: "Survivability stopgap while you farm the 4-piece." }
    ],
    main: ["Body: CRIT DMG if the buff scales on it, otherwise HP% or DEF%", "Feet: SPD", "Sphere: HP% or DEF%", "Rope: Energy Regeneration Rate"],
    sub: "SPD > HP% / DEF% > Effect RES > CRIT DMG (only if the buff scales on it)",
    talents: "Skill > Ultimate > Talent",
    energy: "Aim for 160+ SPD and enough Energy Regeneration to keep the buff up every rotation.",
    alts: ["Past and Future — damage bonus after the skill", "Dance! Dance! Dance! — action advance for the team", "Memories of the Past — free break-focused option"],
    tips: ["This is an archetype sheet: confirm the exact best set and Light Cone for the kit in-game.", "Speed tune so the buff lands before the carry acts — that timing is the whole job.", "Skill Point economy matters more than personal damage."]
  },
  "Nihility": {
    role: "Nihility · DoT",
    sets: [
      { name: "Prisoner in Deep Confinement (4pc)", note: "Ignores defence for each DoT on the target — the DoT set." },
      { name: "2pc Prisoner + 2pc Messenger", note: "Budget mix while you farm." }
    ],
    main: ["Body: ATK% (Effect Hit Rate if the kit needs it)", "Feet: SPD", "Sphere: damage bonus for the element, or ATK%", "Rope: ATK% (Energy if the ultimate is inconsistent)"],
    sub: "ATK% > SPD > Effect Hit Rate (to the kit's threshold) > Break Effect",
    talents: "Skill > Ultimate > Talent",
    energy: "134–145 SPD; DoT damage does not crit, so do not build crit on it.",
    alts: ["Good Night and Sleep Well — 4★ with a stacking damage bonus", "Fermata — free, boosts DoT damage", "In the Name of the World — effect hit rate"],
    tips: ["This is an archetype sheet: confirm the exact best set and Light Cone for the kit in-game.", "Stack the DoTs first, then detonate — order matters more than raw attack.", "Effect Hit Rate only needs to clear the application threshold."]
  },
  "Preservation": {
    role: "Preservation · Tank",
    sets: [
      { name: "Knight of Purity Palace (4pc)", note: "DEF and a stronger shield — the default tank set." },
      { name: "2pc Knight + 2pc Guard of Wuthering Snow", note: "DEF and damage reduction stopgap." }
    ],
    main: ["Body: DEF% or HP%", "Feet: SPD", "Sphere: DEF% or HP%", "Rope: Energy Regeneration Rate"],
    sub: "DEF% / HP% > SPD > Effect RES",
    talents: "Skill ≈ Ultimate > Talent",
    energy: "Enough Speed to refresh the shield before it breaks; Energy for the ultimate uptime.",
    alts: ["Moment of Victory — DEF and taunt value", "Landau's Choice — 4★ damage reduction", "Day One of My New Life — DEF and team damage reduction"],
    tips: ["This is an archetype sheet: confirm the exact best set and Light Cone for the kit in-game.", "A shielder's job is uptime, not damage — build the defensive stat the shield scales on.", "Speed lets you re-shield before the team takes the big hit."]
  },
  "Abundance": {
    role: "Abundance · Healer",
    sets: [
      { name: "Passerby of Wandering Cloud (4pc)", note: "Healing bonus and a Skill Point at the start of battle." },
      { name: "2pc Passerby + 2pc Messenger", note: "Healing and Speed while you farm." }
    ],
    main: ["Body: Outgoing Healing or HP% (whichever the heal scales on)", "Feet: SPD", "Sphere: HP%", "Rope: Energy Regeneration Rate"],
    sub: "SPD > HP% > Effect RES",
    talents: "Skill ≈ Ultimate > Talent",
    energy: "Healers want Speed and Energy, so the heal is ready when the team needs it.",
    alts: ["Post-Op Conversation — energy and healing", "Perfect Timing — effect resistance and healing", "Shared Feeling — free, heals the team after the skill"],
    tips: ["This is an archetype sheet: confirm the exact best set and Light Cone for the kit in-game.", "Healing scales on the stat named in the kit — do not guess HP if it scales on attack.", "Speed is a healing stat: more turns means more heals."]
  },
  "Remembrance": {
    role: "Remembrance · DPS",
    sets: [
      { name: "Poet of Mourning Collapse (4pc)", note: "The crit set most Remembrance carries use." },
      { name: "2pc Musketeer + 2pc Messenger", note: "Attack and Speed stopgap." }
    ],
    main: ["Body: CRIT Rate or CRIT DMG", "Feet: ATK% or SPD", "Sphere: damage bonus for the character's element", "Rope: ATK%"],
    sub: "CRIT Rate ≈ CRIT DMG > ATK% > SPD",
    talents: "Skill ≈ Ultimate > Talent",
    energy: "Remembrance units also scale with their Memosprite, so keep its own stats in mind.",
    alts: ["A Remembrance Light Cone with a Memosprite bonus", "Any 4★ Remembrance cone with crit or attack", "The free cone from the shop, if you have no gacha cone"],
    tips: ["This is an archetype sheet: confirm the exact best set and Light Cone for the kit in-game.", "The Memosprite acts on its own — plan the turn order around it.", "Crit is the default; Break Remembrance wants a full Break team."]
  },
  "Elation": {
    role: "Elation · Support / DPS",
    sets: [
      { name: "Messenger Traversing Hackerspace (4pc)", note: "Speed for the team — the safe support default." },
      { name: "2pc Messenger + 2pc attack set", note: "Speed and attack mix while you farm." }
    ],
    main: ["Body: CRIT Rate or CRIT DMG if the kit deals damage, otherwise HP%", "Feet: SPD", "Sphere: element damage or HP%", "Rope: Energy Regeneration Rate"],
    sub: "SPD > CRIT > ATK% > HP%",
    talents: "Skill ≈ Ultimate > Talent",
    energy: "Elation kits are new — check the kit's own scaling before you commit to a body stat.",
    alts: ["Any Harmony-style cone with a team buff", "A 4★ cone with Energy Regeneration", "The free cone from Herta's store"],
    tips: ["This is an archetype sheet: confirm the exact best set and Light Cone for the kit in-game.", "Elation was added in 4.7, so community builds are still settling.", "Speed first, then the stat the kit's buff scales on."]
  }
};

const DOT_NAMES = new Set(["Kafka", "Black Swan", "Sampo", "Luka", "Guinaifen", "Jiaoqiu"]);

async function categoryMembers(cat) {
  const j = await api({ action: "query", list: "categorymembers", cmtitle: "Category:" + cat, cmlimit: "500" });
  return (j.query?.categorymembers || []).map((m) => m.title).filter((t) => !t.startsWith("Category:"));
}

/* Release date per version, so each character gets its version number. */
async function versionDates() {
  const j = await api({ action: "query", list: "allpages", apprefix: "Version/", aplimit: "500" });
  const pages = (j.query?.allpages || []).map((p) => p.title);
  const out = [];
  for (let i = 0; i < pages.length; i += 5) {
    await Promise.all(pages.slice(i, i + 5).map(async (page) => {
      const r = await api({ action: "parse", page, prop: "wikitext", formatversion: "2" });
      const t = r.parse?.wikitext || "";
      const v = /\|\s*version\s*=\s*([\d.]+)/.exec(t);
      const d = /\|\s*release_date\s*=\s*([\d-]+)/.exec(t);
      if (v && d) out.push({ version: v[1], date: d[1] });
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
  const body = text.slice(text.indexOf("\n}}") + 3);
  const lines = body.split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("{{") && !l.startsWith("|") && !l.startsWith("=") && !l.startsWith("[[File:") && !l.startsWith("[[Category:"))
    .map(clean)
    .filter((l) => l.length >= 50);
  // Skip the stock "X is a playable character" line when the page has real lore after it.
  const generic = /is a playable (character|unit)|is a character in Honkai: Star Rail/i;
  const pick = lines.find((l) => !generic.test(l) && l.length >= 80) || lines[0];
  if (!pick) return fallback;
  const cut = pick.slice(0, 240);
  const end = cut.search(/\.\s/);
  const out = (end > 60 ? cut.slice(0, end + 1) : cut).trim();
  return out.length > 200 ? out.slice(0, 197).trimEnd() + "…" : out;
}

globalThis.window = globalThis;
await import("../data/hsr.js");
const G = globalThis.GAME_HSR;
const existing = new Set(G.characters.map((c) => c.name));

const currentVersion = "4.7";
const [playable, upcoming, versions] = await Promise.all([
  categoryMembers("Playable Characters"),
  categoryMembers("Upcoming Characters"),
  versionDates()
]);

const names = [...playable, ...upcoming];
const seen = new Set();
const built = [];
const skipped = [];

for (let i = 0; i < names.length; i += 4) {
  await Promise.all(names.slice(i, i + 4).map(async (name) => {
    if (existing.has(name)) { skipped.push(name + " (kept the hand-written sheet)"); return; }
    if (seen.has(name)) return;
    seen.add(name);

    const r = await api({ action: "parse", page: name, prop: "wikitext", formatversion: "2" });
    const text = r.parse?.wikitext || "";
    const box = text.slice(text.indexOf("{{Character Infobox"), text.indexOf("\n}}", text.indexOf("{{Character Infobox")) + 3) || text;
    const param = (k) => {
      const m = new RegExp("\\|\\s*" + k + "[ \\t]*=[ \\t]*([^\\n]*)").exec(box);
      return m ? clean(m[1]) : "";
    };
    const element = param("combatType");
    const path = param("path");
    const rarity = Number(param("rarity")) || 5;
    if (!element || !path) { console.log("skip (no element/path):", name); return; }

    const tpl = PATH_BUILD[path];
    if (!tpl) { console.log("skip (unknown path " + path + "):", name); return; }
    // "Ellen" on the wiki is the same character as the hand-written "Ellen Joe":
    // same element and Path, and one name is a word-prefix of the other.
    const lower = name.toLowerCase();
    const twin = G.characters.find((c) => {
      const other = c.name.toLowerCase();
      const related = other === lower || other.startsWith(lower + " ") || lower.startsWith(other + " ");
      return related && c.element === element && c.gearType === path;
    });
    if (twin) { skipped.push(name + " (same character as " + twin.name + ")"); return; }

    const released = param("release_date");
    let version = versionFor(released, versions);
    if (upcoming.includes(name)) version = "4.8";
    if (!version) version = currentVersion;

    const role = DOT_NAMES.has(name) ? "Nihility · DoT" : tpl.role;
    const sig = param("lightcone");
    const faction = param("faction");

    const fallback = `A ${element} ${path} character${faction ? " from " + faction : ""} in Honkai: Star Rail.`;
    const blurb = blurbFrom(text, fallback);

    built.push({
      id: slug(name),
      name,
      wiki: name,
      rarity,
      element,
      role,
      gearType: path,
      status: compareVersion(version, currentVersion) > 0 ? "upcoming" : version === currentVersion ? "new" : "available",
      version,
      blurb,
      build: {
        best: name === "Trailblazer" ? "On the Fall of an Aeon" : sig || "The character's signature Light Cone",
        bestNote: name === "Trailblazer"
          ? "Free 5★ cone from Herta's store. The sheet covers the Destruction Trailblazer; the other forms swap the Path and the element."
          : sig
            ? "Their signature Light Cone. Any cone with the same role and stat fits while you save for it."
            : "No signature cone is listed on the wiki page yet; use a cone that matches the role and stat.",
        alts: tpl.alts,
        sets: tpl.sets,
        main: tpl.main,
        sub: tpl.sub,
        talents: tpl.talents,
        energy: tpl.energy
      },
      materials: [
        { k: "Ascension", v: `Stagnant Shadow: ${ELEMENT_NOTE[element] || element} ascension material` },
        { k: "Trace materials", v: "Trace material from Calyx (Crimson) + enemy drops" },
        { k: "Weekly (Echo of War)", v: "Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: name + " shell", members: [name, "Harmony support", "flex support", "sustain"], note: "The role slots a " + path + " unit wants: buffs, one flex pick for the content, and a healer or shielder. Swap the flex slot per fight." }
      ],
      tips: tpl.tips,
      matNote: "Archetype sheet: the signature cone, relic set and team slots are the common picks for this Path. Check the kit's own scaling and the current patch notes before you spend Trailblaze Power."
    });
  }));
}

built.sort((a, b) => compareVersion(a.version, b.version) || a.name.localeCompare(b.name));

const file =
  `/* generated by tools/fetch-hsr-roster.js — ${built.length} extra playable characters from 1.0 to 4.8.\n` +
  `   Names, types, Paths, rarity, signature cones and versions come from the Star Rail wiki.\n` +
  `   The hand-written sheets in data/hsr.js are kept; this file only appends the rest. Fan use only — assets © HoYoverse. */\n` +
  `(function () {\n  var G = window.GAME_HSR;\n  if (!G) return;\n  G.characters = G.characters.concat(${JSON.stringify(built, null, 2)});\n})();\n`;
await Bun.write("data/hsr-roster.js", file);

console.log(`wrote data/hsr-roster.js — ${built.length} characters, roster now ${G.characters.length + built.length}`);
console.log("kept:", skipped.length);
const byVersion = {};
built.forEach((c) => { byVersion[c.version] = (byVersion[c.version] || 0) + 1; });
console.log(Object.keys(byVersion).sort(compareVersion).map((v) => `${v}:${byVersion[v]}`).join(" "));
