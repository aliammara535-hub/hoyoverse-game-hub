/* Builds data/genshin-artifacts.js: every Genshin artifact set with its 2-piece and
   4-piece bonuses, its five pieces, where it drops and the characters it suits.
   Text and art come from the Genshin Impact wiki. Fan use only — assets © HoYoverse. */

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const API = "https://genshin-impact.fandom.com/api.php";
const WIKI = "https://genshin-impact.fandom.com";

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
    .replace(/\{\{Color\|([^{}|]*)\}\}/g, "$1")
    .replace(/\{\{Color\|[^{}|]*\|([^{}]*)\}\}/g, "$1")
    .replace(/\{\{([^{}]*)\}\}/g, "")
    .replace(/\[\[([^\]|]*)\|([^\]]*)\]\]/g, "$2")
    .replace(/\[\[([^\]]*)\]\]/g, "$1")
    .replace(/'''?/g, "")
    .replace(/&shy;/g, "")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function slug(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/* Set purpose, used for the filter chips on the page. */
const GROUP_OF = {}; 
function group(list, id) { list.forEach((n) => { GROUP_OF[n] = id; }); }
group([
  "Gladiator's Finale", "Shimenawa's Reminiscence", "Marechaussee Hunter", "Golden Troupe",
  "Obsidian Codex", "Husk of Opulent Dreams", "Vermillion Hereafter", "Echoes of an Offering",
  "Nymph's Dream", "Heart of Depth", "Pale Flame", "Bloodstained Chivalry", "Retracing Bolide",
  "Desert Pavilion Chronicle", "Nighttime Whispers in the Echoing Woods", "Fragment of Harmonic Whimsy",
  "Long Night's Oath", "Unfinished Reverie", "Finale of the Deep Galleries", "Scarlet Proof",
  "A Day Carved From Rising Winds", "Epochal Advent", "Empyrean Sojourn", "Celestial Gift",
  "Night of the Sky's Unveiling"
], "damage");
group([
  "Blizzard Strayer", "Crimson Witch of Flames", "Thundering Fury", "Thundersoother", "Lavawalker",
  "Gilded Dreams", "Flower of Paradise Lost", "Wanderer's Troupe", "Silken Moon's Serenade",
  "Aubade of Morningstar and Moon", "Disenchantment in Deep Shadow", "Heart of the Furnace"
], "element");
group([
  "Noblesse Oblige", "Tenacity of the Millelith", "Viridescent Venerer", "Deepwood Memories",
  "Scroll of the Hero of Cinder City", "Instructor", "The Exile", "Scholar", "Archaic Petra"
], "support");
group([
  "Ocean-Hued Clam", "Song of Days Past", "Maiden Beloved", "Vourukasha's Glow",
  "Traveling Doctor", "Tiny Miracle", "Defender's Will"
], "sustain");
group([
  "Adventurer", "Lucky Dog", "Berserker", "Brave Heart", "Resolution of Sojourner", "Gambler",
  "Martial Artist", "Initiate", "Prayers for Destiny", "Prayers for Illumination",
  "Prayers for Wisdom", "Prayers to Springtime"
], "starter");

const GROUPS = [
  ["damage", "Damage sets", "Sets that raise the damage the wearer deals: attack, crit, skill or normal attacks."],
  ["element", "Element and reaction sets", "Sets built around one element or around reactions such as Swirl, Bloom and Burning."],
  ["support", "Team and support sets", "Sets that help the whole party: attack buffs, resistance shred and shields."],
  ["sustain", "Healing and survival sets", "Sets for healers, shielders and HP-scaling characters."],
  ["starter", "Starter sets", "Three-star and early four-star sets. Use them early, then replace them."]
];

/* Community-standard best picks, shown before the ones the build sheets name. */
const BEST = {
  "Gladiator's Finale": ["Kamisato Ayato", "Yoimiya", "Wanderer", "Razor"],
  "Viridescent Venerer": ["Kaedehara Kazuha", "Venti", "Sucrose", "Jean"],
  "Emblem of Severed Fate": ["Raiden Shogun", "Xiangling", "Xingqiu", "Yelan", "Beidou"],
  "Noblesse Oblige": ["Bennett", "Mona", "Shenhe", "Kujou Sara"],
  "Tenacity of the Millelith": ["Zhongli", "Sangonomiya Kokomi", "Layla", "Thoma"],
  "Blizzard Strayer": ["Kamisato Ayaka", "Ganyu", "Wriothesley", "Skirk"],
  "Crimson Witch of Flames": ["Hu Tao", "Xiangling", "Diluc", "Yanfei"],
  "Deepwood Memories": ["Nahida", "Alhaitham", "Emilie", "Collei"],
  "Gilded Dreams": ["Nahida", "Cyno", "Alhaitham", "Raiden Shogun"],
  "Golden Troupe": ["Furina", "Fischl", "Yae Miko", "Chiori", "Albedo"],
  "Marechaussee Hunter": ["Neuvillette", "Wriothesley", "Lyney", "Xiao", "Gaming"],
  "Husk of Opulent Dreams": ["Arataki Itto", "Albedo", "Chiori", "Noelle"],
  "Ocean-Hued Clam": ["Sangonomiya Kokomi", "Barbara", "Qiqi", "Sigewinne"],
  "Song of Days Past": ["Xianyun", "Sigewinne", "Chevreuse", "Yumemizuki Mizuki"],
  "Obsidian Codex": ["Mavuika", "Kinich", "Chasca", "Mualani", "Varesa"],
  "Scroll of the Hero of Cinder City": ["Xilonen", "Citlali", "Ororon", "Kachina"],
  "Shimenawa's Reminiscence": ["Hu Tao", "Yoimiya", "Wanderer", "Ningguang"],
  "Heart of Depth": ["Tartaglia", "Kamisato Ayato", "Neuvillette", "Mualani"],
  "Pale Flame": ["Eula", "Razor", "Freminet", "Xinyan"],
  "Unfinished Reverie": ["Emilie", "Kinich"],
  "Flower of Paradise Lost": ["Kuki Shinobu", "Kaveh"],
  "Vourukasha's Glow": ["Nilou", "Dehya"],
  "Nymph's Dream": ["Tartaglia", "Kamisato Ayato"],
  "Desert Pavilion Chronicle": ["Wanderer", "Shikanoin Heizou", "Chasca"],
  "Nighttime Whispers in the Echoing Woods": ["Navia"],
  "Fragment of Harmonic Whimsy": ["Arlecchino", "Clorinde"],
  "Vermillion Hereafter": ["Xiao"],
  "Echoes of an Offering": ["Yoimiya"],
  "Lavawalker": ["Klee", "Yanfei"],
  "Thundering Fury": ["Keqing", "Cyno", "Clorinde", "Fischl", "Yae Miko"],
  "Thundersoother": ["Keqing", "Fischl"],
  "Instructor": ["Bennett", "Sucrose", "Kaveh"],
  "Wanderer's Troupe": ["Ganyu", "Tighnari", "Sethos", "Yanfei"],
  "Archaic Petra": ["Ningguang", "Zhongli", "Chiori"],
  "Maiden Beloved": ["Barbara", "Qiqi", "Charlotte"],
  "Disenchantment in Deep Shadow": ["Sandrone", "Mitya", "Anastasya", "Danica"],
  "Silken Moon's Serenade": ["Ineffa", "Lauma", "Aino", "Jahoda", "Columbina"],
  "Aubade of Morningstar and Moon": ["Ineffa", "Columbina", "Linnea"],
  "Heart of the Furnace": ["Odette", "Alyosha", "Valeriy"]
};

/* One plain-language line per set: what it is for, in the words a reader uses. */
const NOTES = {
  "Gladiator's Finale": "The default attack set. It makes any sword, claymore or polearm normal attack hit harder, so on-field attackers can wear it while you farm a better set.",
  "Shimenawa's Reminiscence": "Trades energy for raw damage. Best on characters who use their skill, then attack, and who can live without their burst every rotation.",
  "Marechaussee Hunter": "The crit set for characters whose HP goes up and down, such as Neuvillette and Furina teams. It gives crit rate without crit substats.",
  "Golden Troupe": "The off-field skill set. The wearer stays in the back and their skill does the damage, so it fits Fischl, Yae Miko and Furina.",
  "Obsidian Codex": "The Natlan damage set for characters who burn Nightsoul points. It gives crit damage while the Nightsoul burst is active.",
  "Husk of Opulent Dreams": "The DEF scaling set. Geo characters who build DEF gain stacks from staying off-field or using their skill.",
  "Vermillion Hereafter": "The ATK set for burst damage dealers who lose HP, such as Xiao. Stacks build up after the burst.",
  "Echoes of an Offering": "Normal attack set with a chance to add a big hit. It leans on luck, so it wants fast attackers like Yoimiya.",
  "Nymph's Dream": "Hydro damage set that also gives ATK. Made for Hydro attackers who keep hitting with normal and charged attacks.",
  "Heart of Depth": "Hydro damage plus normal and charged attack damage. The classic set for Tartaglia and Ayato.",
  "Pale Flame": "Physical damage set. Stacks build when the skill hits, so it fits physical attackers such as Eula.",
  "Bloodstained Chivalry": "The other physical set. Its 4-piece bonus helps after a kill, so it is a boss-fight set at best.",
  "Retracing Bolide": "Shielded normal attack set. It only works while the wearer has a shield, so it needs a shielder in the team.",
  "Desert Pavilion Chronicle": "Anemo damage set for charged attack users. It suits Wanderer and other Anemo on-fielders.",
  "Nighttime Whispers in the Echoing Woods": "Geo damage set that rewards crystal shards. It is the Navia set: pick up shards, then hit with the skill.",
  "Fragment of Harmonic Whimsy": "The Bond of Life set for Arlecchino and Clorinde. Damage rises while a Bond of Life is active.",
  "Long Night's Oath": "A Natlan set built for characters who spend Nightsoul points on their burst and skill.",
  "Unfinished Reverie": "Burning set. The wearer gains damage while enemies burn, so it needs a Pyro or Dendro teammate.",
  "Finale of the Deep Galleries": "A newer damage set. Its 4-piece bonus rewards the wearer for staying on the field and hitting with the skill.",
  "Scarlet Proof": "A Snezhnaya damage set for the Stellar reaction kits of 7.x.",
  "A Day Carved From Rising Winds": "A newer Anemo set. It rewards Swirl damage and fits the 6.x Anemo supports.",
  "Epochal Advent": "A Snezhnaya set for the 7.x damage dealers. Its bonus builds up while the wearer attacks.",
  "Empyrean Sojourn": "A newer set for elemental damage dealers who want a flat damage bonus instead of crit.",
  "Celestial Gift": "A newer set whose bonus triggers from reactions, so it wants an elemental teammate.",
  "Night of the Sky's Unveiling": "A Nod-Krai set for Lunar reaction damage. It fits the Lunar carries such as Flins and Nefer.",
  "Blizzard Strayer": "The Freeze set. Against frozen enemies it gives up to 40% crit rate, so Freeze teams can build crit damage instead.",
  "Crimson Witch of Flames": "Pyro damage and reaction damage. It is the standard set for Vaporize and Melt Pyro carries.",
  "Thundering Fury": "Electro damage plus faster skill cooldowns on reactions. The set for Aggravate and Hyperbloom drivers.",
  "Thundersoother": "Extra damage against enemies affected by Electro. Strong in a team that keeps Electro on the target.",
  "Lavawalker": "Extra damage against enemies affected by Pyro. It fits mono Pyro teams, not reaction teams.",
  "Gilded Dreams": "Elemental Mastery set that also gives attack. The reaction set for Hyperbloom, Bloom and Aggravate.",
  "Flower of Paradise Lost": "Bloom set. It raises Bloom, Hyperbloom and Burgeon damage, so it fits Nilou teams and EM triggers.",
  "Wanderer's Troupe": "Elemental Mastery and charged attack damage. It suits bow users who trigger reactions with charged shots.",
  "Silken Moon's Serenade": "A Nod-Krai set for Lunar reaction teams. It gives Elemental Mastery and reaction damage.",
  "Aubade of Morningstar and Moon": "A Nod-Krai set for Lunar damage dealers. Its bonus builds up while the team triggers reactions.",
  "Disenchantment in Deep Shadow": "A Nod-Krai set for the 6.x damage dealers. It rewards hitting the same target repeatedly.",
  "Heart of the Furnace": "A Snezhnaya Pyro set. It gives Pyro damage and rewards the Stellar reactions.",
  "Noblesse Oblige": "The team burst set. The 4-piece bonus gives the whole party 20% attack after the wearer's burst, so supports wear it.",
  "Tenacity of the Millelith": "HP and team attack. The skill hits give the party attack and a shield bonus, so Zhongli and Kokomi wear it.",
  "Viridescent Venerer": "The Anemo support set. Swirl cuts elemental resistance by 40%, and no other set does that.",
  "Deepwood Memories": "The Dendro support set. Its 4-piece bonus cuts Dendro resistance, which every Bloom and Spread team wants.",
  "Scroll of the Hero of Cinder City": "The Natlan support set. Nightsoul bursts give the party elemental damage, so Natlan supports wear it.",
  "Instructor": "The cheap reaction support set. It gives the party Elemental Mastery after a reaction, so it works before you farm Gilded Dreams.",
  "The Exile": "Energy support set. It gives the party energy after the wearer's burst, useful early or on a budget.",
  "Scholar": "Energy set for the wearer. It helps a burst-hungry support keep the burst up.",
  "Archaic Petra": "Geo support set. It gives the party a damage bonus for the element it picks up, so it needs a shielder who picks up shards.",
  "Ocean-Hued Clam": "The healing set that turns healing into damage. It adds a bubble of damage, so overhealing is not wasted.",
  "Song of Days Past": "The healing buff set. Healing charges a damage bonus for the party's next hits.",
  "Maiden Beloved": "Pure healing set. It raises healing received and healing done, so it is a safe pick for a healer.",
  "Vourukasha's Glow": "HP and healing set. It fits Nilou and Dehya, whose damage and healing scale on HP.",
  "Traveling Doctor": "Starter healing set. It heals more with the burst and costs nothing to find.",
  "Tiny Miracle": "Starter resistance set. It raises all elemental resistance, which helps early on.",
  "Defender's Will": "Starter DEF set. Its 4-piece bonus gives the team resistance after the wearer is hit.",
  "Adventurer": "Starter set. It gives HP and heals on opening a chest, so it is only for the first hours.",
  "Lucky Dog": "Starter set. It gives DEF and extra Mora from chests.",
  "Berserker": "Starter crit set. It gives crit rate below 70% HP, which is fine before you have a real set.",
  "Brave Heart": "Starter attack set. It gives attack and extra damage to enemies above 50% HP.",
  "Resolution of Sojourner": "Starter attack set for charged attacks, so it fits an early bow or catalyst user.",
  "Gambler": "Starter skill set. The 4-piece bonus can reset the skill cooldown.",
  "Martial Artist": "Starter normal and charged attack set. It is a simple early damage pick.",
  "Initiate": "One-star starter set. It gives a small attack bonus.",
  "Prayers for Destiny": "One-piece starter set. It gives Hydro resistance and does not stack with other pieces.",
  "Prayers for Illumination": "One-piece starter set. It gives Pyro resistance and does not stack with other pieces.",
  "Prayers for Wisdom": "One-piece starter set. It gives Electro resistance and does not stack with other pieces.",
  "Prayers to Springtime": "One-piece starter set. It gives Cryo resistance and does not stack with other pieces."
};

const sel = await api({ action: "query", list: "categorymembers", cmtitle: "Category:Artifact Sets", cmlimit: "500" });
const pages = (sel.query?.categorymembers || []).map((m) => m.title).filter((t) => !t.startsWith("Category:"));

const items = [];
let fetchedIcons = 0;

for (const title of pages) {
  const res = await api({ action: "parse", page: title, prop: "wikitext", formatversion: "2" });
  const text = res.parse?.wikitext || "";
  const start = text.indexOf("{{Artifact Set Infobox");
  if (start === -1) { console.log("skip (no infobox):", title); continue; }
  const box = text.slice(start, text.indexOf("\n}}", start) + 3);
  const params = {};
  box.split(/\n\s*\|/).forEach((line) => {
    const i = line.indexOf("=");
    if (i === -1) return;
    params[line.slice(0, i).trim().replace(/^\{\{/, "")] = line.slice(i + 1).trim();
  });

  const two = clean(params["2pcBonus"]);
  const four = clean(params["4pcBonus"]);

  let rarity = 0;
  Object.keys(params).forEach((k) => {
    const m = /^source(\d)/.exec(k);
    if (m) rarity = Math.max(rarity, Number(m[1]));
  });
  if (!rarity) {
    const stars = [...text.matchAll(/(\d)-star/g)].map((m) => Number(m[1]));
    rarity = stars.length ? Math.max(...stars) : 0;
  }

  const sources = [];
  const tiers = [5, 4, 3].map((n) => Object.keys(params).filter((k) => new RegExp(`^source${n}\\.\\d+$`).test(k)).sort());
  const sourceKeys = tiers.find((list) => list.length) || [];
  sourceKeys.forEach((k) => {
    const v = clean(params[k]).replace(/ at World Level \d+\+$/i, "");
    if (v && sources.indexOf(v) === -1) sources.push(v);
  });

  let icon = "";
  const localWebp = `assets/img/items/genshin-file-item-${slug(title)}-png.webp`;
  if (await Bun.file(localWebp).exists()) icon = localWebp;
  else {
    const info = await api({ action: "query", titles: `File:Item ${title}.png`, prop: "imageinfo", iiprop: "url" });
    const url = Object.values(info.query?.pages || {})[0]?.imageinfo?.[0]?.url;
    if (url) {
      const r = await fetch(url, { headers: { "user-agent": UA, referer: WIKI + "/" } });
      if (r.ok && (r.headers.get("content-type") || "").startsWith("image/")) {
        const dest = `assets/img/items/genshin-file-item-${slug(title)}-png.png`;
        await Bun.write(dest, new Uint8Array(await r.arrayBuffer()));
        icon = dest;
        fetchedIcons++;
      }
    }
    if (!icon) console.log("no icon:", title);
  }

  const pieces = ["flower", "plume", "sands", "goblet", "circlet"].map((k) => clean(params[k])).filter(Boolean);

  items.push({
    name: title,
    rarity,
    group: GROUP_OF[title] || (rarity <= 3 ? "starter" : "damage"),
    icon,
    pieces,
    two,
    four,
    source: sources.join(" · "),
    note: NOTES[title] || "",
    best: [],
    _curated: BEST[title] || []
  });
}

/* Characters whose build sheet in this codex names each set. */
globalThis.window = globalThis;
for (const f of ["../data/genshin.js", "../data/genshin-roster.js", "../data/genshin-roster2.js", "../data/genshin-nodkrai.js"]) {
  await import(f);
}
const roster = globalThis.GAME_GENSHIN?.characters || [];
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const byNorm = new Map(items.map((it) => [norm(it.name), it]));

for (const c of roster) {
  for (const row of (c.build && c.build.sets) || []) {
    String(row.name || "")
      .replace(/\([^)]*\)/g, " ")
      .split(/\s*\+\s*|\s*\/\s*/)
      .forEach((part) => {
        const token = norm(part.replace(/\b[24]\s*pc\b/gi, " "));
        if (!token) return;
        const hit = byNorm.get(token) ||
          items.find((it) => norm(it.name).startsWith(token + " ") || token.startsWith(norm(it.name) + " "));
        if (hit && !hit.best.includes(c.name)) hit.best.push(c.name);
      });
  }
}

const pack = (it) => ({
  name: it.name,
  rarity: it.rarity,
  icon: it.icon,
  pieces: it.pieces,
  two: it.two,
  four: it.four,
  source: it.source,
  note: it.note,
  best: [...new Set([...it._curated, ...it.best])].slice(0, 8)
});

const groups = GROUPS.map(([id, name, blurb]) => ({
  id, name, blurb,
  items: items.filter((it) => it.group === id)
    .sort((a, b) => b.rarity - a.rarity || a.name.localeCompare(b.name))
    .map(pack)
})).filter((g) => g.items.length);

const total = groups.reduce((n, g) => n + g.items.length, 0);
const icon = (items.find((it) => it.name === "Gladiator's Finale") || items[0] || {}).icon || "";

const file =
  `/* generated by tools/fetch-artifact-catalog.js — ${total} Genshin artifact sets, text and art via the Genshin wiki.\n` +
  `   Best characters combine the community-standard picks with the build sheets in this codex. Fan use only — assets © HoYoverse. */\n` +
  `window.GAME_ARTIFACTS = {\n  genshin: ${JSON.stringify({ total, icon, groups }, null, 2)}\n};\n`;
await Bun.write("data/genshin-artifacts.js", file);
console.log(`wrote data/genshin-artifacts.js — ${total} sets, ${items.filter((i) => i.icon).length} icons (${fetchedIcons} new)`);
console.log(groups.map((g) => `${g.id}: ${g.items.length}`).join(", "));
