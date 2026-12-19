/* Genshin Impact data — checked against Version 7.3 "The World She Loves" */
window.GAME_GENSHIN = {
  id: "genshin",
  name: "Genshin Impact",
  short: "Genshin",
  accent: "#e3c07b",
  image: "assets/img/genshin-7-3.webp",
  genre: "Open-world action RPG",
  tagline: "Seven elements, one open world, and a reaction system that decides every build.",
  releaseYear: "2020",
  version: "Version 7.3 — The World She Loves",
  versionNote: "7.3 'The World She Loves' went live on 16 December 2026. It adds Anastasya (5★ Cryo bow, the Tsaritsa) and Danica (5★ Electro claymore), the Epochal Advent artifact set, the finale of the Snezhnaya Archon Quest and a new weekly boss. Phase I runs to 5 January 2027; phase II reruns Nicole and Varka. The stat targets here still hold from 7.2. 7.4 'Lantern Rite' is expected on 27 January 2027; beta leaks list Pingmo (5★ Hydro polearm) and Qingping (4★ Cryo catalyst).",
  lead: "Explore Teyvat, collect Visions, and build around elemental reactions — the game where your artifact substats matter as much as your character choice.",
  description: [
    "Genshin Impact is HoYoverse's open-world action RPG. You travel Teyvat as the Traveler with a party of four, swapping characters on the fly so their elements interact. Combat is real-time: normal attacks, a skill on a short cooldown, and a burst that costs Energy.",
    "The build system has three layers: the character's level and talents, a weapon, and five artifact slots. Because artifacts are random, the difference between a good and a great build is almost always substat quality and the right main stats — not the character.",
    "Seven elements define the reaction table: Pyro, Hydro, Electro, Cryo, Anemo, Geo and Dendro. Vaporize, Melt, Aggravate, Hyperbloom and Freeze are the reactions most teams are built around, and the same character can want completely different gear depending on which reaction carries the damage."
  ],
  systems: [
    { title: "Elemental reactions", text: "Vaporize and Melt multiply direct damage; Aggravate/Spread add flat damage to Dendro and Electro hits; Hyperbloom and Burgeon turn Dendro cores into homing or AoE damage. Your artifact main stats follow from which one you are scaling." },
    { title: "Energy Recharge", text: "Bursts need Energy, and off-field characters only gain it from their own particles. Most support builds run an Energy Recharge sands or weapon before anything else." },
    { title: "Artifact substats", text: "Five slots, four substats each, rolled randomly. A 4-piece set with good crit rolls beats a 2+2 with bad ones — set bonuses are the floor, substats are the ceiling." },
    { title: "Talent levels", text: "Talents scale a character's own multipliers. Level the talent that carries the damage first; crowning a support's normal attack is almost always wasted resin." },
    { title: "Constellations", text: "Duplicates unlock constellations. Most 5★ characters are complete at C0; a few (usually supports) gain their best quality-of-life at C1–C2." }
  ],
  facts: [
    { label: "Developer", value: "HoYoverse (miHoYo)" },
    { label: "Released", value: "September 28, 2020" },
    { label: "Platforms", value: "PC, PS4/PS5, iOS, Android, Xbox Series X|S" },
    { label: "Party size", value: "4 characters, 1 active" },
    { label: "Elements", value: "Pyro, Hydro, Electro, Cryo, Anemo, Geo, Dendro" },
    { label: "Endgame", value: "Spiral Abyss, Imaginarium Theater, Domains" }
  ],
  gearLabel: "Weapon",
  setLabel: "Artifact sets",
  energyLabel: "Energy Recharge target",
  universalTip: "Level your weapon and your key talent before farming artifacts. A maxed weapon on a level 8 talent is worth more than a perfect set on a level 1 one, and it costs no resin randomness. Farm artifacts last — and stop at 'good enough'.",
  characters: [
    {
      id: "venti", name: "Venti", rarity: 5, element: "Anemo", region: "Mondstadt", role: "Support / Sub-DPS", gearType: "Bow", status: "available", version: "Launch", released: "1.0",
      blurb: "The Anemo Archon. Groups enemies into one spot, shreds elemental resistance with Viridescent Venerer, and refunds Energy to the team.",
      build: {
        best: "Elegy for the End", bestNote: "The EM buff and Energy refund are exactly what a burst-support Venti wants.",
        alts: ["Favonius Warbow — best free option, batteries the whole team", "The Stringless — more personal damage", "Windblume Ode — early-game EM stick"],
        sets: [{ name: "Viridescent Venerer (4pc)", note: "The whole point: 40% resistance shred on Swirl. Non-negotiable on any Anemo support." }, { name: "Viridescent 2pc + Emblem 2pc", note: "Only while you are still farming a full set." }],
        main: ["Sands: Energy Recharge or Elemental Mastery", "Goblet: Elemental Mastery (or Anemo DMG for damage builds)", "Circlet: Elemental Mastery"],
        sub: "Energy Recharge to burst every rotation > Elemental Mastery > CRIT Rate",
        talents: "Elemental Burst > Elemental Skill > Normal Attack (usually left at 1)",
        energy: "160–200% Energy Recharge with Favonius, less with Elegy. Burst every 15s rotation."
      },
      materials: [
        { k: "Ascension gems", v: "Vayuda Turquoise series (Anemo)" },
        { k: "Local specialty", v: "Cecilia — Starsnatch Cliff, Mondstadt" },
        { k: "Common drop", v: "Slime Condensate / Secretions / Concentrate" },
        { k: "Ascension boss", v: "Anemo Hypostasis (Hurricane Seed)" },
        { k: "Talent books", v: "Ballad series — Forsaken Rift, Mondstadt" },
        { k: "Weekly boss", v: "Andrius, Wolf of the North (Tail of Boreas)" }
      ],
      teams: [
        { name: "Morgana Freeze", members: ["Venti", "Ganyu", "Mona", "Diona"], note: "Classic AoE freeze: Venti groups, Mona extends freeze, Ganyu deletes the clump." },
        { name: "Reaction soup", members: ["Venti", "Hu Tao", "Yelan", "Zhongli"], note: "Venti's grouping plus VV shred set up Vaporize sweeps." }
      ],
      tips: ["Burst first, then Swirl — the shred only applies after the reaction.", "Against bosses that cannot be lifted, Venti is a VV carrier and little else; consider Kazuha.", "C1 and C2 help his damage, but C0 is already the full toolkit."]
    },
    {
      id: "diluc", name: "Diluc", rarity: 5, element: "Pyro", region: "Mondstadt", role: "Main DPS", gearType: "Claymore", status: "available", version: "Launch", released: "1.0",
      blurb: "The Dawn Winery's uncrowned king. A claymore Pyro DPS whose infusion makes every normal attack count, still a fine first five-star.",
      build: {
        best: "Wolf's Gravestone", bestNote: "Huge ATK% plus a team-wide ATK buff when the target drops low.",
        alts: ["Redhorn Stonethresher — crit damage scaling", "Serpent Spine — best battle-pass value, stacks up while shielded", "Blackcliff Slasher — budget crit damage"],
        sets: [{ name: "Crimson Witch of Flames (4pc)", note: "Reaction damage plus stacking Pyro bonus. His best set." }, { name: "Gladiator's Finale (4pc)", note: "Simpler, purely normal-attack focused — fine if your CW pieces are bad." }],
        main: ["Sands: ATK%", "Goblet: Pyro DMG", "Circlet: CRIT Rate or CRIT DMG"],
        sub: "CRIT Rate ≈ CRIT DMG > ATK% > Elemental Mastery > Energy Recharge",
        talents: "Normal Attack > Elemental Burst > Elemental Skill",
        energy: "120–140% is comfortable; his skill generates most of his own particles."
      },
      materials: [
        { k: "Ascension gems", v: "Agnidus Agate series (Pyro)" },
        { k: "Local specialty", v: "Small Lamp Grass — Mondstadt" },
        { k: "Common drop", v: "Fatui Insignia series" },
        { k: "Ascension boss", v: "Pyro Regisvine (Everflame Seed)" },
        { k: "Talent books", v: "Resistance series — Forsaken Rift, Mondstadt" },
        { k: "Weekly boss", v: "Confront Stormterror (Dvalin's Sigh)" }
      ],
      teams: [
        { name: "Vaporize core", members: ["Diluc", "Xingqiu", "Bennett", "Kazuha"], note: "Xingqiu applies Hydro for every swing; Bennett adds ATK and healing." },
        { name: "Melt Diluc", members: ["Diluc", "Kaeya", "Rosaria", "Zhongli"], note: "Cryo application for 1.5× Melt on his infused hits." }
      ],
      tips: ["Weave a normal attack between each skill press to keep the claymore combo flowing.", "Bennett is his biggest single upgrade — the ATK circle doubles as healing.", "Skip Elemental Mastery sands unless you are running Melt with a dedicated Cryo applier."]
    },
    {
      id: "ganyu", name: "Ganyu", rarity: 5, element: "Cryo", region: "Liyue", role: "Main DPS", gearType: "Bow", status: "available", version: "1.2",
      blurb: "The Qixing's secretary. A charged-shot Cryo artillery piece who can also play off-field burst support with near-permanent Cryo uptime.",
      build: {
        best: "Amos' Bow", bestNote: "Damage rises with arrow travel time, which is exactly her charged-shot playstyle.",
        alts: ["Aqua Simulacra — crit damage and a big HP-scaling damage bonus", "Prototype Crescent — craftable and strong on weak points", "Hamayumi — free, rewards full Energy"],
        sets: [{ name: "Blizzard Strayer (4pc)", note: "For Freeze teams: 40% crit rate against frozen enemies." }, { name: "Wanderer's Troupe (4pc)", note: "For Melt teams: charged-shot damage plus EM." }],
        main: ["Sands: ATK% (EM for Melt)", "Goblet: Cryo DMG", "Circlet: CRIT DMG"],
        sub: "CRIT DMG > CRIT Rate (Blizzard needs less) > ATK% > EM on Melt",
        talents: "Normal Attack (charged) > Elemental Burst > Elemental Skill",
        energy: "110–130% — her burst matters more in Freeze than in Melt."
      },
      materials: [
        { k: "Ascension gems", v: "Shivada Jade series (Cryo)" },
        { k: "Local specialty", v: "Qingxin — Liyue highlands" },
        { k: "Common drop", v: "Whopperflower Nectar series" },
        { k: "Ascension boss", v: "Cryo Regisvine (Hoarfrost Core)" },
        { k: "Talent books", v: "Diligence series — Taishan Mansion, Liyue" },
        { k: "Weekly boss", v: "Childe / Tartaglia (Shadow of the Warrior)" }
      ],
      teams: [
        { name: "Morgana Freeze", members: ["Ganyu", "Venti", "Mona", "Diona"], note: "Grouped, frozen, and shot from safety. Still the cleanest AoE freeze." },
        { name: "Melt Ganyu", members: ["Ganyu", "Bennett", "Xiangling", "Zhongli"], note: "Pyro appliers turn her charged shots into 2× Melt hits." }
      ],
      tips: ["Aim for the ground next to enemies — the bloom still hits, and you do not need a headshot.", "Frostflake Arrow has two hits: the arrow and the delayed bloom. Both can crit separately.", "In Freeze she caps crit rate around 20–30% from artifacts; put the rest into crit damage."]
    },
    {
      id: "zhongli", name: "Zhongli", rarity: 5, element: "Geo", region: "Liyue", role: "Support / Shielder", gearType: "Polearm", status: "available", version: "1.1",
      blurb: "The Geo Archon. The strongest shield in the game plus a universal resistance shred — the comfort pick that fits literally every team.",
      build: {
        best: "Staff of Homa", bestNote: "HP scaling with crit stats; only worth it if you also want his burst to hit.",
        alts: ["Black Tassel — the honest answer: pure HP, costs nothing", "Favonius Lance — if the team needs particles", "Vortex Vanquisher — shield-strength fantasy"],
        sets: [{ name: "Tenacity of the Millelith (4pc)", note: "HP plus a 20% ATK buff for the team — his support set." }, { name: "Archaic Petra (4pc)", note: "Niche: 35% elemental damage for the team after picking up a crystal." }],
        main: ["Sands: HP%", "Goblet: HP% (Geo DMG only for burst builds)", "Circlet: HP%"],
        sub: "HP% > Energy Recharge > CRIT (only if you care about burst damage)",
        talents: "Elemental Skill > Elemental Burst > Normal Attack",
        energy: "130–150% if you want the burst meteor reliably; ignore it for pure shielding."
      },
      materials: [
        { k: "Ascension gems", v: "Prithiva Topaz series (Geo)" },
        { k: "Local specialty", v: "Cor Lapis — Liyue" },
        { k: "Common drop", v: "Slime Condensate series" },
        { k: "Ascension boss", v: "Geo Hypostasis (Basalt Pillar)" },
        { k: "Talent books", v: "Gold series — Taishan Mansion, Liyue" },
        { k: "Weekly boss", v: "Childe / Tartaglia (Tusk of Monoceros Caeli)" }
      ],
      teams: [
        { name: "Universal comfort", members: ["Any DPS", "Zhongli", "Bennett", "Kazuha"], note: "The 'I do not want to dodge' team. Shred, heal, group." },
        { name: "Hu Tao double Geo", members: ["Hu Tao", "Zhongli", "Albedo", "Yelan"], note: "Shield lets Hu Tao sit at low HP safely while Geo resonance adds damage." }
      ],
      tips: ["Hold the skill for the full shield; tapping gives a weaker one.", "His shield shreds all elemental resistance by 20% — that is why he fits any team.", "Full HP build is correct; do not chase crit unless you are crowning the meteor."]
    },
    {
      id: "hu-tao", name: "Hu Tao", rarity: 5, element: "Pyro", region: "Liyue", role: "Main DPS", gearType: "Polearm", status: "available", version: "1.3",
      blurb: "The Wangsheng Funeral Parlor's 77th director. Converts HP into attack and hits hardest while nearly dead — the original risk-reward DPS.",
      build: {
        best: "Staff of Homa", bestNote: "HP-to-ATK conversion plus a low-HP crit damage buff; made for her.",
        alts: ["Deathmatch — battle pass crit rate", "Dragon's Bane — EM for Vaporize", "White Tassel — a 3★ that genuinely works on her"],
        sets: [{ name: "Crimson Witch of Flames (4pc)", note: "Best for Vaporize, which is what she should be doing." }, { name: "Shimenawa's Reminiscence (4pc)", note: "Higher ceiling if you can spare the Energy; charged attacks only." }],
        main: ["Sands: HP% (EM for Vaporize with strong Hydro)", "Goblet: Pyro DMG", "Circlet: CRIT Rate or CRIT DMG"],
        sub: "CRIT Rate ≈ CRIT DMG > HP% > Elemental Mastery > ATK%",
        talents: "Normal Attack (charged) > Elemental Skill > Elemental Burst",
        energy: "100–130% — the burst is a heal and a nuke, not a rotation requirement."
      },
      materials: [
        { k: "Ascension gems", v: "Agnidus Agate series (Pyro)" },
        { k: "Local specialty", v: "Silk Flower — Liyue" },
        { k: "Common drop", v: "Whopperflower Nectar series" },
        { k: "Ascension boss", v: "Primo Geovishap (Juvenile Jade)" },
        { k: "Talent books", v: "Diligence series — Taishan Mansion, Liyue" },
        { k: "Weekly boss", v: "Azhdaha (Bloodjade Branch)" }
      ],
      teams: [
        { name: "Double Hydro Vaporize", members: ["Hu Tao", "Yelan", "Xingqiu", "Zhongli"], note: "The benchmark. Hydro resonance, two appliers, one shield." },
        { name: "Funeral premium", members: ["Hu Tao", "Furina", "Yelan", "Xianyun"], note: "Furina's HP drain and Xianyun's plunge support push her ceiling." }
      ],
      tips: ["Use the skill, then charged-attack cancel with a dash — do not sit on normal attacks.", "Stay under 50% HP for the Pyro bonus, but keep a shield; she dies fast otherwise.", "Her burst heals her, which breaks the low-HP window. Save it for the end of a rotation."]
    },
    {
      id: "raiden", name: "Raiden Shogun", rarity: 5, element: "Electro", region: "Inazuma", role: "Main DPS / Support", gearType: "Polearm", status: "available", version: "2.1",
      blurb: "The Electro Archon. A burst-DPS who also batteries the entire team — and the engine of Hyperbloom and Electro-Charged comps.",
      build: {
        best: "Engulfing Lightning", bestNote: "Energy Recharge converted into ATK and more ER — all three of her needs.",
        alts: ["The Catch — free, and within a few percent of her signature", "Favonius Lance — team battery", "Staff of Homa — raw damage on a damage Raiden"],
        sets: [{ name: "Emblem of Severed Fate (4pc)", note: "Burst damage scales with Energy Recharge. Made for her." }, { name: "Gilded Dreams (4pc)", note: "Hyperbloom trigger build, full EM." }],
        main: ["Sands: Energy Recharge (EM for Hyperbloom)", "Goblet: Electro DMG (EM for Hyperbloom)", "Circlet: CRIT Rate / DMG (EM for Hyperbloom)"],
        sub: "Energy Recharge to ~250% > CRIT > ATK%; full EM if she is the Hyperbloom trigger",
        talents: "Elemental Burst > Elemental Skill > Normal Attack",
        energy: "220–250% Energy Recharge to refund the team and still burst on cooldown."
      },
      materials: [
        { k: "Ascension gems", v: "Vajrada Amethyst series (Electro)" },
        { k: "Local specialty", v: "Amakumo Fruit — Seirai Island, Inazuma" },
        { k: "Common drop", v: "Handguard series — Nobushi" },
        { k: "Ascension boss", v: "Thunder Manifestation (Storm Beads)" },
        { k: "Talent books", v: "Transience series — Violet Court, Inazuma" },
        { k: "Weekly boss", v: "La Signora (Molten Moment)" }
      ],
      teams: [
        { name: "Raiden Hypercarry", members: ["Raiden Shogun", "Bennett", "Kazuha", "Sara"], note: "All buffs funnel into the burst window. Highest single-target ceiling." },
        { name: "Hyperbloom driver", members: ["Raiden Shogun", "Nahida", "Yelan", "Zhongli"], note: "Full EM Raiden triggers Hyperbloom off the cores." },
        { name: "National", members: ["Raiden Shogun", "Xiangling", "Xingqiu", "Bennett"], note: "The most famous four-star core in the game, with Raiden as the battery." }
      ],
      tips: ["Her skill's coordinated attacks trigger off any damage, which is what makes Hyperbloom work.", "Burst window damage scales with Energy Recharge — ER is a damage stat on her.", "C2 is one of the strongest constellation jumps in the game if you ever go deep on one character."]
    },
    {
      id: "kazuha", name: "Kaedehara Kazuha", rarity: 5, element: "Anemo", region: "Inazuma", role: "Support / Sub-DPS", gearType: "Sword", status: "available", version: "1.6",
      blurb: "The wandering samurai. Groups enemies, shreds resistance and converts Elemental Mastery into a team damage buff — the best support in the game.",
      build: {
        best: "Freedom-Sworn", bestNote: "EM plus a team-wide damage buff after reactions. Signature support sword.",
        alts: ["Favonius Sword — particles for the whole team", "Iron Sting — free EM sword, very close on damage", "Xiphos' Moonlight — EM and ER for the team"],
        sets: [{ name: "Viridescent Venerer (4pc)", note: "40% resistance shred is the reason he exists in every team." }, { name: "Viridescent 2pc + Wanderer's Troupe 2pc", note: "Budget EM stopgap." }],
        main: ["Sands: Elemental Mastery", "Goblet: Elemental Mastery", "Circlet: Elemental Mastery"],
        sub: "Elemental Mastery > Energy Recharge (150%+) > CRIT Rate only for Favonius",
        talents: "Elemental Skill = Elemental Burst > Normal Attack",
        energy: "150–180% Energy Recharge for a burst every rotation."
      },
      materials: [
        { k: "Ascension gems", v: "Vayuda Turquoise series (Anemo)" },
        { k: "Local specialty", v: "Sea Ganoderma — Inazuma coasts" },
        { k: "Common drop", v: "Treasure Hoarder Insignia series" },
        { k: "Ascension boss", v: "Maguu Kenki (Marionette Core)" },
        { k: "Talent books", v: "Transience series — Violet Court, Inazuma" },
        { k: "Weekly boss", v: "Azhdaha (Gilded Scale)" }
      ],
      teams: [
        { name: "Vaporize enabler", members: ["Diluc / Hu Tao", "Kazuha", "Xingqiu", "Bennett"], note: "Group, shred, then let the Pyro DPS vaporize everything." },
        { name: "Freeze", members: ["Ayaka", "Kazuha", "Kokomi", "Shenhe"], note: "Grouping plus shred makes Freeze AoE trivial." },
        { name: "Hyperbloom soup", members: ["Alhaitham", "Kazuha", "Nahida", "Kuki Shinobu"], note: "Anemo does not react with Dendro, but VV shred and grouping still carry." }
      ],
      tips: ["Hold the skill to vacuum enemies; tap for a quick swirl.", "Do not build crit unless he is C6 — EM is his damage stat and his buff stat.", "Swirl the element your DPS uses; VV only shreds what actually got swirled."]
    },
    {
      id: "ayaka", name: "Kamisato Ayaka", rarity: 5, element: "Cryo", region: "Inazuma", role: "Main DPS", gearType: "Sword", status: "available", version: "2.0",
      blurb: "The Shirasagi Himegimi. A Freeze-locked sword DPS with a huge burst and a dash that reapplies Cryo on demand.",
      build: {
        best: "Mistsplitter Reforged", bestNote: "Infusion-based damage bonus stacks that all apply to her Cryo attacks.",
        alts: ["Amenoma Kageuchi — craftable, refunds Energy", "Black Sword — crit rate and healing", "Primordial Jade Cutter — crit rate and HP"],
        sets: [{ name: "Blizzard Strayer (4pc)", note: "Freeze teams only — 40% free crit rate against frozen targets." }, { name: "Blizzard 2pc + Gladiator 2pc", note: "Non-freeze fallback." }],
        main: ["Sands: ATK%", "Goblet: Cryo DMG", "Circlet: CRIT DMG"],
        sub: "CRIT DMG > ATK% > CRIT Rate (Blizzard covers most of it) > Energy Recharge",
        talents: "Normal Attack ≈ Elemental Burst > Elemental Skill",
        energy: "130–150% if you need her burst every rotation."
      },
      materials: [
        { k: "Ascension gems", v: "Shivada Jade series (Cryo)" },
        { k: "Local specialty", v: "Sakura Bloom — Narukami Island, Inazuma" },
        { k: "Common drop", v: "Handguard series — Nobushi" },
        { k: "Ascension boss", v: "Perpetual Mechanical Array (Perpetual Heart)" },
        { k: "Talent books", v: "Elegance series — Violet Court, Inazuma" },
        { k: "Weekly boss", v: "Azhdaha (Bloodjade Branch)" }
      ],
      teams: [
        { name: "Premium Freeze", members: ["Ayaka", "Kazuha", "Kokomi", "Shenhe"], note: "The gold standard: grouping, permanent freeze, Cryo shred." },
        { name: "Budget Freeze", members: ["Ayaka", "Venti", "Mona", "Diona"], note: "Mona's burst plus Venti's grouping; Diona shields and batteries." }
      ],
      tips: ["Use the alternate sprint to apply Cryo and dodge at the same time.", "Her burst is 19 small hits — it wants an enemy that will not move, which is why Freeze matters.", "Against bosses that cannot freeze, treat Blizzard Strayer as a 20% crit-rate set and build more crit on artifacts."]
    },
    {
      id: "yelan", name: "Yelan", rarity: 5, element: "Hydro", region: "Liyue", role: "Sub-DPS", gearType: "Bow", status: "available", version: "2.7",
      blurb: "A Ministry of Civil Affairs intelligence officer. Off-field Hydro that scales with HP, plus a ramping damage buff for the active character.",
      build: {
        best: "Aqua Simulacra", bestNote: "HP and crit damage with a flat damage bonus for off-field work.",
        alts: ["Favonius Warbow — team battery, very common pick", "Elegy for the End — EM buff for reaction teams", "The Stringless — budget damage"],
        sets: [{ name: "Emblem of Severed Fate (4pc)", note: "Burst-focused set that rewards her Energy Recharge needs." }, { name: "Tenacity of the Millelith 2pc + Hydro DMG 2pc", note: "HP and damage without farming a full set." }],
        main: ["Sands: HP% (Energy Recharge if under 180%)", "Goblet: Hydro DMG", "Circlet: CRIT Rate / DMG"],
        sub: "CRIT > HP% > Energy Recharge (aim for 180%+ so her burst is always up)",
        talents: "Elemental Burst > Elemental Skill > Normal Attack",
        energy: "180–200% Energy Recharge. She is the Hydro applier and she must burst on cooldown."
      },
      materials: [
        { k: "Ascension gems", v: "Varunada Lazurite series (Hydro)" },
        { k: "Local specialty", v: "Starconch — Liyue beaches" },
        { k: "Common drop", v: "Fatui Insignia series" },
        { k: "Ascension boss", v: "Ruin Serpent (Runic Fang)" },
        { k: "Talent books", v: "Prosperity series — Taishan Mansion, Liyue" },
        { k: "Weekly boss", v: "Azhdaha (Gilded Scale)" }
      ],
      teams: [
        { name: "Double Hydro", members: ["Hu Tao", "Yelan", "Xingqiu", "Zhongli"], note: "Two Hydro appliers plus Hydro resonance for HP." },
        { name: "Hyperbloom", members: ["Nahida", "Yelan", "Raiden Shogun", "Zhongli"], note: "Her fast off-field Hydro feeds Dendro cores." }
      ],
      tips: ["Hold her skill to sprint through enemies — it marks them for coordinated attacks.", "Her burst's damage bonus ramps while the active character stays on field; swap less.", "Xingqiu and Yelan together is not redundant: it is double Hydro damage and double application."]
    },
    {
      id: "nahida", name: "Nahida", rarity: 5, element: "Dendro", region: "Sumeru", role: "Sub-DPS / Support", gearType: "Catalyst", status: "available", version: "3.2",
      blurb: "The Dendro Archon. Marks enemies so all Dendro reactions hit them, and shares Elemental Mastery with the team.",
      build: {
        best: "A Thousand Floating Dreams", bestNote: "EM, team EM sharing, and Dendro damage — every line of it applies.",
        alts: ["Sacrificial Fragments — EM and a second skill cast", "The Widsith — crit and a random buff", "Magic Guide — a 3★ with EM, genuinely fine"],
        sets: [{ name: "Deepwood Memories (4pc)", note: "Dendro resistance shred. Put this on someone in every Dendro team." }, { name: "Gilded Dreams (4pc)", note: "More personal EM when someone else holds Deepwood." }],
        main: ["Sands: Elemental Mastery", "Goblet: Elemental Mastery (Dendro DMG if EM is already huge)", "Circlet: Elemental Mastery or CRIT"],
        sub: "Elemental Mastery > CRIT > Energy Recharge (she needs almost none)",
        talents: "Elemental Skill > Elemental Burst > Normal Attack",
        energy: "60–100% — her burst is cheap and her skill does the work."
      },
      materials: [
        { k: "Ascension gems", v: "Nagadus Emerald series (Dendro)" },
        { k: "Local specialty", v: "Kalpalata Lotus — Sumeru cliffs" },
        { k: "Common drop", v: "Fungal Nucleus series" },
        { k: "Ascension boss", v: "Dendro Hypostasis (Quelled Creeper)" },
        { k: "Talent books", v: "Ingenuity series — Steeple of Ignorance, Sumeru" },
        { k: "Weekly boss", v: "Shouki no Kami (Puppet Strings)" }
      ],
      teams: [
        { name: "Hyperbloom", members: ["Nahida", "Yelan", "Raiden Shogun", "Zhongli"], note: "The most popular Dendro team: cores everywhere, EM Raiden triggers them." },
        { name: "Spread / Aggravate", members: ["Alhaitham", "Nahida", "Yae Miko", "Kuki Shinobu"], note: "Dendro resonance and EM sharing for both reaction types." },
        { name: "Nilou Bloom", members: ["Nilou", "Nahida", "Kokomi", "Collei"], note: "Bountiful Cores: HP-stacking Nilou with Nahida's Dendro application." }
      ],
      tips: ["Her skill marks up to 8 enemies; hold it to aim at a cluster.", "The burst's EM share depends on the element in the party — read the tooltip and match your team.", "She is a terrible Deepwood holder only if you need her on Gilded; someone must hold Deepwood."]
    },
    {
      id: "alhaitham", name: "Alhaitham", rarity: 5, element: "Dendro", region: "Sumeru", role: "Main DPS", gearType: "Sword", status: "available", version: "3.4",
      blurb: "The Akademiya's Acting Grand Sage. A Dendro on-fielder who creates Chisel-Light Mirrors and turns them into Spread damage.",
      build: {
        best: "Light of Foliar Incision", bestNote: "Crit damage and EM-to-attack conversion; his signature by a distance.",
        alts: ["Iron Sting — craftable EM sword", "Xiphos' Moonlight — EM and Energy Recharge", "Toukabou Shigure — event EM sword"],
        sets: [{ name: "Gilded Dreams (4pc)", note: "EM and ATK after reactions; his default set." }, { name: "Deepwood Memories (4pc)", note: "If nobody else in the team carries it." }],
        main: ["Sands: Elemental Mastery (ATK% if EM is very high)", "Goblet: Dendro DMG", "Circlet: CRIT Rate / DMG"],
        sub: "CRIT > Elemental Mastery > ATK% > Energy Recharge",
        talents: "Normal Attack ≈ Elemental Skill > Elemental Burst",
        energy: "110–130% — his burst is a mirror refresh, not a damage tool."
      },
      materials: [
        { k: "Ascension gems", v: "Nagadus Emerald series (Dendro)" },
        { k: "Local specialty", v: "Sand Grease Pupa — Sumeru desert" },
        { k: "Common drop", v: "Red Satin series — Eremites" },
        { k: "Ascension boss", v: "Setekh Wenut (Pseudo-Stamens)" },
        { k: "Talent books", v: "Ingenuity series — Steeple of Ignorance, Sumeru" },
        { k: "Weekly boss", v: "Shouki no Kami (Mirror of Mushin)" }
      ],
      teams: [
        { name: "Spread hypercarry", members: ["Alhaitham", "Nahida", "Yae Miko", "Zhongli"], note: "Nahida's mark plus Electro appliers for constant Spread." },
        { name: "Quickbloom", members: ["Alhaitham", "Nahida", "Yelan", "Kuki Shinobu"], note: "Hydro keeps some cores alive while his Dendro hits Spread." }
      ],
      tips: ["Keep 3 mirrors up: skill, then two normal attacks or a plunge, then repeat.", "He wants to be on field — do not build him as a quick-swap unit.", "EM and crit both matter; an EM sands with crit subs is usually the best compromise."]
    },
    {
      id: "furina", name: "Furina", rarity: 5, element: "Hydro", region: "Fontaine", role: "Support / Sub-DPS", gearType: "Sword", status: "available", version: "4.2",
      blurb: "The Hydro Archon. Drains the team's HP to build Fanfare, then converts it into a massive all-damage bonus — the best buffer in the game.",
      build: {
        best: "Splendor of Tranquil Waters", bestNote: "HP and crit with a skill-damage bonus that scales with HP changes.",
        alts: ["Fleuve Cendre Ferryman — free, generates Energy on skill", "Favonius Sword — team battery", "Key of Khaj-Nisut — HP stacking support option"],
        sets: [{ name: "Golden Troupe (4pc)", note: "Skill damage; her summons do the off-field work." }, { name: "Tenacity of the Millelith (4pc)", note: "Team ATK and HP — a support-first alternative." }],
        main: ["Sands: HP% (Energy Recharge if under 200%)", "Goblet: HP%", "Circlet: CRIT Rate / DMG"],
        sub: "Energy Recharge to 200%+ > CRIT > HP%",
        talents: "Elemental Skill > Elemental Burst > Normal Attack",
        energy: "200–230% Energy Recharge — her burst must be available every rotation."
      },
      materials: [
        { k: "Ascension gems", v: "Varunada Lazurite series (Hydro)" },
        { k: "Local specialty", v: "Lakelight Lily — Fontaine" },
        { k: "Common drop", v: "Spectral Husk series — Specters" },
        { k: "Ascension boss", v: "Hydro Tulpa (Fontaine field boss)" },
        { k: "Talent books", v: "Justice series — Pale Forgotten Glory, Fontaine" },
        { k: "Weekly boss", v: "All-Devouring Narwhal (Fontaine weekly)" }
      ],
      teams: [
        { name: "Any hypercarry + Furina", members: ["Neuvillette", "Furina", "Kazuha", "Xilonen"], note: "Fanfare plus VV shred and a healer — the current gold standard." },
        { name: "Hu Tao premium", members: ["Hu Tao", "Furina", "Yelan", "Xianyun"], note: "Furina's drain works with Hu Tao's low-HP playstyle; Xianyun heals in bursts." }
      ],
      tips: ["You need a healer or self-healing DPS — Fanfare only builds while HP actually changes.", "Switch between her two summon modes: one drains HP for damage, one heals.", "Her buff caps high; stacking HP on her is also stacking damage."]
    },
    {
      id: "neuvillette", name: "Neuvillette", rarity: 5, element: "Hydro", region: "Fontaine", role: "Main DPS", gearType: "Catalyst", status: "available", version: "4.1",
      blurb: "The Chief Justice of Fontaine. A Hydro beam DPS who scales purely with HP and gets stronger the longer he channels.",
      build: {
        best: "Tome of the Eternal Flow", bestNote: "HP, crit damage, and a charged-attack damage bonus — everything he scales with.",
        alts: ["Sacrificial Jade — crit rate and HP from the battle pass", "Prototype Amber — craftable HP catalyst", "The Widsith — damage buffer"],
        sets: [{ name: "Marechaussee Hunter (4pc)", note: "Crit rate from HP changes; his drain mechanic keeps it active." }, { name: "Heart of Depth (4pc)", note: "Hydro damage and charged-attack bonus — simpler set." }],
        main: ["Sands: HP%", "Goblet: Hydro DMG (HP% if you need consistency)", "Circlet: CRIT DMG"],
        sub: "CRIT DMG > HP% > CRIT Rate > Energy Recharge",
        talents: "Normal Attack (charged) > Elemental Burst > Elemental Skill",
        energy: "110–130% — his burst resets the skill, not the damage."
      },
      materials: [
        { k: "Ascension gems", v: "Varunada Lazurite series (Hydro)" },
        { k: "Local specialty", v: "Lumitoile — Fontaine" },
        { k: "Common drop", v: "Transoceanic Pearl series" },
        { k: "Ascension boss", v: "Hydro Tulpa (Fontaine field boss)" },
        { k: "Talent books", v: "Equity series — Pale Forgotten Glory, Fontaine" },
        { k: "Weekly boss", v: "All-Devouring Narwhal (Fontaine weekly)" }
      ],
      teams: [
        { name: "Neuvillette hypercarry", members: ["Neuvillette", "Furina", "Kazuha", "Xilonen"], note: "Furina buff, Kazuha shred, Xilonen heal and shred — no Xiangling needed." },
        { name: "Budget beam", members: ["Neuvillette", "Fischl", "Sucrose", "Zhongli"], note: "Fischl for off-field damage, Sucrose for VV, Zhongli for interrupts." }
      ],
      tips: ["His charged attack absorbs surrounding droplets — collect three for the full beam.", "He resists interruption while charging, so shields are optional.", "HP% is his attack stat; do not build ATK on him at all."]
    },
    {
      id: "arlecchino", name: "Arlecchino", rarity: 5, element: "Pyro", region: "Snezhnaya", role: "Main DPS", gearType: "Polearm", status: "available", version: "4.6",
      blurb: "The Knave, fourth of the Fatui Harbingers. A Bond of Life Pyro DPS who cannot be healed mid-combo — and does not need to be.",
      build: {
        best: "Crimson Moon's Semblance", bestNote: "Bond of Life scaling plus a huge damage bonus while the bond is active.",
        alts: ["White Tassel — a 3★ polearm that is genuinely top-tier on her", "Deathmatch — crit rate", "Staff of Homa — HP and crit"],
        sets: [{ name: "Harmonic Whimsy (4pc)", note: "ATK and damage while Bond of Life changes — built for her mechanic." }, { name: "Gladiator's Finale (4pc)", note: "Simpler normal-attack set, close enough while farming." }],
        main: ["Sands: ATK%", "Goblet: Pyro DMG", "Circlet: CRIT Rate / DMG"],
        sub: "CRIT > ATK% > Elemental Mastery > Energy Recharge",
        talents: "Normal Attack > Elemental Skill > Elemental Burst",
        energy: "120%+ only for the burst heal; her damage does not need it."
      },
      materials: [
        { k: "Ascension gems", v: "Agnidus Agate series (Pyro)" },
        { k: "Local specialty", v: "Rainbow Rose — Fontaine" },
        { k: "Common drop", v: "Fatui Operative insignia series" },
        { k: "Ascension boss", v: "Emperor of Fire and Iron (Fontaine field boss)" },
        { k: "Talent books", v: "Order series — Pale Forgotten Glory, Fontaine" },
        { k: "Weekly boss", v: "The Knave (Fontaine weekly)" }
      ],
      teams: [
        { name: "Arlecchino Vaporize", members: ["Arlecchino", "Yelan", "Bennett", "Kazuha"], note: "Bennett heals only outside her bond window — she ignores it in combat." },
        { name: "Overload", members: ["Arlecchino", "Chevreuse", "Fischl", "Beidou"], note: "Chevreuse's overload buffs are strong and cheap to assemble." }
      ],
      tips: ["Her Bond of Life blocks healing — do not waste a healer slot expecting it to work mid-fight.", "Burst to clear the bond and heal, usually at the end of a rotation.", "Normal attacks are her damage; the skill is a bond applicator, not a nuke."]
    },
    {
      id: "mavuika", name: "Mavuika", rarity: 5, element: "Pyro", region: "Natlan", role: "Main DPS", gearType: "Claymore", status: "available", version: "5.3",
      blurb: "The Pyro Archon and Natlan's radiant leader. A claymore DPS whose Nightsoul state turns her into a motorcycle-riding damage engine.",
      build: {
        best: "A Thousand Blazing Suns", bestNote: "Crit damage and a damage bonus tied to Nightsoul Bursts.",
        alts: ["Serpent Spine — battle pass crit and stacking damage", "Fang of the Mountain King — Natlan claymore", "Earth Shaker — free Natlan option"],
        sets: [{ name: "Obsidian Codex (4pc)", note: "Natlan set: crit damage and damage bonus while in Nightsoul's Blessing." }, { name: "Crimson Witch of Flames (4pc)", note: "Vaporize fallback if you have not farmed Natlan sets." }],
        main: ["Sands: ATK%", "Goblet: Pyro DMG", "Circlet: CRIT Rate / DMG"],
        sub: "CRIT > ATK% > Elemental Mastery > Energy Recharge",
        talents: "Normal Attack ≈ Elemental Skill > Elemental Burst",
        energy: "She generates her own Fighting Spirit; Energy Recharge is low priority."
      },
      materials: [
        { k: "Ascension gems", v: "Agnidus Agate series (Pyro)" },
        { k: "Local specialty", v: "Withering Purpurbloom — Natlan" },
        { k: "Common drop", v: "Saurian fang / claw series — Natlan wildlife" },
        { k: "Ascension boss", v: "Goldflame Qucusaur Tyrant (Natlan field boss)" },
        { k: "Talent books", v: "Natlan talent domain series (Contention / Kindling / Conflict)" },
        { k: "Weekly boss", v: "Natlan weekly boss (5.x story boss)" }
      ],
      teams: [
        { name: "Mavuika Vaporize", members: ["Mavuika", "Furina", "Xilonen", "Bennett"], note: "Furina's Hydro plus Xilonen's shred is her premium shell." },
        { name: "Natlan core", members: ["Mavuika", "Xilonen", "Citlali", "Bennett"], note: "Nightsoul synergy with a Melt-leaning setup." }
      ],
      tips: ["Ride the motorcycle into enemies — the charged state is her real damage window.", "She batteries herself via Nightsoul, so treat Energy Recharge as a dump stat.", "Xilonen and Citlali are her best partners; neither is mandatory at C0."]
    },
    {
      id: "xilonen", name: "Xilonen", rarity: 5, element: "Geo", region: "Natlan", role: "Support / Healer", gearType: "Sword", status: "available", version: "5.1",
      blurb: "The Nanatzcayan smith. A Geo support who shreds elemental resistance, heals, and buffs the whole team — the modern Kazuha equivalent.",
      build: {
        best: "Peak Patrol Song", bestNote: "DEF scaling with a team damage buff — her signature support sword.",
        alts: ["Favonius Sword — particles", "Flute of Ezpitzal — free Natlan DEF sword", "Freedom-Sworn — team buff alternative"],
        sets: [{ name: "Scroll of the Hero of Cinder City (4pc)", note: "Natlan support set: 40% elemental damage bonus for the team after reactions." }, { name: "Archaic Petra (4pc)", note: "Older alternative for Geo teams." }],
        main: ["Sands: DEF%", "Goblet: DEF%", "Circlet: DEF% (healing scales with DEF)"],
        sub: "DEF% > Energy Recharge > CRIT (ignore crit unless C6)",
        talents: "Elemental Skill > Elemental Burst > Normal Attack",
        energy: "150%+ Energy Recharge if you want the burst heal every rotation."
      },
      materials: [
        { k: "Ascension gems", v: "Prithiva Topaz series (Geo)" },
        { k: "Local specialty", v: "Saurian Claw Succulent — Natlan" },
        { k: "Common drop", v: "Sentry's / Marked / Encrusted shell series" },
        { k: "Ascension boss", v: "Goldflame Qucusaur Tyrant (Natlan field boss)" },
        { k: "Talent books", v: "Natlan talent domain series" },
        { k: "Weekly boss", v: "Natlan weekly boss (5.x story boss)" }
      ],
      teams: [
        { name: "Neuvillette premium", members: ["Neuvillette", "Furina", "Kazuha", "Xilonen"], note: "Shred, heal and buff without a Pyro slot." },
        { name: "Mavuika core", members: ["Mavuika", "Xilonen", "Citlali", "Bennett"], note: "Her shred plus Natlan synergy." }
      ],
      tips: ["Tap the skill to skate and apply the debuff; hold to climb walls.", "She heals with DEF, so DEF% goblet and circlet is correct.", "Her shred needs elemental application on the target — use her skill after your applier, not before."]
    },
    {
      id: "citlali", name: "Citlali", rarity: 5, element: "Cryo", region: "Natlan", role: "Support / Shielder", gearType: "Catalyst", status: "available", version: "5.3",
      blurb: "The Mictlan's grumpy shaman. A Cryo shielder who shreds Pyro and Hydro resistance and buffs reaction damage.",
      build: {
        best: "Starcaller's Watch", bestNote: "EM scaling with a team damage buff; made for her support role.",
        alts: ["Sacrificial Fragments — EM and a second shield cast", "Prototype Amber — HP and healing", "The Widsith — damage if you build her as a nuke"],
        sets: [{ name: "Scroll of the Hero of Cinder City (4pc)", note: "Best team damage contribution." }, { name: "Tenacity of the Millelith (4pc)", note: "ATK buff plus a sturdier shield." }],
        main: ["Sands: Elemental Mastery (Energy Recharge if the burst is inconsistent)", "Goblet: Elemental Mastery", "Circlet: Elemental Mastery"],
        sub: "Elemental Mastery > Energy Recharge > HP%",
        talents: "Elemental Skill > Elemental Burst > Normal Attack",
        energy: "160–180% Energy Recharge for shield uptime."
      },
      materials: [
        { k: "Ascension gems", v: "Shivada Jade series (Cryo)" },
        { k: "Local specialty", v: "Sprayfeather Gill — Natlan" },
        { k: "Common drop", v: "Natlan tribal token series" },
        { k: "Ascension boss", v: "Natlan field boss (5.x)" },
        { k: "Talent books", v: "Natlan talent domain series" },
        { k: "Weekly boss", v: "Natlan weekly boss (5.x story boss)" }
      ],
      teams: [
        { name: "Mavuika Melt", members: ["Mavuika", "Citlali", "Xilonen", "Bennett"], note: "Cryo application plus Pyro shred for Melt hits." },
        { name: "Hu Tao / Arlecchino support", members: ["Arlecchino", "Citlali", "Yelan", "Bennett"], note: "Shield plus Hydro/Pyro shred; keeps the on-fielder alive." }
      ],
      tips: ["Her shield scales with EM, so EM is both defence and damage.", "She applies Cryo slowly — she is a shredder and shielder, not a Melt enabler on her own.", "Pair her with a Pyro or Hydro DPS to use the resistance shred."]
    },
  ],
  buildGuides: [
    {
      title: "On-field DPS", forWho: "Reaction carries — Hu Tao, Diluc, Arlecchino",
      summary: "Your damage comes from amplifying a reaction on your own hits. The build has to balance crit, attack and enough Elemental Mastery for the reaction multiplier — but not so much that you lose crit rolls.",
      stats: ["CRIT Rate: 60–75% (aim for 1:2 with crit damage)", "CRIT DMG: 120–180%", "ATK: 1,800–2,200 before buffs", "Elemental Mastery: 100–200 for Vaporize/Melt", "Energy Recharge: just enough to burst each rotation"],
      steps: ["Level the character to 80/90 and the weapon to 90 first.", "Take the damage talent to 9, then the sub-talent to 8.", "Farm a 4-piece set with the correct main stats — ignore substats at this stage.", "Replace pieces only when the new one has two or more useful substats.", "Only then chase a crit ratio above 1:2."],
      loop: "Apply your off-field element (Hydro for Vaporize, Cryo for Melt), then run your skill and normal-attack combo. Burst at the end of the window, not the start, unless the burst is the damage.",
      pitfalls: ["Building ATK% goblet — elemental damage goblet wins on almost every DPS.", "Over-investing in Energy Recharge on a character whose burst is a buff.", "Farming artifacts before weapon and talents are done."]
    },
    {
      title: "Off-field sub-DPS", forWho: "Yelan, Furina, Nahida, Fischl-style units",
      summary: "You are not on screen, so your damage is a fixed package: skill/burst multipliers, the right set, and enough Energy to keep the ability up. Survivability stats are wasted here.",
      stats: ["Energy Recharge: 160–220% (character dependent)", "CRIT Rate: 50–60%", "CRIT DMG: 100–140%", "Scaling stat: HP% for Yelan/Furina, EM for Nahida"],
      steps: ["Solve Energy Recharge first — an off-field unit that cannot cast does zero damage.", "Pick the set that buffs the ability you actually use (Emblem for bursts, Golden Troupe for skills).", "Level the skill or burst talent that the set buffs.", "Then add crit."],
      loop: "Cast the ability at the start of the rotation, refresh it before it expires, and stay off field so your on-fielder keeps the buff window.",
      pitfalls: ["Running crit on a unit whose damage does not crit (some summons).", "Ignoring Energy Recharge because the tooltip says a 'low cost'.", "Crowning the wrong talent."]
    },
    {
      title: "Buffer / Anemo support", forWho: "Kazuha, Sucrose, Bennett, Xilonen",
      summary: "Your contribution is a multiplier: resistance shred, damage bonus, or a flat ATK buff. Build the stat the buff scales with, then stop.",
      stats: ["Kazuha/Sucrose: Elemental Mastery 800–1,000, ER 150%+", "Bennett: base ATK weapon and HP/ER, talent level on the burst", "Xilonen/Citlali: DEF% or EM as their kit states, ER for uptime"],
      steps: ["Get the buff talent to level 8–9 — the buff itself scales with it.", "Build the scaling stat to its soft cap.", "Take Energy Recharge until the burst is available every rotation.", "Stop. Do not farm crit for a pure buffer."],
      loop: "Apply the element, then shred/group, then swap to your DPS. Order matters: resistance shred applied before the damage is what counts.",
      pitfalls: ["Bennett with an ATK% weapon — his buff uses base ATK only.", "Kazuha on crit instead of EM.", "Swirling the wrong element, so the shred does not match your DPS."]
    },
    {
      title: "Sustain — shields and healing", forWho: "Zhongli, Kokomi, Xilonen, Diona",
      summary: "Sustain exists so your DPS can ignore mechanics. Build the stat the shield or heal scales with, cap Energy Recharge so the uptime is permanent, and consider one team buff set.",
      stats: ["Zhongli: HP% everywhere, 130–150% ER", "Kokomi: HP% and Healing Bonus, ER for jellyfish uptime", "Diona: HP% and ER, Sacrificial Bow for shield uptime", "Set bonus: Tenacity / Noblesse / Cinder City for team value"],
      steps: ["Get the shield/heal talent to 8.", "Stack the scaling stat on sands, goblet and circlet.", "Add Energy Recharge until uptime is continuous.", "Give them the team-buff set — this is free damage."],
      loop: "Refresh the shield before a damage window, not after. Healers should burst on cooldown for the set buff even at full HP.",
      pitfalls: ["Building crit on a shielder.", "Skipping the 4-piece team-buff set because 'it is just the healer'.", "Letting the shield drop mid-combo."]
    },
    {
      title: "Artifact stat primer", forWho: "Every character, every set",
      summary: "The goblet is almost always elemental damage, the sands is almost always the character's scaling stat, and the circlet is crit unless the character cannot crit. Substats decide the ceiling.",
      stats: ["Goblet: elemental DMG > ATK%/HP%/DEF%", "Sands: scaling stat, or Energy Recharge when the burst is the kit", "Circlet: CRIT Rate or DMG (HP%/DEF%/EM for pure supports)", "Useful substats: crit > scaling stat > EM > ER", "A piece with 3 good rolls beats a 5★ with flat DEF and flat HP"],
      steps: ["Decide the 4-piece set and the three main stats before farming.", "Keep any piece with two useful substats and roll it to +4 to check.", "Stop at 4–5 useful rolls per piece; the last roll is not worth the resin.", "Use the artifact strongbox for off-set pieces rather than re-farming a domain you have finished."],
      loop: "Farm one domain at a time, feed bad 5★ pieces into the strongbox, and keep a written target for each slot so you do not over-farm.",
      pitfalls: ["Chasing perfect substats before every character is level 80.", "Leveling a 4★ artifact to +20 instead of waiting for a 5★.", "Ignoring Energy Recharge until the rotation falls apart."]
    }
  ],
  materials: [
    { name: "Elemental ascension gems", icon: "assets/img/items/genshin-item-agnidus-agate-fragment-png.webp", use: "Character ascension 1–6", where: "Elemental bosses (Hypostasis, Regisvine, Primo Geovishap) and the alchemy bench", note: "Dust of Azoth converts gems between elements if you are short one colour." },
    { name: "Local specialties", icon: "assets/img/items/genshin-item-cecilia-png.webp", use: "Character ascension", where: "Region-specific plants and ores — 168 per character", note: "They respawn on a 48h cycle; a route video is faster than wandering." },
    { name: "Common enemy drops", icon: "assets/img/items/genshin-item-slime-condensate-png.webp", use: "Ascension and talent levels", where: "Slimes, Whopperflowers, Fatui, Nobushi, Eremites, Specters, Natlan wildlife", note: "Cheapest bottleneck in the game — farm while doing commissions." },
    { name: "Field boss cores", icon: "assets/img/items/genshin-item-hurricane-seed-png.webp", use: "Character ascension 4–6", where: "40-resin bosses (Regisvines, Hypostases, Maguu Kenki, Ruin Serpent, Tulpa, Natlan bosses)", note: "You need roughly 20 cores; do not spend fragile resin on them early." },
    { name: "Talent books", icon: "assets/img/items/genshin-file-item-guide-to-ballad-png.webp", use: "Talent levels 2–10", where: "Domain of Mastery, rotating by day (Mon/Thu, Tue/Fri, Wed/Sat)", note: "Sunday opens all three series — save your condensed resin for it." },
    { name: "Weekly boss materials", icon: "assets/img/items/genshin-item-dvalin-s-sigh-png.webp", use: "Talent levels 7–10", where: "Weekly bosses: Dvalin, Andrius, Childe, Azhdaha, Signora, Shouki no Kami, Narwhal, Arlecchino, Natlan boss", note: "Only the first three weekly clears cost resin; you can do all of them for free value." },
    { name: "Crown of Insight", icon: "assets/img/items/genshin-item-crown-of-insight-png.webp", use: "Talent level 10", where: "Events, Archon Quest rewards, Frostbearing Tree, Inazuma Tree, Sumeru Tree, Fontaine, Natlan reputation", note: "Extremely limited — crown only the talent that carries the build." },
    { name: "Artifacts", icon: "assets/img/items/genshin-file-item-gladiator-s-finale-png.webp", use: "The actual build", where: "Domain of Blessing by set; strongbox for older sets", note: "Farm last. Sets rotate in the strongbox, so old domains are often a waste of resin." }
  ],
  farmTips: [
    "Plan a week around one talent-book day instead of spreading resin across four characters.",
    "Use the interactive map or a route guide for specialties — 168 per character is a lot of walking.",
    "Condensed resin only on talent and artifact domains, never on world bosses.",
    "World level does not change drop rates of ascension materials; do not delay ascension for it.",
    "Battle pass and events are the cheapest source of Mora and EXP books — do them before burning resin."
  ],
  bossTips: [
    "Weekly bosses: the first three each week are discounted — clear the ones whose materials you need, not the ones you like.",
    "Field bosses cost 40 resin and drop 2–3 cores; you need about 20 for a full ascension, so budget ~7 runs.",
    "Talent books: only farm on the day your series is open, otherwise you pay the same resin for the wrong drops.",
    "Artifact domains: a 20-resin run gives roughly one 5★ piece; expect 8–12 runs per usable piece.",
    "Crowns are event-limited — treat them as the real scarcity, not Mora."
  ]
};
