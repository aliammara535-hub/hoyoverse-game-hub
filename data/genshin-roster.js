/* Genshin Impact — full playable roster, 1.0 through 4.8.
   Each entry is a compact spec; mk() expands it into the same sheet shape as data/genshin.js. */
(function () {
  var G = window.GAME_GENSHIN;
  if (!G) return;

  var GEMS = {
    Pyro: "Agnidus Agate series (Pyro)",
    Hydro: "Varunada Lazurite series (Hydro)",
    Electro: "Vajrada Amethyst series (Electro)",
    Cryo: "Shivada Jade series (Cryo)",
    Anemo: "Vayuda Turquoise series (Anemo)",
    Geo: "Prithiva Topaz series (Geo)",
    Dendro: "Nagadus Emerald series (Dendro)"
  };

  var REG = {
    Mondstadt: {
      books: "Ballad / Freedom / Resistance series — Forsaken Rift, Mondstadt",
      spec: "Mondstadt specialties (Cecilia, Philanemo Mushroom, Small Lamp Grass)",
      drop: "Hilichurl masks, Slime condensate or Whopperflower nectar",
      boss: "Cryo Regisvine, Anemo Hypostasis or Electro Hypostasis",
      weekly: "Confront Stormterror (Dvalin) or Andrius, Wolf of the North"
    },
    Liyue: {
      books: "Prosperity / Diligence / Gold series — Taishan Mansion, Liyue",
      spec: "Liyue specialties (Glaze Lily, Silk Flower, Cor Lapis, Violetgrass)",
      drop: "Treasure Hoarder insignia or Fatui insignia",
      boss: "Geo Hypostasis, Primo Geovishap or Cryo Regisvine",
      weekly: "Azhdaha or Childe / Tartaglia"
    },
    Inazuma: {
      books: "Transience / Elegance / Light series — Violet Court, Inazuma",
      spec: "Inazuma specialties (Sakura Bloom, Sea Ganoderma, Amakumo Fruit)",
      drop: "Nobushi handguards or Specter cores",
      boss: "Maguu Kenki or Thunder Manifestation",
      weekly: "La Signora or Raiden Shogun"
    },
    Sumeru: {
      books: "Ingenuity / Praxis / Admonition series — Steeple of Ignorance, Sumeru",
      spec: "Sumeru specialties (Kalpalata Lotus, Sand Grease Pupa, Henna Berry)",
      drop: "Fungal nuclei or Eremite red satin",
      boss: "Dendro Hypostasis or Setekh Wenut",
      weekly: "Shouki no Kami or Guardian of Apep's Oasis"
    },
    Fontaine: {
      books: "Equity / Justice / Order series — Pale Forgotten Glory, Fontaine",
      spec: "Fontaine specialties (Lakelight Lily, Rainbow Rose, Lumitoile)",
      drop: "Spectral husks or Clockwork gear drops",
      boss: "Hydro Tulpa or Icewind Suite",
      weekly: "All-Devouring Narwhal or The Knave"
    },
    Natlan: {
      books: "Contention / Kindling / Conflict series — Natlan talent domain",
      spec: "Natlan specialties (Withering Purpurbloom, Saurian Claw Succulent, Sprayfeather Gill)",
      drop: "Saurian and tribal warrior drops",
      boss: "Natlan field bosses (Goldflame Qucusaur Tyrant, Secret Source Automaton)",
      weekly: "Natlan weekly boss (5.x story boss)"
    },
    "Nod-Krai": {
      books: "Moonlight / Elysium / Vagrancy series — Domain of Mastery: Lightless Capital, Nod-Krai",
      spec: "Nod-Krai local specialty",
      drop: "Warrant, Drive Shaft or Whistle drops",
      boss: "Radiant Moonfly (Lightbearing Scale-Feather)",
      weekly: "Heretic of the False Moon (Mask of the Virtuous Doctor)"
    },
    Snezhnaya: {
      books: "Charity / Fortitude / Glory series — Domain of Mastery: Relics of the Fallen Grace, Snezhnaya",
      spec: "Snezhnaya local specialty",
      drop: "Chimeric core or Ethereal Glimmershard drops",
      boss: "Immortal Construct (Unscorched Blossom Branch)",
      weekly: "Exalted Master of the Heretical Path (Counterfeit Resin)"
    },
    Other: {
      books: "Talent domain series for the character's own region",
      spec: "Regional specialties for the character's region",
      drop: "Regional enemy drops",
      boss: "Regional field boss",
      weekly: "Regional weekly boss"
    }
  };

  function defaults(role, element) {
    if (/Main DPS/i.test(role)) {
      return {
        main: ["Sands: ATK% (Elemental Mastery for reaction teams)", "Goblet: " + element + " DMG", "Circlet: CRIT Rate / CRIT DMG"],
        sub: "CRIT Rate ≈ CRIT DMG > ATK% > Elemental Mastery > Energy Recharge",
        tal: "Normal Attack > Elemental Skill > Elemental Burst",
        er: "110–130% is enough unless the burst is the damage."
      };
    }
    if (/Sub-DPS/i.test(role)) {
      return {
        main: ["Sands: Energy Recharge or ATK%", "Goblet: " + element + " DMG", "Circlet: CRIT Rate / CRIT DMG"],
        sub: "CRIT > ATK% > Energy Recharge until the burst is up every rotation",
        tal: "Elemental Skill ≈ Elemental Burst > Normal Attack",
        er: "160–200% so the burst is available every rotation."
      };
    }
    return {
      main: ["Sands: Energy Recharge", "Goblet: " + element + " DMG or HP%", "Circlet: Healing Bonus / HP% / Elemental Mastery"],
      sub: "Energy Recharge > the stat the kit scales on (HP% / DEF% / EM) > CRIT only for Favonius",
      tal: "Elemental Skill > Elemental Burst > Normal Attack",
      er: "180–220% Energy Recharge for reliable uptime."
    };
  }

  function mk(s) {
    var reg = REG[s.region] || REG.Other;
    var d = defaults(s.role, s.element);
    return {
      id: s.id,
      name: s.name,
      rarity: s.rarity,
      element: s.element,
      role: s.role,
      region: s.region || "Other",
      gearType: s.weapon,
      status: s.status || "available",
      version: s.ver,
      released: s.ver === "Launch" ? "Launch roster" : s.ver,
      blurb: s.blurb,
      build: {
        best: s.w,
        bestNote: s.wn,
        alts: s.alts || [],
        sets: s.sets,
        main: s.main || d.main,
        sub: s.sub || d.sub,
        talents: s.tal || d.tal,
        energy: s.er || d.er
      },
      materials: [
        { k: "Ascension gems", v: GEMS[s.element] },
        { k: "Local specialty", v: s.spec || reg.spec },
        { k: "Common drop", v: s.drop || reg.drop },
        { k: "Ascension boss", v: s.boss || reg.boss },
        { k: "Talent books", v: reg.books },
        { k: "Weekly boss", v: s.weekly || reg.weekly }
      ],
      matNote: s.note,
      teams: s.teams,
      tips: s.tips
    };
  }

  var specs = [
    /* ---------------- 1.0 ---------------- */
    {
      id: "jean", name: "Jean", rarity: 5, element: "Anemo", weapon: "Sword", region: "Mondstadt", ver: "1.0", role: "Support / Healer",
      blurb: "The Acting Grand Master. Anemo healing plus crowd control and a cleanse — the safest flex slot in the game.",
      w: "Skyward Blade", wn: "Energy Recharge refund plus a team attack-speed buff.",
      alts: ["Favonius Sword — particles for the team", "Amenoma Kageuchi — craftable ER sword"],
      sets: [{ name: "Viridescent Venerer (4pc)", note: "Swirl shred is the reason to run her over another healer." }, { name: "Noblesse Oblige (4pc)", note: "Team ATK buff if someone else already has VV." }],
      main: ["Sands: Energy Recharge", "Goblet: Anemo DMG", "Circlet: Healing Bonus"],
      er: "200%+ — her burst heal and cleanse must be ready on demand.",
      teams: [
        { name: "Sunfire", members: ["Jean", "Bennett", "Kazuha", "Xingqiu"], note: "Jean's burst spreads Bennett's Pyro into constant Swirl damage." },
        { name: "Freeze comfort", members: ["Ayaka", "Kokomi", "Kazuha", "Jean"], note: "Double Anemo grouping with a second heal for bosses that cannot freeze." }
      ],
      tips: ["Her burst cleanses elemental debuffs — use it after, not before, a Ley Line disorder hits.", "Charged attack launches small enemies for fall damage; the skill can also pick them up.", "She heals on hit, so normal-attack weaving keeps the team alive without a circle."]
    },
    {
      id: "klee", name: "Klee", rarity: 5, element: "Pyro", weapon: "Catalyst", region: "Mondstadt", ver: "1.0", role: "Main DPS",
      blurb: "The Knights' Spark Knight. A Pyro catalyst who carpets the field in bombs and hits very hard for a child.",
      w: "Lost Prayer to the Sacred Winds", wn: "Crit rate plus a stacking elemental damage bonus for a long on-field carry.",
      alts: ["The Widsith — huge random buffs", "Dodoco Tales — free, charged-attack focused"],
      sets: [{ name: "Crimson Witch of Flames (4pc)", note: "Reaction damage; her best set for Vaporize." }, { name: "Lavawalker (4pc)", note: "Niche mono-Pyro option against burning targets." }],
      sub: "CRIT Rate ≈ CRIT DMG > ATK% > Elemental Mastery > Energy Recharge",
      teams: [
        { name: "Mono Pyro", members: ["Klee", "Bennett", "Xiangling", "Kazuha"], note: "Pyro resonance and VV shred; no reactions needed." },
        { name: "Vaporize", members: ["Klee", "Xingqiu", "Bennett", "Zhongli"], note: "Xingqiu's rain swords turn every bomb into a Vaporize hit." }
      ],
      tips: ["Her burst persists when she swaps out — drop it before switching to a support.", "Charged attacks apply Pyro twice; use them to re-apply after a Hydro applier.", "She is squishy and short-ranged: a shield or Bennett circle is close to mandatory."]
    },
    {
      id: "mona", name: "Mona", rarity: 5, element: "Hydro", weapon: "Catalyst", region: "Mondstadt", ver: "1.0", role: "Support / Sub-DPS",
      blurb: "The Astrologist. Sets up enormous burst windows with Omen and keeps Freeze teams glued together.",
      w: "Favonius Codex", wn: "Team particles and the crit rate she needs to trigger them.",
      alts: ["The Widsith — personal damage", "Sacrificial Fragments — faster skill uptime"],
      sets: [{ name: "Emblem of Severed Fate (4pc)", note: "Burst damage and the Energy Recharge her kit demands." }, { name: "Noblesse Oblige (4pc)", note: "Team ATK buff when the burst is the whole job." }],
      main: ["Sands: Energy Recharge", "Goblet: Hydro DMG", "Circlet: CRIT Rate"],
      er: "200%+ — she must burst every rotation to refresh Omen.",
      teams: [
        { name: "Morgana Freeze", members: ["Ganyu", "Venti", "Mona", "Diona"], note: "Omen plus permanent freeze; the original AoE delete button." },
        { name: "Burst nuke", members: ["Mona", "Bennett", "Kazuha", "Xiangling"], note: "Buffs stack into one giant Omen burst." }
      ],
      tips: ["Omen's damage bonus only lands if the enemy is frozen or affected by Hydro first.", "Her alternate sprint applies Hydro — use it to set up rather than to escape.", "Energy Recharge is a damage stat on her burst; do not skip it."]
    },
    {
      id: "keqing", name: "Keqing", rarity: 5, element: "Electro", weapon: "Sword", region: "Liyue", ver: "1.0", role: "Main DPS",
      blurb: "The Yuheng of the Liyue Qixing. A fast Electro sword DPS who blinks around the field and thrives on Aggravate.",
      w: "Mistsplitter Reforged", wn: "Elemental damage bonus stacks that all apply to her infused attacks.",
      alts: ["Primordial Jade Cutter — crit rate and HP", "The Black Sword — battle-pass crit and healing"],
      sets: [{ name: "Thundering Fury (4pc)", note: "Reaction damage and cooldown reduction for Aggravate." }, { name: "Gilded Dreams (4pc)", note: "EM-heavy Aggravate alternative." }],
      sub: "CRIT Rate ≈ CRIT DMG > ATK% > Elemental Mastery > Energy Recharge",
      teams: [
        { name: "Aggravate", members: ["Keqing", "Fischl", "Nahida", "Kazuha"], note: "Dendro mark plus Electro application for constant Aggravate." },
        { name: "Quickbloom", members: ["Keqing", "Nahida", "Yelan", "Kuki Shinobu"], note: "Hydro keeps cores alive while her hits aggravate." }
      ],
      tips: ["Her skill's second press teleports and infuses — hold it to aim, tap to blink.", "Charged attacks are her damage; the stamina bar is the real cooldown.", "She was the original Electro DPS and Dendro made her genuinely strong again."]
    },
    {
      id: "qiqi", name: "Qiqi", rarity: 5, element: "Cryo", weapon: "Sword", region: "Liyue", ver: "1.0", role: "Support / Healer",
      blurb: "The zombie herb gatherer of Bubu Pharmacy. Enormous healing on hit, plus Cryo application and a revive at C6.",
      w: "Sacrificial Sword", wn: "Skill reset keeps her talisman uptime near permanent.",
      sets: [{ name: "Ocean-Hued Clam (4pc)", note: "Turns overhealing into real damage — her best set." }, { name: "Maiden Beloved (4pc)", note: "Pure healing if the team needs nothing else." }],
      main: ["Sands: Energy Recharge", "Goblet: ATK%", "Circlet: Healing Bonus"],
      sub: "ATK% (her healing scales on it) > Energy Recharge > CRIT",
      er: "180%+ so the burst is available; her skill alone rarely keeps up.",
      teams: [
        { name: "Freeze safety net", members: ["Ayaka", "Kazuha", "Mona", "Qiqi"], note: "Cryo resonance plus healing that never stops." },
        { name: "Clam carry", members: ["Qiqi", "Furina", "Kazuha", "Yelan"], note: "Furina's drain forces healing, and Clam converts it into damage." }
      ],
      tips: ["Her talisman only heals the character who hits the marked enemy — swap deliberately.", "Skill first, then normal attacks, is the whole rotation.", "She is a comfort pick, not a damage pick; do not build crit."]
    },
    {
      id: "amber", name: "Amber", rarity: 4, element: "Pyro", weapon: "Bow", region: "Mondstadt", ver: "1.0", role: "Sub-DPS",
      blurb: "The Outrider. Baron Bunny taunts, and her charged shots hit weak points for big Pyro damage.",
      w: "Favonius Warbow", wn: "Particles for the team and the crit rate to trigger them.",
      sets: [{ name: "Crimson Witch of Flames (4pc)", note: "Reaction damage for a charged-shot Amber." }, { name: "Emblem of Severed Fate (4pc)", note: "Burst-focused alternative." }],
      teams: [
        { name: "Baron Bunny bomb", members: ["Amber", "Bennett", "Kazuha", "Zhongli"], note: "Manual detonation plus Pyro resonance." },
        { name: "Budget Melt", members: ["Amber", "Kaeya", "Diona", "Sucrose"], note: "Cryo application for charged-shot Melt." }
      ],
      tips: ["Aim at weak points — her charged shot deals bonus damage and staggers.", "Baron Bunny taunts; place it before a boss swing to redirect aggro.", "Hold the skill to throw the bunny at range."]
    },
    {
      id: "kaeya", name: "Kaeya", rarity: 4, element: "Cryo", weapon: "Sword", region: "Mondstadt", ver: "1.0", role: "Sub-DPS",
      blurb: "The Cavalry Captain. Reliable off-field Cryo and one of the best free Melt enablers in the early game.",
      w: "Favonius Sword", wn: "Team particles; his burst is the whole point.",
      sets: [{ name: "Blizzard Strayer (4pc)", note: "Freeze teams: free crit rate on frozen targets." }, { name: "Emblem of Severed Fate (4pc)", note: "Burst damage and Energy Recharge." }],
      teams: [
        { name: "Freeze", members: ["Ayaka", "Kaeya", "Kokomi", "Kazuha"], note: "Two Cryo appliers keep the field permanently frozen." },
        { name: "Melt Diluc", members: ["Diluc", "Kaeya", "Bennett", "Zhongli"], note: "His burst applies Cryo for 1.5× Melt hits." }
      ],
      tips: ["His burst follows the active character — keep moving so it keeps hitting.", "Skill then burst is the standard order; the skill batteries the burst.", "He is free at the start of the game and stays useful into the endgame."]
    },
    {
      id: "lisa", name: "Lisa", rarity: 4, element: "Electro", weapon: "Catalyst", region: "Mondstadt", ver: "1.0", role: "Support / Sub-DPS",
      blurb: "The Librarian of the Knights. Stacks Conductive status and detonates it with a huge burst.",
      w: "The Widsith", wn: "Random buffs that all help a burst-focused caster.",
      sets: [{ name: "Thundering Fury (4pc)", note: "Reaction damage and cooldown reduction." }, { name: "Emblem of Severed Fate (4pc)", note: "Burst damage plus the ER she needs." }],
      teams: [
        { name: "Electro-Charged", members: ["Lisa", "Xingqiu", "Beidou", "Kokomi"], note: "Constant Electro-Charged ticks." },
        { name: "Aggravate", members: ["Lisa", "Nahida", "Fischl", "Kazuha"], note: "Dendro mark plus her Electro application." }
      ],
      tips: ["Tap the skill to apply Conductive, hold it to detonate the stacks.", "Her burst reduces enemy DEF — cast it before your DPS window.", "The hold has a long wind-up; use it behind a shield."]
    },
    {
      id: "barbara", name: "Barbara", rarity: 4, element: "Hydro", weapon: "Catalyst", region: "Mondstadt", ver: "1.0", role: "Support / Healer",
      blurb: "The Deaconess of the Church. Team-wide healing and constant Hydro application from her normal attacks.",
      w: "Thrilling Tales of Dragon Slayers", wn: "The classic support book: a 48% ATK buff for whoever you swap to.",
      sets: [{ name: "Ocean-Hued Clam (4pc)", note: "Healing converted into damage." }, { name: "Maiden Beloved (4pc)", note: "Bigger heals for a pure support build." }],
      main: ["Sands: HP%", "Goblet: HP%", "Circlet: Healing Bonus"],
      sub: "HP% > Energy Recharge > flat HP",
      er: "160%+ — her burst is the emergency heal.",
      teams: [
        { name: "Freeze applier", members: ["Ayaka", "Barbara", "Kazuha", "Rosaria"], note: "Her ring applies Hydro while she stays off field." },
        { name: "Bloom driver", members: ["Nilou", "Barbara", "Nahida", "Collei"], note: "Hydro application for Bountiful Cores." }
      ],
      tips: ["Her skill's ring applies Hydro to herself — that can freeze or vaporize you, so mind the enemy element.", "Wet status on the active character is a real hazard against Cryo enemies.", "Thrilling Tales makes her a genuine damage buff, not just a heal."]
    },
    {
      id: "razor", name: "Razor", rarity: 4, element: "Electro", weapon: "Claymore", region: "Mondstadt", ver: "1.0", role: "Main DPS",
      blurb: "The Wolvendom boy. A physical claymore bruiser whose burst turns him into a lightning-fast attacker.",
      w: "Serpent Spine", wn: "Stacking damage while shielded — the best battle-pass claymore for him.",
      sets: [{ name: "Pale Flame (4pc)", note: "Physical damage and ATK stacks." }, { name: "Gladiator's Finale (4pc)", note: "Simpler normal-attack set." }],
      sub: "CRIT Rate ≈ CRIT DMG > ATK% > Energy Recharge > Physical DMG",
      teams: [
        { name: "Physical carry", members: ["Razor", "Fischl", "Diona", "Rosaria"], note: "Superconduct lowers physical resistance." },
        { name: "Budget Aggravate", members: ["Razor", "Nahida", "Fischl", "Kuki Shinobu"], note: "Dendro turns his Electro hits into Aggravate." }
      ],
      tips: ["Superconduct is his damage engine — pair him with a Cryo applier.", "His burst ends when he swaps, so commit to the window.", "Hold the skill to drain energy and hit harder."]
    },
    {
      id: "xiangling", name: "Xiangling", rarity: 4, element: "Pyro", weapon: "Polearm", region: "Liyue", ver: "1.0", role: "Sub-DPS",
      blurb: "The Wanmin Restaurant's chef. Pyronado is the best off-field Pyro application in the game, full stop.",
      w: "The Catch", wn: "Free from fishing, and it gives her burst damage and Energy Recharge in one item.",
      alts: ["Staff of Homa — premium damage", "Dragon's Bane — EM for Vaporize"],
      sets: [{ name: "Emblem of Severed Fate (4pc)", note: "Burst damage scales with the ER she already needs." }, { name: "Crimson Witch of Flames (4pc)", note: "Reaction-focused alternative." }],
      main: ["Sands: Energy Recharge (EM for Vaporize)", "Goblet: Pyro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "Energy Recharge to 200%+ > CRIT > Elemental Mastery",
      er: "200%+ with The Catch — Pyronado must be up on every rotation.",
      teams: [
        { name: "National", members: ["Xiangling", "Xingqiu", "Bennett", "Kazuha"], note: "The most famous four-star core in the game." },
        { name: "International", members: ["Childe", "Xiangling", "Bennett", "Kazuha"], note: "Childe applies Hydro, she vaporizes everything." }
      ],
      tips: ["Her burst snapshots buffs — cast Bennett's burst first, then Pyronado.", "Place Guoba next to enemies, not on top of them; he turns to breathe fire.", "She is the highest-value 4★ in the game and worth building before any 5★."]
    },
    {
      id: "beidou", name: "Beidou", rarity: 4, element: "Electro", weapon: "Claymore", region: "Liyue", ver: "1.0", role: "Sub-DPS",
      blurb: "The Captain of the Crux. A counter-based Electro burst that arcs between enemies for huge multi-target damage.",
      w: "Serpent Spine", wn: "Battle-pass crit and stacking damage.",
      sets: [{ name: "Emblem of Severed Fate (4pc)", note: "Burst damage; her burst is the damage." }, { name: "Thundering Fury (4pc)", note: "Reaction option for Electro-Charged." }],
      main: ["Sands: Energy Recharge or ATK%", "Goblet: Electro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      er: "160–180% — her burst has a high cost and no particles of its own.",
      teams: [
        { name: "Taser", members: ["Beidou", "Xingqiu", "Fischl", "Kazuha"], note: "Electro-Charged plus Beidou's arcing burst." },
        { name: "Overload", members: ["Beidou", "Chevreuse", "Fischl", "Bennett"], note: "Chevreuse's overload buffs stack with her burst." }
      ],
      tips: ["Hold the skill to absorb a hit — a perfect counter returns massive damage.", "Her burst only arcs on normal-attack hits, so the driver must auto-attack.", "She wants a battery; Beidou alone cannot fund her own burst."]
    },
    {
      id: "ningguang", name: "Ningguang", rarity: 4, element: "Geo", weapon: "Catalyst", region: "Liyue", ver: "1.0", role: "Main DPS",
      blurb: "The Tianquan of the Qixing. A Geo catalyst DPS whose jade screen blocks projectiles and buffs her burst.",
      w: "Memory of Dust", wn: "ATK and a shield-scaling damage bonus — she plays behind a shield anyway.",
      sets: [{ name: "Archaic Petra (4pc)", note: "Geo damage plus a team elemental bonus." }, { name: "Shimenawa's Reminiscence (4pc)", note: "Charged-attack damage if you skip the burst." }],
      teams: [
        { name: "Mono Geo", members: ["Ningguang", "Zhongli", "Albedo", "Gorou"], note: "Geo resonance and constant crystallize." },
        { name: "Burst support", members: ["Ningguang", "Zhongli", "Bennett", "Kazuha"], note: "Her screen plus a Geo resonance buff." }
      ],
      tips: ["Walk through the jade screen for a free Geo damage bonus.", "Her charged attack consumes star jades — normal attack three times first.", "She is a surprisingly strong main DPS in mono Geo."]
    },
    {
      id: "xingqiu", name: "Xingqiu", rarity: 4, element: "Hydro", weapon: "Sword", region: "Liyue", ver: "1.0", role: "Sub-DPS",
      blurb: "The Feiyun Commerce Guild's bookish heir. Off-field Hydro application and damage reduction — the backbone of half the game's teams.",
      w: "Sacrificial Sword", wn: "Two skill casts per rotation means double particles and double uptime.",
      alts: ["Favonius Sword — team battery", "Jade Cutter — crit and HP"],
      sets: [{ name: "Emblem of Severed Fate (4pc)", note: "Burst damage plus the Energy Recharge he needs." }, { name: "Noblesse Oblige (4pc)", note: "Team ATK buff if someone else has Emblem covered." }],
      main: ["Sands: Energy Recharge", "Goblet: Hydro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "Energy Recharge to 200%+ > CRIT > ATK%",
      er: "200–220% — his rain swords must never drop.",
      teams: [
        { name: "Double Hydro Vaporize", members: ["Hu Tao", "Yelan", "Xingqiu", "Zhongli"], note: "The benchmark Hu Tao team." },
        { name: "National", members: ["Xiangling", "Xingqiu", "Bennett", "Kazuha"], note: "His rain swords feed Xiangling's Vaporize." }
      ],
      tips: ["His rain swords follow normal attacks, so the on-fielder must auto-attack.", "The damage reduction is a real defensive layer — do not underestimate it.", "He is arguably the single most valuable 4★ in the game."]
    },
    {
      id: "chongyun", name: "Chongyun", rarity: 4, element: "Cryo", weapon: "Claymore", region: "Liyue", ver: "1.0", role: "Sub-DPS",
      blurb: "The exorcist of Liyue. His field converts melee attacks to Cryo, enabling Freeze and Shatter setups.",
      w: "Serpent Spine", wn: "Crit and stacking damage while shielded.",
      sets: [{ name: "Blizzard Strayer (4pc)", note: "Freeze teams: crit rate against frozen targets." }, { name: "Noblesse Oblige (4pc)", note: "Team ATK buff for a support build." }],
      teams: [
        { name: "Freeze", members: ["Chongyun", "Xingqiu", "Kaeya", "Kazuha"], note: "His field plus Hydro keeps enemies locked down." },
        { name: "Shatter", members: ["Chongyun", "Xingqiu", "Zhongli", "Bennett"], note: "Claymore hits shatter frozen enemies." }
      ],
      tips: ["His field converts the active character's attacks to Cryo — it can ruin a Physical DPS.", "Freeze plus a claymore is the Shatter combo.", "He is a support first; the field matters more than his own damage."]
    },
    {
      id: "bennett", name: "Bennett", rarity: 4, element: "Pyro", weapon: "Sword", region: "Mondstadt", ver: "1.0", role: "Support / Healer",
      blurb: "The unlucky adventurer who is secretly the best support in the game. A flat ATK buff, healing and Pyro application in one burst.",
      w: "Sapwood Blade", wn: "Free craftable with Energy Recharge and a leaf that buffs ATK.",
      alts: ["Favonius Sword — particles", "Aquila Favonia — if you want him to hit too"],
      sets: [{ name: "Noblesse Oblige (4pc)", note: "20% team ATK on top of his burst's flat ATK buff." }, { name: "Instructor (4pc)", note: "EM sharing for reaction teams." }],
      main: ["Sands: Energy Recharge", "Goblet: HP%", "Circlet: Healing Bonus"],
      sub: "Energy Recharge to 200%+ > HP% > CRIT for Favonius",
      er: "200%+ — his burst must be up every rotation, no exceptions.",
      teams: [
        { name: "National", members: ["Xiangling", "Xingqiu", "Bennett", "Kazuha"], note: "The core every account should have." },
        { name: "Any hypercarry", members: ["DPS", "Bennett", "Kazuha", "Flex"], note: "His circle is a flat attack buff and a heal at once." }
      ],
      tips: ["Only his burst's ATK buff matters — the healing is a bonus.", "The circle applies Pyro to you; that can be a hazard against Electro or Cryo.", "At C1 the ATK buff no longer requires you to stay above 70% HP."]
    },
    {
      id: "noelle", name: "Noelle", rarity: 4, element: "Geo", weapon: "Claymore", region: "Mondstadt", ver: "1.0", role: "Main DPS / Support",
      blurb: "The Maid of the Knights. A shielded claymore bruiser who heals the team with every swing and scales on DEF.",
      w: "Redhorn Stonethresher", wn: "DEF-to-damage scaling, made for her.",
      alts: ["Whiteblind — craftable DEF claymore, free and excellent", "Serpent Spine — crit option"],
      sets: [{ name: "Husk of Opulent Dreams (4pc)", note: "DEF and Geo damage; her best set." }, { name: "Gladiator's Finale (4pc)", note: "Normal-attack damage while farming." }],
      main: ["Sands: DEF%", "Goblet: Geo DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "DEF% > CRIT > Energy Recharge (she has no particles of her own)",
      er: "130–150% and a battery in the team; her burst needs help.",
      teams: [
        { name: "Mono Geo", members: ["Noelle", "Gorou", "Albedo", "Zhongli"], note: "Gorou's DEF buffs turn her into a real carry." },
        { name: "Solo sustain", members: ["Noelle", "Furina", "Yelan", "Kazuha"], note: "Furina's drain feeds her healing and damage." }
      ],
      tips: ["Her shield heals only while it is up — refresh it before the team takes damage.", "She needs a Geo battery; without particles her burst never comes back.", "At C6 she becomes a genuine main DPS."]
    },
    {
      id: "fischl", name: "Fischl", rarity: 4, element: "Electro", weapon: "Bow", region: "Mondstadt", ver: "1.0", role: "Sub-DPS",
      blurb: "The Prinzessin der Verurteilung. Oz fires continuously off-field, making her the best Electro sub-DPS in the game.",
      w: "The Stringless", wn: "Skill and burst damage plus EM for reaction teams.",
      alts: ["Elegy for the End — team EM and ATK buff", "Favonius Warbow — battery"],
      sets: [{ name: "Golden Troupe (4pc)", note: "Off-field skill damage — Oz scales with it." }, { name: "Thundering Fury (4pc)", note: "Reaction-focused alternative for Aggravate." }],
      main: ["Sands: ATK%", "Goblet: Electro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Elemental Mastery > Energy Recharge",
      er: "110–130% — Oz generates his own particles while he is out.",
      teams: [
        { name: "Aggravate", members: ["Keqing", "Fischl", "Nahida", "Kazuha"], note: "Oz triggers Aggravate on every tick." },
        { name: "Taser", members: ["Beidou", "Xingqiu", "Fischl", "Kazuha"], note: "Constant Electro-Charged and Oz damage." }
      ],
      tips: ["Re-summon Oz with the burst when the raven expires.", "Her A4 passive gives extra Electro damage on reactions — she scales with Aggravate.", "C6 turns Oz into a machine gun; it is one of the best 4★ constellations."]
    },
    {
      id: "sucrose", name: "Sucrose", rarity: 4, element: "Anemo", weapon: "Catalyst", region: "Mondstadt", ver: "1.0", role: "Support",
      blurb: "The alchemist of the Knights. Shares Elemental Mastery with the team and groups enemies — the budget Kazuha.",
      w: "Sacrificial Fragments", wn: "EM and a second skill cast for more particles.",
      alts: ["Thrilling Tales of Dragon Slayers — ATK buff for your DPS", "Mappa Mare — craftable EM catalyst"],
      sets: [{ name: "Viridescent Venerer (4pc)", note: "40% resistance shred; her main job." }, { name: "Instructor (4pc)", note: "Extra EM sharing on a budget." }],
      main: ["Sands: Elemental Mastery", "Goblet: Elemental Mastery", "Circlet: Elemental Mastery"],
      sub: "Elemental Mastery > Energy Recharge to 180% > CRIT only for Favonius",
      er: "160–180% so her burst groups on every rotation.",
      teams: [
        { name: "Reaction soup", members: ["Hu Tao", "Xingqiu", "Sucrose", "Bennett"], note: "EM share plus VV shred." },
        { name: "Freeze budget", members: ["Ayaka", "Mona", "Sucrose", "Diona"], note: "Grouping and shred without a 5★ Anemo." }
      ],
      tips: ["Her EM share needs a Swirl — apply an element before casting.", "C1 gives an extra skill charge, which fixes her particle problems.", "Against bosses she is a VV carrier; her grouping does not lift them."]
    },

    /* ---------------- 1.1 ---------------- */
    {
      id: "xinyan", name: "Xinyan", rarity: 4, element: "Pyro", weapon: "Claymore", region: "Liyue", ver: "1.1", role: "Sub-DPS",
      blurb: "The rock star of Liyue. A physical claymore DPS whose shield buffs physical damage.",
      w: "Serpent Spine", wn: "Crit and stacking damage behind her own shield.",
      sets: [{ name: "Pale Flame (4pc)", note: "Physical damage and ATK stacks." }, { name: "Bloodstained Chivalry (4pc)", note: "Physical option for a pure normal-attack build." }],
      teams: [
        { name: "Physical", members: ["Xinyan", "Fischl", "Rosaria", "Bennett"], note: "Superconduct lowers physical resistance." },
        { name: "Shield support", members: ["Physical DPS", "Xinyan", "Fischl", "Diona"], note: "Her shield buffs physical damage for the team." }
      ],
      tips: ["Her shield's level depends on how many enemies the skill hits.", "She is a physical enabler first, damage second.", "At C4 her shield also shreds physical resistance."]
    },
    {
      id: "diona", name: "Diona", rarity: 4, element: "Cryo", weapon: "Bow", region: "Mondstadt", ver: "1.1", role: "Support / Shielder",
      blurb: "The Cat's Tail bartender. A Cryo shield plus healing and a burst field that applies Cryo — the Freeze teams' bodyguard.",
      w: "Sacrificial Bow", wn: "Skill reset means near-permanent shield uptime.",
      sets: [{ name: "Noblesse Oblige (4pc)", note: "Team ATK buff plus a sturdier shield." }, { name: "Tenacity of the Millelith (4pc)", note: "HP shield and team ATK." }],
      main: ["Sands: HP%", "Goblet: HP%", "Circlet: HP%"],
      sub: "HP% > Energy Recharge > CRIT for Favonius",
      er: "160–180% so the burst heal is available.",
      teams: [
        { name: "Morgana Freeze", members: ["Ganyu", "Venti", "Mona", "Diona"], note: "Shield, heal and Cryo resonance in one slot." },
        { name: "Ayaka Freeze", members: ["Ayaka", "Kazuha", "Kokomi", "Diona"], note: "Comfort version with two defensive layers." }
      ],
      tips: ["Her shield is strongest when held, not tapped.", "She applies Cryo slowly, so do not expect her to enable Freeze alone.", "Cryo resonance gives 15% crit against frozen enemies — she is the enabler."]
    },
    {
      id: "childe", name: "Tartaglia", rarity: 5, element: "Hydro", weapon: "Bow", region: "Snezhnaya", ver: "1.1", role: "Main DPS",
      blurb: "The Eleventh Harbinger, Childe. Swaps between bow and Hydro blades and enables the famous International team.",
      w: "Polar Star", wn: "Crit and stacking ATK/skill damage — his signature.",
      alts: ["Aqua Simulacra — crit damage", "The Viridescent Hunt — battle pass grouping"],
      sets: [{ name: "Heart of Depth (4pc)", note: "Hydro damage and normal-attack bonus." }, { name: "Nymph's Dream (4pc)", note: "Stronger if you can keep the stacks up." }],
      main: ["Sands: ATK%", "Goblet: Hydro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Elemental Mastery > Energy Recharge",
      er: "110–130% — his burst is a nuke, not a requirement.",
      teams: [
        { name: "International", members: ["Childe", "Xiangling", "Bennett", "Kazuha"], note: "The single most famous team in Genshin history." },
        { name: "Hyperbloom driver", members: ["Childe", "Nahida", "Raiden Shogun", "Zhongli"], note: "His fast Hydro feeds cores for Raiden to trigger." }
      ],
      tips: ["Do not stay in melee stance too long — the cooldown scales with time spent.", "His riptide spreads on death, which is what makes AoE fights trivial.", "He is a driver: the team's damage comes from Xiangling or reactions."]
    },

    /* ---------------- 1.2 ---------------- */
    {
      id: "albedo", name: "Albedo", rarity: 5, element: "Geo", weapon: "Sword", region: "Mondstadt", ver: "1.2", role: "Sub-DPS",
      blurb: "The Chief Alchemist of the Knights. Off-field Geo damage from his solar isotoma and a free EM buff for the team.",
      w: "Cinnabar Spindle", wn: "A free event sword that turns his DEF into damage.",
      sets: [{ name: "Husk of Opulent Dreams (4pc)", note: "DEF and Geo damage; his best set." }, { name: "Golden Troupe (4pc)", note: "Off-field skill damage alternative." }],
      main: ["Sands: DEF%", "Goblet: Geo DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "DEF% > CRIT > Energy Recharge",
      er: "110–130% — his skill does the work, not the burst.",
      teams: [
        { name: "Double Geo", members: ["Hu Tao", "Zhongli", "Albedo", "Yelan"], note: "Geo resonance plus free off-field damage." },
        { name: "Mono Geo", members: ["Itto", "Gorou", "Albedo", "Zhongli"], note: "Off-field Geo damage for the Geo carry." }
      ],
      tips: ["Place the isotoma under the fight, not under yourself.", "His burst gives the team 125 EM — cast it before reactions start.", "He is the original off-field Geo unit and still the cheapest."]
    },

    /* ---------------- 1.3 ---------------- */
    {
      id: "xiao", name: "Xiao", rarity: 5, element: "Anemo", weapon: "Polearm", region: "Liyue", ver: "1.3", role: "Main DPS",
      blurb: "The Vigilant Yaksha. A plunge-attack hypercarry who trades HP for enormous AoE damage.",
      w: "Staff of Homa", wn: "Crit damage plus an ATK bonus at low HP, which his burst already pushes him toward.",
      alts: ["Deathmatch — battle-pass crit rate", "Calamity Queller — ATK stacking"],
      sets: [{ name: "Vermillion Hereafter (4pc)", note: "ATK stacks while his burst drains HP — made for him." }, { name: "Marechaussee Hunter (4pc)", note: "Crit rate from HP changes, a strong modern option." }],
      main: ["Sands: ATK%", "Goblet: Anemo DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Energy Recharge (he needs a battery, not ER rolls)",
      er: "120–140% with an Anemo battery; without one he cannot burst reliably.",
      teams: [
        { name: "Xiao hypercarry", members: ["Xiao", "Faruzan", "Bennett", "Zhongli"], note: "Faruzan's Anemo shred plus Bennett's ATK is his ceiling." },
        { name: "Plunge core", members: ["Xiao", "Xianyun", "Furina", "Zhongli"], note: "Xianyun buffs plunge damage directly." }
      ],
      tips: ["Plunge attacks are his damage — jump then plunge, not normal attacks.", "His burst drains HP; a healer is mandatory, and Bennett doubles as a buffer.", "Faruzan is close to mandatory at C0 for his damage."]
    },

    /* ---------------- 1.4 ---------------- */
    {
      id: "rosaria", name: "Rosaria", rarity: 4, element: "Cryo", weapon: "Polearm", region: "Mondstadt", ver: "1.4", role: "Sub-DPS",
      blurb: "The Sister of the Church of Favonius. Off-field Cryo, a crit-rate share and a teleport behind the target.",
      w: "Favonius Lance", wn: "Particles for the team and the crit rate to trigger them.",
      sets: [{ name: "Blizzard Strayer (4pc)", note: "Freeze teams: crit rate against frozen enemies." }, { name: "Emblem of Severed Fate (4pc)", note: "Burst damage and ER." }],
      teams: [
        { name: "Freeze", members: ["Ayaka", "Rosaria", "Kokomi", "Kazuha"], note: "Two Cryo appliers plus crit-rate sharing." },
        { name: "Physical support", members: ["Eula", "Rosaria", "Fischl", "Zhongli"], note: "Cryo application for Superconduct." }
      ],
      tips: ["Her A4 shares 15% of her crit rate with the team — build crit even as a support.", "Her burst follows her position; place it before swapping.", "She is Eula's best battery and Cryo applier."]
    },

    /* ---------------- 1.5 ---------------- */
    {
      id: "eula", name: "Eula", rarity: 5, element: "Cryo", weapon: "Claymore", region: "Mondstadt", ver: "1.5", role: "Main DPS",
      blurb: "The Spindrift Knight. A physical claymore DPS whose burst stores damage and detonates it in one huge hit.",
      w: "Song of Broken Pines", wn: "Physical damage and attack-speed stacking for her burst window.",
      alts: ["Serpent Spine — crit and stacking damage", "Wolf's Gravestone — raw ATK"],
      sets: [{ name: "Pale Flame (4pc)", note: "Physical damage and ATK stacks — her set." }, { name: "Bloodstained Chivalry 2pc + Pale Flame 2pc", note: "Simpler 50% physical bonus." }],
      sub: "CRIT > ATK% > Energy Recharge (she needs a battery)",
      er: "130–150% with a Cryo battery; her burst costs 80.",
      teams: [
        { name: "Eula hypercarry", members: ["Eula", "Raiden Shogun", "Rosaria", "Zhongli"], note: "Battery, superconduct and a shield for the detonation." },
        { name: "Mika support", members: ["Eula", "Mika", "Fischl", "Zhongli"], note: "Mika's physical buffs and healing are built for her." }
      ],
      tips: ["Her burst stores damage from hits during the window — count the stacks, then detonate.", "Superconduct is mandatory; without it her physical damage falls off a cliff.", "Missing the detonation is the classic Eula mistake — track the timer."]
    },
    {
      id: "yanfei", name: "Yanfei", rarity: 4, element: "Pyro", weapon: "Catalyst", region: "Liyue", ver: "1.5", role: "Main DPS",
      blurb: "The legal advisor of Liyue. A charged-attack Pyro catalyst who stacks scarlet seals for big, easy damage.",
      w: "The Widsith", wn: "Random buffs, all of which she can use.",
      sets: [{ name: "Crimson Witch of Flames (4pc)", note: "Reaction damage for Vaporize." }, { name: "Wanderer's Troupe (4pc)", note: "Charged-attack damage alternative." }],
      teams: [
        { name: "Vaporize", members: ["Yanfei", "Xingqiu", "Bennett", "Zhongli"], note: "Her charged attacks vaporize every hit." },
        { name: "Overload", members: ["Yanfei", "Chevreuse", "Fischl", "Bennett"], note: "Cheap overload core with a strong buffer." }
      ],
      tips: ["Collect three scarlet seals, then charged-attack — that is the whole kit.", "She is squishy and stamina-hungry: a shield helps more than a healer.", "At C4 her burst gives a shield, which fixes her biggest weakness."]
    },

    /* ---------------- 2.0 ---------------- */
    {
      id: "yoimiya", name: "Yoimiya", rarity: 5, element: "Pyro", weapon: "Bow", region: "Inazuma", ver: "2.0", role: "Main DPS",
      blurb: "The Queen of the Summer Festival. A single-target normal-attack Pyro DPS who is the easiest Vaporize carry to play.",
      w: "Thundering Pulse", wn: "Crit damage and normal-attack damage — exactly her damage source.",
      alts: ["Rust — 4★ normal-attack bow, very close", "Hamayumi — craftable alternative"],
      sets: [{ name: "Shimenawa's Reminiscence (4pc)", note: "Normal-attack damage if you can spare the Energy." }, { name: "Echoes of an Offering (4pc)", note: "Normal-attack alternative if your ping is good." }],
      main: ["Sands: ATK%", "Goblet: Pyro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Elemental Mastery > Energy Recharge",
      er: "110–130% — her burst is a bonus, not the plan.",
      teams: [
        { name: "Vaporize", members: ["Yoimiya", "Xingqiu", "Yelan", "Zhongli"], note: "The standard: two Hydro appliers and a shield." },
        { name: "Overload", members: ["Yoimiya", "Chevreuse", "Fischl", "Bennett"], note: "Overload damage plus a cheap support core." }
      ],
      tips: ["Her damage is normal attacks during the skill — do not cancel the string early.", "She has no AoE; she is a single-target specialist by design.", "A shield is worth more than a healer because interruption resets her attack string."]
    },
    {
      id: "sayu", name: "Sayu", rarity: 4, element: "Anemo", weapon: "Claymore", region: "Inazuma", ver: "2.0", role: "Support / Healer",
      blurb: "The ninja who would rather sleep. Rolls into enemies to Swirl and heals the team while travelling fast.",
      w: "Favonius Greatsword", wn: "Team particles; her burst is the heal.",
      sets: [{ name: "Viridescent Venerer (4pc)", note: "Swirl shred plus her healing." }, { name: "Ocean-Hued Clam (4pc)", note: "Healing converted to damage." }],
      main: ["Sands: Energy Recharge", "Goblet: Elemental Mastery", "Circlet: Healing Bonus"],
      teams: [
        { name: "Travel + shred", members: ["Any DPS", "Sayu", "Bennett", "Flex"], note: "Fast overworld movement with real VV shred." },
        { name: "Budget Anemo", members: ["Ayaka", "Sayu", "Mona", "Diona"], note: "Grouping and healing in one slot." }
      ],
      tips: ["Hold the skill to roll longer and absorb an element for the Swirl.", "Her burst heals over time and damages — a rare dual-purpose field.", "She is the best overworld travel character in the game."]
    },

    /* ---------------- 2.1 ---------------- */
    {
      id: "kokomi", name: "Sangonomiya Kokomi", rarity: 5, element: "Hydro", weapon: "Catalyst", region: "Inazuma", ver: "2.1", role: "Support / Healer",
      blurb: "The Divine Priestess. Constant Hydro application and the strongest sustained healing in the game.",
      w: "Everlasting Moonglow", wn: "HP and healing converted into damage on her normal attacks.",
      alts: ["Prototype Amber — craftable HP catalyst, free", "Thrilling Tales — pure support"],
      sets: [{ name: "Ocean-Hued Clam (4pc)", note: "Turns her huge healing into real AoE damage." }, { name: "Tenacity of the Millelith (4pc)", note: "Team ATK and a bigger HP pool." }],
      main: ["Sands: HP%", "Goblet: HP% (Hydro DMG only if she is on field)", "Circlet: Healing Bonus"],
      sub: "HP% > Energy Recharge > CRIT is wasted on her (she cannot crit while healing)",
      er: "160–180% so her jellyfish and burst stay up.",
      teams: [
        { name: "Premium Freeze", members: ["Ayaka", "Kazuha", "Kokomi", "Shenhe"], note: "Permanent freeze plus a healer that applies Hydro." },
        { name: "Bloom", members: ["Nilou", "Kokomi", "Nahida", "Collei"], note: "Her Hydro application feeds Bountiful Cores." }
      ],
      tips: ["Her healing scales on HP and she cannot crit during it — do not build crit.", "Place the jellyfish near the fight; it reapplies Hydro for 12s.", "In Freeze teams she is the Hydro applier and the healer at once."]
    },
    {
      id: "sara", name: "Kujou Sara", rarity: 4, element: "Electro", weapon: "Bow", region: "Inazuma", ver: "2.1", role: "Support",
      blurb: "The Tengu General. An ATK buff delivered by her skill, timed for Raiden's burst window.",
      w: "Elegy for the End", wn: "Team ATK and EM buff after her burst.",
      sets: [{ name: "Emblem of Severed Fate (4pc)", note: "Burst damage and Energy Recharge." }, { name: "Noblesse Oblige (4pc)", note: "Team ATK buff on top of her own." }],
      main: ["Sands: Energy Recharge", "Goblet: Electro DMG", "Circlet: CRIT Rate"],
      er: "200%+ — her buff is tied to her burst.",
      teams: [
        { name: "Raiden hypercarry", members: ["Raiden Shogun", "Sara", "Bennett", "Kazuha"], note: "Her ATK buff lands exactly on the burst window." },
        { name: "Electro quick-swap", members: ["Yae Miko", "Sara", "Kazuha", "Kokomi"], note: "Buff the Electro sub-DPS instead." }
      ],
      tips: ["At C6 her buff also adds 60% Electro crit damage — a huge jump.", "Her buff is short; cast it immediately before the burst, not early.", "She needs her burst up to buff, so ER matters more than damage."]
    },
    {
      id: "aloy", name: "Aloy", rarity: 5, element: "Cryo", weapon: "Bow", region: "Other", ver: "2.1", role: "Main DPS",
      blurb: "The Nora huntress from Horizon Zero Dawn. A Cryo bow DPS with bombs and a cooldown-driven playstyle. Event-exclusive.",
      w: "Thundering Pulse", wn: "Normal-attack and crit damage for her infused arrows.",
      sets: [{ name: "Blizzard Strayer (4pc)", note: "Freeze teams: free crit against frozen targets." }, { name: "Wanderer's Troupe (4pc)", note: "Charged-shot option." }],
      teams: [
        { name: "Freeze", members: ["Aloy", "Kokomi", "Kazuha", "Shenhe"], note: "Cryo infusion plus permanent freeze." },
        { name: "Budget Cryo", members: ["Aloy", "Diona", "Xingqiu", "Sucrose"], note: "A freebie-friendly freeze setup." }
      ],
      tips: ["Her coil stacks build on hits — the skill converts them into bombs.", "She was a one-time collaboration reward; no constellations exist.", "She is a collector's character more than a meta pick."]
    },

    /* ---------------- 2.2 ---------------- */
    {
      id: "thoma", name: "Thoma", rarity: 4, element: "Pyro", weapon: "Polearm", region: "Inazuma", ver: "2.2", role: "Support / Shielder",
      blurb: "The Kamisato housekeeper. A Pyro shield that refreshes on normal attacks, plus interrupt resistance.",
      w: "Favonius Lance", wn: "Particles to keep his shield cycling.",
      sets: [{ name: "Tenacity of the Millelith (4pc)", note: "HP shield and team ATK buff." }, { name: "Noblesse Oblige (4pc)", note: "Team ATK if someone else holds Tenacity." }],
      main: ["Sands: HP%", "Goblet: HP%", "Circlet: HP%"],
      sub: "HP% > Energy Recharge > CRIT for Favonius",
      er: "180%+ — his shield refresh depends on the burst.",
      teams: [
        { name: "Hu Tao shield", members: ["Hu Tao", "Thoma", "Yelan", "Xingqiu"], note: "Pyro resonance plus a shield that refreshes on her attacks." },
        { name: "Yoimiya support", members: ["Yoimiya", "Thoma", "Yelan", "Bennett"], note: "Interrupt resistance for her attack string." }
      ],
      tips: ["His shield refreshes when the active character normal-attacks — auto-attack to keep it alive.", "At C6 he adds normal-attack damage for the team.", "He is a Pyro shielder, not a damage dealer."]
    },

    /* ---------------- 2.3 ---------------- */
    {
      id: "gorou", name: "Gorou", rarity: 4, element: "Geo", weapon: "Bow", region: "Inazuma", ver: "2.3", role: "Support",
      blurb: "The Watatsumi general. The dedicated Geo team buffer: DEF, Geo damage and resistance to interruption.",
      w: "Favonius Warbow", wn: "Particles so his buff field is always up.",
      sets: [{ name: "Husk of Opulent Dreams (4pc)", note: "DEF and Geo damage; his buffs scale with DEF." }, { name: "Exile (4pc)", note: "Energy for the team on a budget." }],
      main: ["Sands: DEF%", "Goblet: DEF%", "Circlet: DEF% or CRIT Rate"],
      sub: "DEF% > Energy Recharge > CRIT for Favonius",
      er: "180–200% so his field never drops.",
      teams: [
        { name: "Mono Geo", members: ["Itto", "Gorou", "Albedo", "Zhongli"], note: "The full Geo team; Gorou is the engine." },
        { name: "Noelle carry", members: ["Noelle", "Gorou", "Yun Jin", "Zhongli"], note: "DEF buffs feed Noelle's damage and shield." }
      ],
      tips: ["His buff needs three Geo characters for the maximum level — build the team around it.", "He does almost no damage; his value is entirely the field.", "C4 gives healing, which frees a defensive slot."]
    },
    {
      id: "itto", name: "Arataki Itto", rarity: 5, element: "Geo", weapon: "Claymore", region: "Inazuma", ver: "2.3", role: "Main DPS",
      blurb: "The one and only Arataki Itto. A DEF-scaling Geo claymore carry who throws charged attacks and a bull.",
      w: "Redhorn Stonethresher", wn: "DEF-to-damage conversion with crit damage — his signature.",
      alts: ["Serpent Spine — battle-pass option", "Whiteblind — free craftable DEF claymore"],
      sets: [{ name: "Husk of Opulent Dreams (4pc)", note: "DEF and Geo damage; his set." }, { name: "Golden Troupe (4pc)", note: "Off-field option if you play him as a burst unit." }],
      main: ["Sands: DEF%", "Goblet: Geo DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > DEF% > Energy Recharge",
      er: "120–140% with Gorou batterying him.",
      teams: [
        { name: "Mono Geo", members: ["Itto", "Gorou", "Albedo", "Zhongli"], note: "The definitive Geo team." },
        { name: "Geo + Furina", members: ["Itto", "Gorou", "Furina", "Zhongli"], note: "Furina's damage bonus on top of Gorou's DEF." }
      ],
      tips: ["His charged attacks consume Superlative Superstrength stacks — build them with normal attacks.", "Gorou is mandatory for his damage ceiling.", "His burst converts DEF into ATK, so DEF% is his attack stat."]
    },

    /* ---------------- 2.4 ---------------- */
    {
      id: "shenhe", name: "Shenhe", rarity: 5, element: "Cryo", weapon: "Polearm", region: "Liyue", ver: "2.4", role: "Support",
      blurb: "The disciple of the adepti. Adds flat Cryo damage to every Cryo hit and shreds Cryo resistance.",
      w: "Calamity Queller", wn: "ATK stacking plus a damage bonus that helps her buffs.",
      alts: ["Favonius Lance — particles", "Vortex Vanquisher — ATK"],
      sets: [{ name: "Noblesse Oblige (4pc)", note: "Team ATK buff on top of her own." }, { name: "Blizzard Strayer 2pc + Gladiator 2pc", note: "ATK-only stat stick build." }],
      main: ["Sands: ATK%", "Goblet: ATK%", "Circlet: ATK%"],
      sub: "ATK% > Energy Recharge (she needs 180%+ to burst)",
      er: "180%+ — her buff comes from the burst.",
      teams: [
        { name: "Premium Freeze", members: ["Ayaka", "Kazuha", "Kokomi", "Shenhe"], note: "The best Freeze team in the game." },
        { name: "Wriothesley Freeze", members: ["Wriothesley", "Shenhe", "Furina", "Charlotte"], note: "Her quills buff every one of his punches." }
      ],
      tips: ["Her quills are consumed per hit — they favour many small Cryo hits.", "Build pure ATK; her own damage is irrelevant.", "C1 gives a second skill charge and smooths her rotation."]
    },
    {
      id: "yunjin", name: "Yun Jin", rarity: 4, element: "Geo", weapon: "Polearm", region: "Liyue", ver: "2.4", role: "Support",
      blurb: "The director of the Heyu Tea House. Buffs normal-attack damage based on DEF — the physical DPS's best friend.",
      w: "Favonius Lance", wn: "Particles to keep her burst up.",
      sets: [{ name: "Husk of Opulent Dreams (4pc)", note: "DEF and Geo damage; her buff scales with DEF." }, { name: "Noblesse Oblige (4pc)", note: "Team ATK alternative." }],
      main: ["Sands: DEF%", "Goblet: DEF%", "Circlet: DEF%"],
      sub: "DEF% > Energy Recharge > CRIT for Favonius",
      er: "200%+ — the buff is tied to the burst.",
      teams: [
        { name: "Yoimiya support", members: ["Yoimiya", "Yun Jin", "Yelan", "Zhongli"], note: "Flat normal-attack damage for every arrow." },
        { name: "Physical Eula", members: ["Eula", "Yun Jin", "Raiden Shogun", "Zhongli"], note: "Her buff applies to claymore swings." }
      ],
      tips: ["Her buff only applies to normal attacks — not charged or plunge.", "The buff scales on DEF, so DEF% everywhere is correct.", "She needs a battery; her own particles are weak."]
    },

    /* ---------------- 2.5 ---------------- */
    {
      id: "yae-miko", name: "Yae Miko", rarity: 5, element: "Electro", weapon: "Catalyst", region: "Inazuma", ver: "2.5", role: "Sub-DPS",
      blurb: "The Guuji of the Grand Narukami Shrine. Places three turrets that zap on their own — pure off-field Electro.",
      w: "Kagura's Verity", wn: "Skill damage stacks; built for her turret playstyle.",
      alts: ["The Widsith — budget damage", "Sacrificial Fragments — faster turret placement"],
      sets: [{ name: "Golden Troupe (4pc)", note: "Off-field skill damage; her best modern set." }, { name: "Thundering Fury (4pc)", note: "Reaction option for Aggravate." }],
      main: ["Sands: ATK% (EM for Aggravate)", "Goblet: Electro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Elemental Mastery > Energy Recharge",
      er: "130–150% so her burst is available when you want it.",
      teams: [
        { name: "Aggravate", members: ["Yae Miko", "Nahida", "Fischl", "Kazuha"], note: "Turret hits aggravate constantly." },
        { name: "Raiden duo", members: ["Raiden Shogun", "Yae Miko", "Bennett", "Kazuha"], note: "Two Electro damage sources with a shared battery." }
      ],
      tips: ["Three turrets, then swap — she is not meant to stay on field.", "Her burst consumes the turrets for a big hit; re-place them after.", "At C2 the turrets reach further and hit harder, a big quality-of-life jump."]
    },

    /* ---------------- 2.6 ---------------- */
    {
      id: "kamisato-ayato", name: "Kamisato Ayato", rarity: 5, element: "Hydro", weapon: "Sword", region: "Inazuma", ver: "2.6", role: "Main DPS",
      blurb: "The head of the Kamisato Clan. A Hydro sword carry whose skill turns normal attacks into fast water slashes.",
      w: "Haran Geppaku Futsu", wn: "Hydro damage and normal-attack bonus — his signature.",
      alts: ["The Black Sword — crit and healing", "Amenoma Kageuchi — craftable ER"],
      sets: [{ name: "Heart of Depth (4pc)", note: "Hydro damage and normal-attack bonus." }, { name: "Nymph's Dream (4pc)", note: "Higher ceiling with stack management." }],
      main: ["Sands: ATK%", "Goblet: Hydro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > HP% > ATK% > Energy Recharge (his skill scales on HP)",
      er: "110–130% — his burst is cheap.",
      teams: [
        { name: "Hyperbloom driver", members: ["Ayato", "Nahida", "Kuki Shinobu", "Zhongli"], note: "Fast Hydro application feeds constant cores." },
        { name: "Freeze", members: ["Ayato", "Ayaka", "Kazuha", "Kokomi"], note: "Double Hydro with permanent freeze." }
      ],
      tips: ["His skill's water illusions scale on HP — HP% is not wasted on him.", "He is a driver: he applies Hydro fast and lets reactions do the damage.", "His burst buffs normal-attack damage for the whole team."]
    },

    /* ---------------- 2.7 ---------------- */
    {
      id: "kuki-shinobu", name: "Kuki Shinobu", rarity: 4, element: "Electro", weapon: "Sword", region: "Inazuma", ver: "2.7", role: "Support / Healer",
      blurb: "The Arataki Gang's deputy. A healing ring that triggers Hyperbloom — the cheapest Hyperbloom engine in the game.",
      w: "Xiphos' Moonlight", wn: "EM and Energy Recharge for the team.",
      alts: ["Iron Sting — free EM sword", "Favonius Sword — particles"],
      sets: [{ name: "Gilded Dreams (4pc)", note: "Full EM for Hyperbloom triggering." }, { name: "Flower of Paradise Lost (4pc)", note: "Hyperbloom damage bonus." }],
      main: ["Sands: Elemental Mastery", "Goblet: Elemental Mastery", "Circlet: Elemental Mastery"],
      sub: "Elemental Mastery > HP% > Energy Recharge",
      er: "160–180% so the ring is always down.",
      teams: [
        { name: "Hyperbloom", members: ["Nahida", "Yelan", "Kuki Shinobu", "Zhongli"], note: "The cheapest S-tier team in the game." },
        { name: "Aggravate", members: ["Alhaitham", "Nahida", "Kuki Shinobu", "Yae Miko"], note: "Healing plus constant Electro for Aggravate." }
      ],
      tips: ["Full EM is correct: she triggers Hyperbloom and heals at the same time.", "Her ring follows you — stay near the cores you want to detonate.", "She is the best 4★ support added since launch."]
    },

    /* ---------------- 2.8 ---------------- */
    {
      id: "heizou", name: "Shikanoin Heizou", rarity: 4, element: "Anemo", weapon: "Catalyst", region: "Inazuma", ver: "2.8", role: "Main DPS",
      blurb: "The detective of the Tenryou Commission. A melee Anemo catalyst who punches, kicks and swirls.",
      w: "The Widsith", wn: "Random buffs, all usable by a burst-heavy brawler.",
      sets: [{ name: "Viridescent Venerer (4pc)", note: "Swirl shred plus his own damage." }, { name: "Desert Pavilion Chronicle (4pc)", note: "Normal-attack damage alternative." }],
      teams: [
        { name: "Swirl driver", members: ["Heizou", "Xiangling", "Xingqiu", "Bennett"], note: "Swirls everything while punching." },
        { name: "Aggravate", members: ["Heizou", "Nahida", "Fischl", "Kuki Shinobu"], note: "Dendro turns his Swirls into Aggravate setups." }
      ],
      tips: ["Stack declension with normal attacks, then use the skill for a big hit.", "He is a rare Anemo on-field DPS — VV works on him directly.", "At C6 his crit rate and damage jump substantially."]
    },

    /* ---------------- 3.0 ---------------- */
    {
      id: "tighnari", name: "Tighnari", rarity: 5, element: "Dendro", weapon: "Bow", region: "Sumeru", ver: "3.0", role: "Main DPS",
      blurb: "The Forest Watcher. A charged-shot Dendro DPS for Spread teams — quick, safe and easy to play.",
      w: "Hunter's Path", wn: "Charged-shot damage plus EM-to-ATK conversion; his signature.",
      alts: ["Amos' Bow — charged-shot damage", "Slingshot — a 3★ that genuinely works with Spread"],
      sets: [{ name: "Wanderer's Troupe (4pc)", note: "Charged-shot damage plus EM for Spread." }, { name: "Gilded Dreams (4pc)", note: "EM-heavy alternative." }],
      main: ["Sands: Elemental Mastery", "Goblet: Dendro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > Elemental Mastery > ATK% > Energy Recharge",
      er: "110–130% — his burst is a bonus.",
      teams: [
        { name: "Spread", members: ["Tighnari", "Nahida", "Yae Miko", "Zhongli"], note: "The standard Spread core." },
        { name: "Quick swap", members: ["Tighnari", "Fischl", "Nahida", "Kazuha"], note: "Fast rotations; his skill refunds its own cooldown." }
      ],
      tips: ["Aim at the ground near an enemy — his arrows split and the cluster hits.", "His skill applies Dendro and reduces its own cooldown when it hits.", "He is the best starter Dendro character and still holds up."]
    },
    {
      id: "collei", name: "Collei", rarity: 4, element: "Dendro", weapon: "Bow", region: "Sumeru", ver: "3.0", role: "Sub-DPS",
      blurb: "The trainee Forest Ranger. Accessible off-field Dendro for Bloom and Aggravate teams.",
      w: "Elegy for the End", wn: "Team EM and ATK buff after her burst.",
      sets: [{ name: "Deepwood Memories (4pc)", note: "Dendro shred — her main contribution." }, { name: "Gilded Dreams (4pc)", note: "Personal damage alternative." }],
      teams: [
        { name: "Bloom", members: ["Nilou", "Kokomi", "Nahida", "Collei"], note: "Cheap Dendro application for Bountiful Cores." },
        { name: "Aggravate", members: ["Cyno", "Collei", "Fischl", "Kazuha"], note: "Dendro application between Cyno's windows." }
      ],
      tips: ["Her boomerang applies Dendro twice on the way out and back.", "Deepwood is worth more than her damage — let her carry it.", "She is a free character from Sumeru's story and a fine Deepwood holder."]
    },
    {
      id: "dori", name: "Dori", rarity: 4, element: "Electro", weapon: "Claymore", region: "Sumeru", ver: "3.0", role: "Support / Healer",
      blurb: "The merchant of the Grand Bazaar. Electro healing plus Energy regeneration for the team.",
      w: "Sacrificial Greatsword", wn: "Skill reset for more healing and particles.",
      sets: [{ name: "Ocean-Hued Clam (4pc)", note: "Healing converted into damage." }, { name: "Emblem of Severed Fate (4pc)", note: "Burst uptime." }],
      main: ["Sands: Energy Recharge", "Goblet: HP%", "Circlet: Healing Bonus"],
      teams: [
        { name: "Electro battery", members: ["Cyno", "Dori", "Nahida", "Zhongli"], note: "Her burst regenerates Energy for the team." },
        { name: "Comfort healer", members: ["Any DPS", "Dori", "Kazuha", "Flex"], note: "Healing plus Energy in one slot." }
      ],
      tips: ["Her burst tethers to the active character and regenerates Energy.", "She is a battery first; do not build her for damage.", "The tether only works within range — stay close."]
    },

    /* ---------------- 3.1 ---------------- */
    {
      id: "cyno", name: "Cyno", rarity: 5, element: "Electro", weapon: "Polearm", region: "Sumeru", ver: "3.1", role: "Main DPS",
      blurb: "The General Mahamatra. A burst-mode Electro polearm carry who wants a long, uninterrupted field window.",
      w: "Staff of the Scarlet Sands", wn: "EM-to-ATK conversion with crit — built for his burst.",
      alts: ["Deathmatch — crit rate", "White Tassel — the cheap answer"],
      sets: [{ name: "Gilded Dreams (4pc)", note: "EM and ATK for Aggravate." }, { name: "Thundering Fury (4pc)", note: "Reaction damage and cooldown reduction." }],
      main: ["Sands: Elemental Mastery", "Goblet: Electro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > Elemental Mastery > ATK% > Energy Recharge",
      er: "130–150% — his burst costs a lot and he has no off-field particles.",
      teams: [
        { name: "Aggravate", members: ["Cyno", "Nahida", "Fischl", "Zhongli"], note: "Long Dendro uptime to match his burst window." },
        { name: "Quickbloom", members: ["Cyno", "Nahida", "Yelan", "Kuki Shinobu"], note: "Hydro keeps some cores alive while he aggravates." }
      ],
      tips: ["His burst must not be interrupted — a shield is worth a support slot.", "Nahida is his best partner because her mark outlasts his window.", "Do not swap out mid-burst; the damage is all inside it."]
    },
    {
      id: "nilou", name: "Nilou", rarity: 5, element: "Hydro", weapon: "Sword", region: "Sumeru", ver: "3.1", role: "Support",
      blurb: "The dancer of the Zubayr Theater. Converts Bloom into Bountiful Cores — a team archetype in one character.",
      w: "Key of Khaj-Nisut", wn: "HP stacking, which is exactly what her Bloom buff scales on.",
      alts: ["Xiphos' Moonlight — EM and ER", "Favonius Sword — particles"],
      sets: [{ name: "Tenacity of the Millelith 2pc + Vourukasha's Glow 2pc", note: "Pure HP% stacking — her buff only counts HP." }, { name: "Vourukasha's Glow (4pc)", note: "HP and healing if you want her sturdier." }],
      main: ["Sands: HP%", "Goblet: HP%", "Circlet: HP%"],
      sub: "HP% > Energy Recharge; ignore CRIT entirely",
      er: "160–180% so her aura is always active.",
      teams: [
        { name: "Nilou Bloom", members: ["Nilou", "Nahida", "Kokomi", "Collei"], note: "The Bountiful Core team — only Hydro and Dendro allowed." },
        { name: "Budget Bloom", members: ["Nilou", "Barbara", "Dendro Traveler", "Collei"], note: "Free-to-play version with the same core rule." }
      ],
      tips: ["Her team must contain only Hydro and Dendro — any other element disables Bountiful Cores.", "Stack HP and nothing else: the buff is a flat HP conversion.", "The cores explode fast and hurt you too; bring a healer."]
    },
    {
      id: "candace", name: "Candace", rarity: 4, element: "Hydro", weapon: "Polearm", region: "Sumeru", ver: "3.1", role: "Support",
      blurb: "The guardian of Aaru Village. Turns normal attacks into Hydro and buffs elemental normal-attack damage.",
      w: "Favonius Lance", wn: "Particles for the team.",
      sets: [{ name: "Noblesse Oblige (4pc)", note: "Team ATK buff after her burst." }, { name: "Tenacity of the Millelith (4pc)", note: "HP and team ATK." }],
      main: ["Sands: HP%", "Goblet: HP%", "Circlet: HP%"],
      teams: [
        { name: "Hydro normal attacks", members: ["Candace", "Ayato", "Nahida", "Kazuha"], note: "Her burst buffs elemental normal-attack damage." },
        { name: "Freeze support", members: ["Ayaka", "Candace", "Kazuha", "Diona"], note: "Hydro application and a normal-attack buff." }
      ],
      tips: ["Her burst only buffs normal attacks of the matching element — check your DPS.", "Build HP: her buff and shield scale on it.", "C6 adds Hydro damage to normal attacks, her best constellation."]
    },

    /* ---------------- 3.2 ---------------- */
    {
      id: "layla", name: "Layla", rarity: 4, element: "Cryo", weapon: "Sword", region: "Sumeru", ver: "3.2", role: "Support / Shielder",
      blurb: "The sleep-deprived Rtawahist student. A Cryo shield that grows stronger and fires shooting stars.",
      w: "Favonius Sword", wn: "Particles to keep the shield cycling.",
      sets: [{ name: "Tenacity of the Millelith (4pc)", note: "HP shield plus team ATK." }, { name: "Noblesse Oblige (4pc)", note: "Team ATK buff alternative." }],
      main: ["Sands: HP%", "Goblet: HP%", "Circlet: HP%"],
      er: "160–180% — shield uptime depends on the burst.",
      teams: [
        { name: "Freeze", members: ["Ayaka", "Layla", "Kokomi", "Kazuha"], note: "Shield plus off-field Cryo application." },
        { name: "Comfort", members: ["Any DPS", "Layla", "Bennett", "Kazuha"], note: "A Cryo shield that also fires damage." }
      ],
      tips: ["Her shield's strength scales on HP and stacks while it is up.", "The shooting stars fire on their own — no need to attack.", "She is a strong alternative to Diona in Freeze teams."]
    },

    /* ---------------- 3.3 ---------------- */
    {
      id: "wanderer", name: "Wanderer", rarity: 5, element: "Anemo", weapon: "Catalyst", region: "Sumeru", ver: "3.3", role: "Main DPS",
      blurb: "The former Balladeer. Floats above the fight and rains Anemo damage from a position most enemies cannot reach.",
      w: "Tulaytullah's Remembrance", wn: "Normal-attack speed and damage — his signature.",
      alts: ["The Widsith — budget damage", "Kagura's Verity — crit damage"],
      sets: [{ name: "Desert Pavilion Chronicle (4pc)", note: "Normal-attack damage and attack speed." }, { name: "Shimenawa's Reminiscence (4pc)", note: "Charged-attack alternative." }],
      main: ["Sands: ATK%", "Goblet: Anemo DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Energy Recharge",
      er: "110–130% — he does not rely on his burst.",
      teams: [
        { name: "Wanderer hypercarry", members: ["Wanderer", "Faruzan", "Bennett", "Zhongli"], note: "Faruzan's Anemo shred is the core of his damage." },
        { name: "Double Anemo", members: ["Wanderer", "Faruzan", "Furina", "Zhongli"], note: "Furina's buffs plus a shield for his airtime." }
      ],
      tips: ["He floats during the skill — use it to dodge ground attacks.", "He needs a shielder more than a healer; falling out of the air is the main risk.", "Faruzan at C6 transforms his damage."]
    },
    {
      id: "faruzan", name: "Faruzan", rarity: 4, element: "Anemo", weapon: "Bow", region: "Sumeru", ver: "3.3", role: "Support",
      blurb: "The Akademiya's researcher. The dedicated Anemo shredder and battery — mandatory for Anemo hypercarries.",
      w: "Favonius Warbow", wn: "Particles for the team.",
      alts: ["Elegy for the End — team buff"],
      sets: [{ name: "Viridescent Venerer (4pc)", note: "Swirl shred plus her Anemo shred." }, { name: "Tenacity of the Millelith (4pc)", note: "Team ATK alternative." }],
      main: ["Sands: Energy Recharge", "Goblet: Anemo DMG", "Circlet: CRIT Rate"],
      er: "200%+ before C6 — her burst is the entire kit.",
      teams: [
        { name: "Anemo hypercarry", members: ["Xiao", "Faruzan", "Bennett", "Zhongli"], note: "Her Anemo shred is the biggest single buff for Xiao." },
        { name: "Wanderer core", members: ["Wanderer", "Faruzan", "Bennett", "Zhongli"], note: "Same idea, different carry." }
      ],
      tips: ["Below C6 she needs enormous Energy Recharge and a battery; C6 fixes it.", "Her burst shreds Anemo resistance — cast before the carry's window.", "She has a charged-shot mechanic that applies crowd control."]
    },

    /* ---------------- 3.4 ---------------- */
    {
      id: "yaoyao", name: "Yaoyao", rarity: 4, element: "Dendro", weapon: "Polearm", region: "Liyue", ver: "3.4", role: "Support / Healer",
      blurb: "The youngest disciple of the adepti. A Dendro healer who throws radishes that heal and apply Dendro.",
      w: "Favonius Lance", wn: "Particles to keep her radishes flowing.",
      sets: [{ name: "Deepwood Memories (4pc)", note: "Dendro shred plus her healing." }, { name: "Ocean-Hued Clam (4pc)", note: "Healing converted to damage." }],
      main: ["Sands: HP%", "Goblet: HP%", "Circlet: Healing Bonus"],
      teams: [
        { name: "Hyperbloom", members: ["Nahida", "Yelan", "Kuki Shinobu", "Yaoyao"], note: "Dendro resonance plus a healer slot." },
        { name: "Bloom", members: ["Nilou", "Yaoyao", "Kokomi", "Collei"], note: "Healing is mandatory in Bloom; she provides it." }
      ],
      tips: ["Her radishes heal the active character and apply Dendro — place them near the fight.", "She is the best free Dendro healer.", "Her burst heals the whole team over time, but she must stay on field."]
    },

    /* ---------------- 3.5 ---------------- */
    {
      id: "dehya", name: "Dehya", rarity: 5, element: "Pyro", weapon: "Claymore", region: "Sumeru", ver: "3.5", role: "Sub-DPS / Support",
      blurb: "The Flame-Mane of the Eremites. Redirects damage to herself and provides Pyro application and interruption resistance.",
      w: "Beacon of the Reed Sea", wn: "HP and ATK with a damage bonus when she takes hits.",
      sets: [{ name: "Vourukasha's Glow (4pc)", note: "HP and healing on damage taken." }, { name: "Tenacity of the Millelith (4pc)", note: "HP plus a team ATK buff." }],
      main: ["Sands: HP%", "Goblet: Pyro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "HP% > CRIT > ATK%",
      er: "160%+ so her field is available.",
      teams: [
        { name: "Damage redirect", members: ["Any DPS", "Dehya", "Bennett", "Kazuha"], note: "She eats hits so the carry does not have to." },
        { name: "Burn", members: ["Dehya", "Nahida", "Furina", "Kokomi"], note: "Pyro plus Dendro for Burn damage over time." }
      ],
      tips: ["Her field redirects a share of damage taken to her — she needs HP and healing.", "She is a comfort unit: the damage ceiling is low, the survivability is high.", "Her burst mode is a separate damage window; do not skip it entirely."]
    },
    {
      id: "mika", name: "Mika", rarity: 4, element: "Cryo", weapon: "Polearm", region: "Mondstadt", ver: "3.5", role: "Support / Healer",
      blurb: "The Knights' surveyor. Physical damage buffs, attack speed and healing — built for Eula and physical carries.",
      w: "Favonius Lance", wn: "Particles for the team.",
      sets: [{ name: "Noblesse Oblige (4pc)", note: "Team ATK buff for a pure support." }, { name: "Ocean-Hued Clam (4pc)", note: "Healing converted to damage." }],
      main: ["Sands: Energy Recharge", "Goblet: HP%", "Circlet: Healing Bonus"],
      teams: [
        { name: "Eula support", members: ["Eula", "Mika", "Raiden Shogun", "Zhongli"], note: "Physical buffs plus attack speed for her burst." },
        { name: "Physical core", members: ["Physical DPS", "Mika", "Fischl", "Rosaria"], note: "Superconduct plus his physical damage share." }
      ],
      tips: ["His buff targets physical damage only — useless for elemental carries.", "He heals on his own attacks, so he needs field time.", "At C6 he adds physical crit damage, the big jump."]
    },

    /* ---------------- 3.6 ---------------- */
    {
      id: "baizhu", name: "Baizhu", rarity: 5, element: "Dendro", weapon: "Catalyst", region: "Liyue", ver: "3.6", role: "Support / Healer",
      blurb: "The owner of Bubu Pharmacy. A Dendro healer whose shield refreshes and whose burst buffs Dendro reactions.",
      w: "Jadefall's Splendor", wn: "HP scaling with a shield refresh — his signature.",
      alts: ["Prototype Amber — craftable HP catalyst", "Favonius Codex — particles"],
      sets: [{ name: "Deepwood Memories (4pc)", note: "Dendro shred plus healing — his standard set." }, { name: "Ocean-Hued Clam (4pc)", note: "Healing damage alternative." }],
      main: ["Sands: HP%", "Goblet: HP%", "Circlet: Healing Bonus"],
      sub: "HP% > Energy Recharge > CRIT for Favonius",
      er: "180–200% — his burst is the team buff.",
      teams: [
        { name: "Spread", members: ["Alhaitham", "Baizhu", "Nahida", "Yae Miko"], note: "Healing plus Dendro resonance without losing damage." },
        { name: "Hyperbloom", members: ["Nahida", "Yelan", "Raiden Shogun", "Baizhu"], note: "A Dendro healer who also buffs reactions." }
      ],
      tips: ["His shield is thin but refreshes constantly — it is anti-interruption, not a tank shield.", "His burst buffs Dendro reaction damage for the team.", "He is the most comfortable Dendro healer in the game."]
    },
    {
      id: "kaveh", name: "Kaveh", rarity: 4, element: "Dendro", weapon: "Claymore", region: "Sumeru", ver: "3.6", role: "Main DPS",
      blurb: "The architect of the Palace of Alcazarzaray. A Dendro claymore driver built around Bloom cores.",
      w: "Mailed Flower", wn: "A free event claymore with EM for Bloom." ,
      sets: [{ name: "Gilded Dreams (4pc)", note: "EM for Bloom damage." }, { name: "Flower of Paradise Lost (4pc)", note: "Bloom damage bonus." }],
      main: ["Sands: Elemental Mastery", "Goblet: Dendro DMG", "Circlet: Elemental Mastery or CRIT"],
      teams: [
        { name: "Bloom driver", members: ["Kaveh", "Nilou", "Kokomi", "Nahida"], note: "He detonates cores with his claymore." },
        { name: "Budget Bloom", members: ["Kaveh", "Xingqiu", "Collei", "Yaoyao"], note: "Free-to-play Bloom with healing." }
      ],
      tips: ["His kit rewards detonating Dendro cores — build EM.", "He needs a healer because Bloom damages you too.", "He is a driver: the cores are the damage, not his swings."]
    },

    /* ---------------- 3.7 ---------------- */
    {
      id: "kirara", name: "Kirara", rarity: 4, element: "Dendro", weapon: "Sword", region: "Inazuma", ver: "3.7", role: "Support / Shielder",
      blurb: "The Komaniya Express courier. A Dendro shield plus a catbox form that carries packages and players.",
      w: "Favonius Sword", wn: "Particles so her shield is always up.",
      sets: [{ name: "Tenacity of the Millelith (4pc)", note: "HP shield and team ATK buff." }, { name: "Deepwood Memories (4pc)", note: "Dendro shred alternative." }],
      main: ["Sands: HP%", "Goblet: HP%", "Circlet: HP%"],
      teams: [
        { name: "Hyperbloom", members: ["Nahida", "Yelan", "Kuki Shinobu", "Kirara"], note: "A Dendro shielder for the core team." },
        { name: "Comfort Dendro", members: ["Alhaitham", "Kirara", "Nahida", "Yae Miko"], note: "Shield plus Dendro resonance." }
      ],
      tips: ["Her shield scales on HP and stacks — hold the skill for the stronger version.", "The catbox form moves fast and blocks some attacks.", "She is the best Dendro shielder before Baizhu."]
    },

    /* ---------------- 4.0 ---------------- */
    {
      id: "lyney", name: "Lyney", rarity: 5, element: "Pyro", weapon: "Bow", region: "Fontaine", ver: "4.0", role: "Main DPS",
      blurb: "The great magician of Fontaine. A charged-shot Pyro DPS who summons hats and rewards a mono-Pyro party.",
      w: "The First Great Magic", wn: "Crit damage plus a large ATK bonus for a mono-Pyro team.",
      alts: ["Amos' Bow — charged-shot damage", "Prototype Crescent — craftable option"],
      sets: [{ name: "Marechaussee Hunter (4pc)", note: "Crit rate from HP changes; his hats drain HP." }, { name: "Crimson Witch of Flames (4pc)", note: "Vaporize alternative." }],
      main: ["Sands: ATK%", "Goblet: Pyro DMG", "Circlet: CRIT DMG"],
      sub: "CRIT DMG > ATK% > CRIT Rate (Marechaussee covers crit) > Energy Recharge",
      er: "110–130% — his burst is a bonus.",
      teams: [
        { name: "Mono Pyro", members: ["Lyney", "Bennett", "Kazuha", "Zhongli"], note: "His passive wants two more Pyro characters." },
        { name: "Vaporize", members: ["Lyney", "Xingqiu", "Bennett", "Kazuha"], note: "Hydro turns his charged shots into Vaporize." }
      ],
      tips: ["He wants at least two other Pyro characters for the full damage bonus.", "His hats taunt enemies — use them to reposition safely.", "At C1 he gains extra crit damage per Pyro teammate."]
    },
    {
      id: "lynette", name: "Lynette", rarity: 4, element: "Anemo", weapon: "Sword", region: "Fontaine", ver: "4.0", role: "Sub-DPS",
      blurb: "The magician's assistant. An Anemo sword sub-DPS with a taunting skill and an attack buff for the team.",
      w: "Favonius Sword", wn: "Particles and crit rate for the passive.",
      sets: [{ name: "Viridescent Venerer (4pc)", note: "Swirl shred — her main job." }, { name: "Golden Troupe (4pc)", note: "Skill damage alternative." }],
      teams: [
        { name: "VV support", members: ["Lyney", "Lynette", "Bennett", "Zhongli"], note: "Shred and a taunt to keep the magician safe." },
        { name: "Freeze", members: ["Ayaka", "Lynette", "Kokomi", "Shenhe"], note: "Grouping and shred without Kazuha." }
      ],
      tips: ["Her skill taunts — use it to pull aggro off a squishy carry.", "Her burst buffs the team's ATK when she has enough HP.", "She is a solid free alternative to Kazuha in Fontaine teams."]
    },
    {
      id: "freminet", name: "Freminet", rarity: 4, element: "Cryo", weapon: "Claymore", region: "Fontaine", ver: "4.0", role: "Main DPS",
      blurb: "The diver of Fontaine. A physical/Cryo claymore DPS built around Shatter and plunge pressure.",
      w: "Serpent Spine", wn: "Crit and stacking damage behind a shield.",
      sets: [{ name: "Pale Flame (4pc)", note: "Physical damage and ATK stacks." }, { name: "Blizzard Strayer (4pc)", note: "Cryo-focused alternative for Freeze." }],
      teams: [
        { name: "Shatter", members: ["Freminet", "Xingqiu", "Diona", "Kazuha"], note: "Freeze then shatter with claymore hits." },
        { name: "Physical", members: ["Freminet", "Fischl", "Mika", "Zhongli"], note: "Superconduct plus physical buffs." }
      ],
      tips: ["His skill has a pressure mechanic — hold it for the bigger hit.", "Shatter is his identity; pair him with Freeze.", "He is a fun physical option rather than a meta carry."]
    },

    /* ---------------- 4.1 ---------------- */
    {
      id: "wriothesley", name: "Wriothesley", rarity: 5, element: "Cryo", weapon: "Catalyst", region: "Fontaine", ver: "4.1", role: "Main DPS",
      blurb: "The Duke of Meropide. A Cryo catalyst brawler who punches, drains his own HP and hits harder for it.",
      w: "Cashflow Supervision", wn: "Crit rate and a damage bonus tied to HP changes.",
      alts: ["The Widsith — budget damage", "Sacrificial Fragments — extra skill casts"],
      sets: [{ name: "Marechaussee Hunter (4pc)", note: "Crit rate from his HP drain — his set." }, { name: "Blizzard Strayer (4pc)", note: "Freeze alternative." }],
      main: ["Sands: ATK%", "Goblet: Cryo DMG", "Circlet: CRIT DMG"],
      sub: "CRIT DMG > ATK% > CRIT Rate (Marechaussee covers it) > Energy Recharge",
      er: "120–140%",
      teams: [
        { name: "Freeze", members: ["Wriothesley", "Furina", "Shenhe", "Charlotte"], note: "Freeze plus Furina's damage bonus." },
        { name: "Melt", members: ["Wriothesley", "Bennett", "Xiangling", "Kazuha"], note: "Pyro appliers for Melt on his punches." }
      ],
      tips: ["His punches drain HP — Marechaussee turns that into crit rate.", "He wants to stay on field; do not build him as a quick-swap.", "C1 removes the HP-drain downside, a large comfort upgrade."]
    },

    /* ---------------- 4.2 ---------------- */
    {
      id: "charlotte", name: "Charlotte", rarity: 4, element: "Cryo", weapon: "Catalyst", region: "Fontaine", ver: "4.2", role: "Support / Healer",
      blurb: "The Steambird's reporter. A Cryo healer who applies Cryo off-field and buffs the team's attack.",
      w: "Favonius Codex", wn: "Particles to keep her burst ready.",
      sets: [{ name: "Noblesse Oblige (4pc)", note: "Team ATK buff plus healing." }, { name: "Ocean-Hued Clam (4pc)", note: "Healing converted to damage." }],
      main: ["Sands: Energy Recharge", "Goblet: ATK%", "Circlet: Healing Bonus"],
      teams: [
        { name: "Freeze healer", members: ["Wriothesley", "Furina", "Shenhe", "Charlotte"], note: "Team-wide healing for Furina plus Cryo application." },
        { name: "Comfort", members: ["Any DPS", "Charlotte", "Kazuha", "Bennett"], note: "A healer who also buffs ATK." }
      ],
      tips: ["Her burst heals the whole team instantly plus over time — Furina's best friend.", "She applies Cryo on her own attacks, which helps Freeze.", "At C6 her healing also buffs the team's ATK."]
    },

    /* ---------------- 4.3 ---------------- */
    {
      id: "navia", name: "Navia", rarity: 5, element: "Geo", weapon: "Claymore", region: "Fontaine", ver: "4.3", role: "Main DPS",
      blurb: "The president of the Spina di Rosula. Fires a shotgun umbrella powered by crystallize shards.",
      w: "Verdict", wn: "Crit and a Geo damage bonus tied to crystallize.",
      alts: ["Serpent Spine — battle-pass option", "Tidal Shadow — craftable ATK claymore"],
      sets: [{ name: "Nighttime Whispers in the Echoing Woods (4pc)", note: "Geo damage and a shield-boosted bonus — her set." }, { name: "Golden Troupe (4pc)", note: "Skill damage alternative." }],
      main: ["Sands: ATK%", "Goblet: Geo DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Energy Recharge",
      er: "120–140%",
      teams: [
        { name: "Navia carry", members: ["Navia", "Zhongli", "Bennett", "Furina"], note: "Crystallize shards plus Furina's buff." },
        { name: "Double Geo", members: ["Navia", "Chiori", "Bennett", "Xiangling"], note: "Two Geo units generating shards for her skill." }
      ],
      tips: ["Her skill consumes crystallize shards — pick them up before firing.", "She needs a Geo partner to generate enough shards.", "Her burst is a shard generator, not a damage phase."]
    },
    {
      id: "chevreuse", name: "Chevreuse", rarity: 4, element: "Pyro", weapon: "Polearm", region: "Fontaine", ver: "4.3", role: "Support",
      blurb: "The captain of the Special Security and Surveillance Patrol. The Overload specialist: resistance shred and healing for Overload teams.",
      w: "Favonius Lance", wn: "Particles so her burst is available.",
      sets: [{ name: "Noblesse Oblige (4pc)", note: "Team ATK buff plus her own healing." }, { name: "Song of Days Past (4pc)", note: "Healing converted into a damage buff." }],
      main: ["Sands: HP%", "Goblet: HP%", "Circlet: Healing Bonus"],
      teams: [
        { name: "Overload", members: ["Arlecchino", "Chevreuse", "Fischl", "Beidou"], note: "Her passive needs only Pyro and Electro characters." },
        { name: "Yoimiya overload", members: ["Yoimiya", "Chevreuse", "Fischl", "Bennett"], note: "Cheap, strong and easy to build." }
      ],
      tips: ["Her buffs require a team of only Pyro and Electro — do not add a third element.", "She shreds Pyro and Electro resistance for the team.", "She heals on her burst, so she doubles as the sustain slot."]
    },

    /* ---------------- 4.4 ---------------- */
    {
      id: "xianyun", name: "Xianyun", rarity: 5, element: "Anemo", weapon: "Catalyst", region: "Liyue", ver: "4.4", role: "Support / Healer",
      blurb: "The Cloud Retainer in human form. A plunge-attack enabler and healer who also groups enemies.",
      w: "Crane's Echoing Call", wn: "ATK and plunge-damage buffs — her signature.",
      alts: ["Favonius Codex — particles", "Prototype Amber — HP and healing"],
      sets: [{ name: "Viridescent Venerer (4pc)", note: "Swirl shred plus healing." }, { name: "Song of Days Past (4pc)", note: "Healing converted into a team damage buff." }],
      main: ["Sands: ATK%", "Goblet: ATK%", "Circlet: ATK% or Healing Bonus"],
      sub: "ATK% > Energy Recharge (her healing scales on ATK)",
      er: "180%+ — her burst is the plunge buff.",
      teams: [
        { name: "Plunge core", members: ["Xiao", "Xianyun", "Furina", "Zhongli"], note: "Her burst turns anyone into a plunge DPS." },
        { name: "Hu Tao premium", members: ["Hu Tao", "Furina", "Yelan", "Xianyun"], note: "Plunge cancels add a new damage layer to Hu Tao." }
      ],
      tips: ["Her burst buffs plunge damage — pair her with a plunging carry.", "Tap the skill twice to dash; hold to glide.", "She heals with ATK, not HP."]
    },
    {
      id: "gaming", name: "Gaming", rarity: 4, element: "Pyro", weapon: "Claymore", region: "Liyue", ver: "4.4", role: "Main DPS",
      blurb: "The lion dancer of Liyue. A plunge-focused Pyro claymore DPS with a built-in leap.",
      w: "Serpent Spine", wn: "Crit and stacking damage behind a shield.",
      sets: [{ name: "Marechaussee Hunter (4pc)", note: "Crit rate from his HP drain." }, { name: "Crimson Witch of Flames (4pc)", note: "Reaction alternative." }],
      teams: [
        { name: "Plunge Pyro", members: ["Gaming", "Xianyun", "Furina", "Bennett"], note: "Xianyun's plunge buff plus Furina's damage bonus." },
        { name: "Vaporize", members: ["Gaming", "Xingqiu", "Bennett", "Kazuha"], note: "Plunge hits vaporize off Xingqiu's rain swords." }
      ],
      tips: ["His skill launches him — the plunge is the damage, not the leap.", "He drains his own HP, so Marechaussee is his best set.", "At C6 he becomes one of the strongest 4★ carries."]
    },

    /* ---------------- 4.5 ---------------- */
    {
      id: "chiori", name: "Chiori", rarity: 5, element: "Geo", weapon: "Sword", region: "Inazuma", ver: "4.5", role: "Sub-DPS",
      blurb: "The fashion designer of Fontaine. Off-field Geo damage that doubles when a Geo construct is nearby.",
      w: "Uraku Misugiri", wn: "DEF and Geo damage with crit — her signature.",
      alts: ["Cinnabar Spindle — free DEF sword", "Harbinger of Dawn — cheap crit"],
      sets: [{ name: "Golden Troupe (4pc)", note: "Off-field skill damage — her best set." }, { name: "Husk of Opulent Dreams (4pc)", note: "DEF and Geo damage alternative." }],
      main: ["Sands: DEF%", "Goblet: Geo DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > DEF% > Energy Recharge",
      er: "110–130% — her skill does the work.",
      teams: [
        { name: "Double Geo", members: ["Navia", "Chiori", "Bennett", "Furina"], note: "Her dolls double when another Geo construct exists." },
        { name: "Mono Geo", members: ["Itto", "Gorou", "Chiori", "Zhongli"], note: "Off-field Geo damage for the Geo carry." }
      ],
      tips: ["Her damage doubles near a Geo construct — Zhongli's pillar counts.", "She is an off-field unit; do not leave her on field.", "C1 gives an extra doll and a big damage jump."]
    },

    /* ---------------- 4.7 ---------------- */
    {
      id: "clorinde", name: "Clorinde", rarity: 5, element: "Electro", weapon: "Sword", region: "Fontaine", ver: "4.7", role: "Main DPS",
      blurb: "The Champion Duelist. A Bond of Life Electro sword DPS who converts her own life into rapid pistol-and-blade damage.",
      w: "Absolution", wn: "Crit damage and a Bond of Life damage bonus.",
      alts: ["The Black Sword — crit and self-healing", "Finale of the Deep — craftable ATK sword"],
      sets: [{ name: "Harmonic Whimsy (4pc)", note: "ATK and damage while Bond of Life changes — built for her." }, { name: "Thundering Fury (4pc)", note: "Aggravate alternative." }],
      main: ["Sands: ATK%", "Goblet: Electro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Energy Recharge",
      er: "110–130%",
      teams: [
        { name: "Aggravate", members: ["Clorinde", "Nahida", "Fischl", "Kazuha"], note: "Dendro mark plus fast Electro hits." },
        { name: "Quickbloom", members: ["Clorinde", "Nahida", "Yelan", "Kuki Shinobu"], note: "Hydro and Dendro cores with Electro on top." }
      ],
      tips: ["Her skill's ammo state is the damage window — use the enhanced attacks.", "Bond of Life blocks healing; the burst converts it back into HP.", "She pairs best with Dendro for Aggravate."]
    },
    {
      id: "sigewinne", name: "Sigewinne", rarity: 5, element: "Hydro", weapon: "Bow", region: "Fontaine", ver: "4.7", role: "Support / Healer",
      blurb: "The head nurse of Meropide. A Hydro healer whose bubbles bounce between enemies and buff off-field damage.",
      w: "Silvershower Heartstrings", wn: "HP and a team buff tied to her Bond of Life — her signature.",
      alts: ["Favonius Warbow — particles", "Recurve Bow — free HP bow"],
      sets: [{ name: "Ocean-Hued Clam (4pc)", note: "Healing converted into damage." }, { name: "Song of Days Past (4pc)", note: "Healing as a team damage buff." }],
      main: ["Sands: HP%", "Goblet: HP%", "Circlet: Healing Bonus"],
      sub: "HP% > Energy Recharge > CRIT for Favonius",
      er: "160–180%",
      teams: [
        { name: "Furina healer", members: ["Neuvillette", "Furina", "Kazuha", "Sigewinne"], note: "She heals the whole team for Fanfare." },
        { name: "Comfort Hydro", members: ["Any DPS", "Sigewinne", "Furina", "Kazuha"], note: "Hydro application plus big healing." }
      ],
      tips: ["Her bubble bounces and applies Hydro — it counts for reactions.", "She buffs off-field damage, so pair her with sub-DPS units.", "She is the healing half of a Furina team."]
    },
    {
      id: "sethos", name: "Sethos", rarity: 4, element: "Electro", weapon: "Bow", region: "Sumeru", ver: "4.7", role: "Main DPS",
      blurb: "The Temple of Silence's interpreter. A charged-shot Electro bow DPS who rewards Energy management.",
      w: "Slingshot", wn: "A 3★ bow whose damage bonus applies to his charged shots.",
      sets: [{ name: "Thundering Fury (4pc)", note: "Reaction damage and cooldown reduction." }, { name: "Wanderer's Troupe (4pc)", note: "Charged-shot and EM option." }],
      teams: [
        { name: "Aggravate", members: ["Sethos", "Nahida", "Fischl", "Kazuha"], note: "Charged shots aggravate constantly." },
        { name: "Quickbloom", members: ["Sethos", "Nahida", "Yelan", "Kuki Shinobu"], note: "Cores plus his Electro application." }
      ],
      tips: ["His charged shots consume Energy — manage the bar, do not just hold.", "He is a free character from the 4.7 event and a fine Aggravate DPS.", "At C6 his crit stats jump substantially."]
    },

    /* ---------------- 4.8 ---------------- */
    {
      id: "emilie", name: "Emilie", rarity: 5, element: "Dendro", weapon: "Polearm", region: "Fontaine", ver: "4.8", role: "Sub-DPS",
      blurb: "The perfumer of Fontaine. Off-field Dendro damage that scales with Burning, and a cleanse for the team.",
      w: "Lumidouce Elegy", wn: "Crit and a damage bonus tied to Burning.",
      alts: ["Deathmatch — crit rate", "Missive Windspear — free event polearm"],
      sets: [{ name: "Unfinished Reverie (4pc)", note: "Damage bonus while Burning is active — her set." }, { name: "Deepwood Memories (4pc)", note: "Dendro shred alternative." }],
      main: ["Sands: ATK%", "Goblet: Dendro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Energy Recharge",
      er: "130–150%",
      teams: [
        { name: "Burning", members: ["Emilie", "Arlecchino", "Nahida", "Kazuha"], note: "Burning uptime is her damage condition." },
        { name: "Dendro sub-DPS", members: ["Alhaitham", "Emilie", "Nahida", "Zhongli"], note: "Off-field Dendro damage without Burning." }
      ],
      tips: ["Her damage wants a Burning target — pair her with Pyro and Dendro.", "She is a sub-DPS: place her box and swap out.", "Her cleanse removes Burning from herself, not the team."]
    }
  ];

  // Shared so later data files can append their own specs in the same shape.
  window.__genshinAdd = function (list) {
    var have = {};
    G.characters.forEach(function (c) { have[c.id] = true; });
    var added = 0;
    list.forEach(function (s) {
      if (have[s.id]) return;
      G.characters.push(mk(s));
      have[s.id] = true;
      added++;
    });
    G.rosterAdded = (G.rosterAdded || 0) + added;
    return added;
  };
  window.__genshinAdd(specs);
})();
