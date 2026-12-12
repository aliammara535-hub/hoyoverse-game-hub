/* Genshin Impact — roster from 5.0 through 5.7 (Natlan and the patch around it).
   5.x entries use known kits. Nod-Krai and Snezhnaya sheets live in genshin-nodkrai.js. */
(function () {
  if (!window.__genshinAdd) return;

  var NEW = "Released recently — signature weapon and best-in-slot set are not settled yet. This sheet is the archetype build for the character's element and weapon; confirm exact materials in-game.";

  var specs = [
    /* ---------------- 5.0 Natlan ---------------- */
    {
      id: "mualani", name: "Mualani", rarity: 5, element: "Hydro", weapon: "Catalyst", region: "Natlan", ver: "5.0", role: "Main DPS",
      blurb: "The guide of the People of the Springs. Surfs into enemies and detonates shark bites — Natlan's first Hydro carry.",
      w: "Surf's Up", wn: "HP scaling and a damage bonus tied to her Nightsoul state.",
      alts: ["Sacrificial Jade — crit rate and HP", "Prototype Amber — craftable HP catalyst"],
      sets: [{ name: "Obsidian Codex (4pc)", note: "Natlan set: crit damage and damage bonus in Nightsoul's Blessing." }, { name: "Heart of Depth (4pc)", note: "Hydro damage fallback." }],
      main: ["Sands: HP%", "Goblet: Hydro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > HP% > Elemental Mastery > Energy Recharge",
      er: "110–130% — she generates her own Nightsoul energy.",
      teams: [
        { name: "Vaporize", members: ["Mualani", "Xiangling", "Xilonen", "Zhongli"], note: "Pyro application turns her shark bites into Vaporize." },
        { name: "Natlan core", members: ["Mualani", "Xilonen", "Furina", "Bennett"], note: "Nightsoul synergy plus Furina's damage bonus." }
      ],
      tips: ["Her damage is the shark bite at the end of the surf, not the ride itself.", "HP% is her attack stat — do not build ATK on her.", "She wants a Pyro applier for Vaporize; Xiangling is the cheap answer."]
    },
    {
      id: "kinich", name: "Kinich", rarity: 5, element: "Dendro", weapon: "Claymore", region: "Natlan", ver: "5.0", role: "Main DPS",
      blurb: "The Saurian hunter of the Scions of the Canopy. Swings on a grappling hook and hits with Dendro-imbued claymore strikes.",
      w: "Fang of the Mountain King", wn: "Crit damage and a damage bonus tied to Burning or Burgeon.",
      alts: ["Serpent Spine — battle-pass crit", "Earth Shaker — free Natlan claymore"],
      sets: [{ name: "Obsidian Codex (4pc)", note: "Natlan set: crit damage in Nightsoul's Blessing." }, { name: "Unfinished Reverie (4pc)", note: "Burning-focused alternative." }],
      main: ["Sands: ATK% (EM if you lean on Burgeon)", "Goblet: Dendro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Elemental Mastery > Energy Recharge",
      er: "110–130%",
      teams: [
        { name: "Burning", members: ["Kinich", "Emilie", "Xiangling", "Zhongli"], note: "Burning uptime is his damage condition." },
        { name: "Burgeon", members: ["Kinich", "Furina", "Nahida", "Zhongli"], note: "Hydro and Pyro turn Dendro cores into Burgeon." }
      ],
      tips: ["His Nightsoul state is the damage window — build it before committing.", "He wants Burning or Burgeon on the field, not plain Spread.", "The grappling hook is also his traversal tool; use it in the overworld."]
    },
    {
      id: "kachina", name: "Kachina", rarity: 4, element: "Geo", weapon: "Polearm", region: "Natlan", ver: "5.0", role: "Support",
      blurb: "The young miner of the Children of Echoes. A free Geo support who rides a drill and buffs the team's Geo damage.",
      w: "Footprint of the Rainbow", wn: "A free Natlan polearm with DEF for her drone.",
      sets: [{ name: "Scroll of the Hero of Cinder City (4pc)", note: "Natlan support set: 40% elemental damage bonus for the team." }, { name: "Husk of Opulent Dreams (4pc)", note: "DEF and Geo damage alternative." }],
      main: ["Sands: DEF%", "Goblet: DEF%", "Circlet: DEF%"],
      sub: "DEF% > Energy Recharge > CRIT only for Favonius",
      teams: [
        { name: "Natlan Geo", members: ["Mualani", "Kachina", "Xilonen", "Bennett"], note: "Scroll buff plus Geo resonance." },
        { name: "Budget support", members: ["Any DPS", "Kachina", "Bennett", "Kazuha"], note: "A free Scroll holder that also buffs." }
      ],
      tips: ["She is free from the Natlan story — a cheap Scroll of the Hero holder.", "Her drill deals damage while she is off field.", "Do not invest crit into her; DEF and uptime are the job."]
    },

    /* ---------------- 5.2 ---------------- */
    {
      id: "chasca", name: "Chasca", rarity: 5, element: "Anemo", weapon: "Bow", region: "Natlan", ver: "5.2", role: "Main DPS",
      blurb: "The peacemaker of the Flower-Feather Clan. Fires mounted bow shots that convert elemental application into damage.",
      w: "Astral Vulture's Crimson Plumage", wn: "Crit damage and a damage bonus for her converted shots.",
      alts: ["Amos' Bow — charged-shot damage", "Chain Breaker — free Natlan bow"],
      sets: [{ name: "Obsidian Codex (4pc)", note: "Natlan set: crit damage in Nightsoul's Blessing." }, { name: "Desert Pavilion Chronicle (4pc)", note: "Charged-shot alternative." }],
      main: ["Sands: ATK%", "Goblet: ATK% or Anemo DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Elemental Mastery > Energy Recharge",
      er: "110–130%",
      teams: [
        { name: "Rainbow shots", members: ["Chasca", "Furina", "Bennett", "Xilonen"], note: "Her shells convert teammates' elements into damage." },
        { name: "Freeze lean", members: ["Chasca", "Citlali", "Furina", "Bennett"], note: "Cryo plus Hydro converts her shells into Freeze-leaning hits." }
      ],
      tips: ["Her damage type depends on which elements your teammates apply — build the party around the conversion.", "She flies during the skill; use the height to dodge.", "At C1 she gains an extra conversion, a real damage jump."]
    },
    {
      id: "ororon", name: "Ororon", rarity: 4, element: "Electro", weapon: "Bow", region: "Natlan", ver: "5.2", role: "Sub-DPS",
      blurb: "The fisherman of the Masters of the Night-Wind. Off-field Electro that rewards Nightsoul and Electro-Charged teams.",
      w: "Favonius Warbow", wn: "Particles plus a Scroll holder that costs nothing.",
      sets: [{ name: "Scroll of the Hero of Cinder City (4pc)", note: "Natlan support set: team elemental damage bonus." }, { name: "Golden Troupe (4pc)", note: "Off-field skill damage alternative." }],
      teams: [
        { name: "Electro-Charged", members: ["Ororon", "Neuvillette", "Furina", "Kazuha"], note: "His passive rewards Electro-Charged triggers." },
        { name: "Natlan support", members: ["Chasca", "Ororon", "Bennett", "Xilonen"], note: "Scroll buff with off-field Electro." }
      ],
      tips: ["He buffs the team when Electro-Charged or Nightsoul Bursts happen — build for uptime.", "He is a free 4★ from Natlan and a strong Scroll holder.", "His damage is off-field; do not leave him on field."]
    },

    /* ---------------- 5.3 ---------------- */
    {
      id: "lan-yan", name: "Lan Yan", rarity: 4, element: "Anemo", weapon: "Catalyst", region: "Liyue", ver: "5.3", role: "Support / Shielder",
      blurb: "The rattan-weaving artisan of Liyue. An Anemo shielder whose shield converts to the element it absorbs.",
      w: "Sacrificial Fragments", wn: "EM and a second shield cast.",
      sets: [{ name: "Viridescent Venerer (4pc)", note: "Swirl shred plus her shield." }, { name: "Tenacity of the Millelith (4pc)", note: "ATK and a sturdier shield." }],
      main: ["Sands: Energy Recharge", "Goblet: Elemental Mastery", "Circlet: Elemental Mastery"],
      teams: [
        { name: "VV shielder", members: ["Any DPS", "Lan Yan", "Bennett", "Flex"], note: "Shred and a shield in one slot." },
        { name: "Anemo support", members: ["Xiao", "Lan Yan", "Faruzan", "Bennett"], note: "Grouping for the Anemo carry." }
      ],
      tips: ["Her shield absorbs the element it touches and gains that element's resistance.", "She is the rare Anemo shielder — useful in teams without Zhongli.", "She needs Energy Recharge to keep the shield cycling."]
    },

    /* ---------------- 5.4 ---------------- */
    {
      id: "yumemizuki-mizuki", name: "Yumemizuki Mizuki", rarity: 5, element: "Anemo", weapon: "Catalyst", region: "Inazuma", ver: "5.4", role: "Support / Healer",
      blurb: "The owner of the Aisa Bathhouse. A dream-eating Anemo healer who applies Swirl and buffs reaction damage.",
      w: "Sunny Morning Sleep-In", wn: "EM scaling with a reaction damage bonus — her signature.",
      alts: ["Sacrificial Fragments — EM", "Prototype Amber — HP and healing"],
      sets: [{ name: "Viridescent Venerer (4pc)", note: "Swirl shred plus her healing." }, { name: "Song of Days Past (4pc)", note: "Healing converted into a team damage buff." }],
      main: ["Sands: Elemental Mastery", "Goblet: Elemental Mastery", "Circlet: Elemental Mastery or Healing Bonus"],
      sub: "Elemental Mastery > Energy Recharge > HP%",
      er: "160–180%",
      teams: [
        { name: "Swirl healer", members: ["Any DPS", "Mizuki", "Bennett", "Flex"], note: "Healing plus VV shred without a dedicated Anemo support." },
        { name: "Reaction soup", members: ["Mualani", "Mizuki", "Xiangling", "Zhongli"], note: "Her EM buffs feed the team's reactions." }
      ],
      tips: ["Her healing scales on EM, so EM gear does two jobs.", "She needs reactions happening to get full value.", "She is a comfortable Inazuma healer for reaction teams."]
    },

    /* ---------------- 5.5 ---------------- */
    {
      id: "varesa", name: "Varesa", rarity: 5, element: "Electro", weapon: "Catalyst", region: "Natlan", ver: "5.5", role: "Main DPS",
      blurb: "The luchadora of the Collective of Plenty. Charges into enemies and slams them with Electro-powered wrestling moves.",
      w: "Vivid Notions", wn: "Crit damage and a damage bonus for her charged slam.",
      alts: ["The Widsith — budget damage", "Sacrificial Fragments — extra casts"],
      sets: [{ name: "Obsidian Codex (4pc)", note: "Natlan set: crit damage in Nightsoul's Blessing." }, { name: "Long Night's Oath (4pc)", note: "Nightsoul-focused alternative." }],
      main: ["Sands: ATK%", "Goblet: Electro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Energy Recharge",
      er: "110–130%",
      teams: [
        { name: "Electro hypercarry", members: ["Varesa", "Bennett", "Kazuha", "Fischl"], note: "Buff her slam window and battery her." },
        { name: "Aggravate", members: ["Varesa", "Nahida", "Fischl", "Xilonen"], note: "Dendro mark plus fast Electro hits." }
      ],
      tips: ["Her charged slam is the damage — the run-up is just positioning.", "She drains stamina fast; watch the bar.", "Natlan supports like Xilonen and Iansan fit her best."]
    },
    {
      id: "iansan", name: "Iansan", rarity: 4, element: "Electro", weapon: "Polearm", region: "Natlan", ver: "5.5", role: "Support",
      blurb: "The trainer of the Collective of Plenty. An Electro buffer who boosts the team's ATK and movement.",
      w: "Favonius Lance", wn: "Particles for a support whose buff is her burst.",
      sets: [{ name: "Scroll of the Hero of Cinder City (4pc)", note: "Team elemental damage bonus — her best support set." }, { name: "Noblesse Oblige (4pc)", note: "Team ATK alternative." }],
      main: ["Sands: Energy Recharge", "Goblet: ATK%", "Circlet: ATK%"],
      sub: "Energy Recharge > ATK% > CRIT only for Favonius",
      teams: [
        { name: "Varesa support", members: ["Varesa", "Iansan", "Bennett", "Kazuha"], note: "ATK buff plus Electro resonance." },
        { name: "Natlan core", members: ["Chasca", "Iansan", "Bennett", "Xilonen"], note: "Free support slot with a real damage buff." }
      ],
      tips: ["Her buff scales on ATK and follows the active character.", "She is free from Natlan's story and cheap to build.", "Do not chase crit — uptime is the job."]
    },

    /* ---------------- 5.6 ---------------- */
    {
      id: "escoffier", name: "Escoffier", rarity: 5, element: "Cryo", weapon: "Polearm", region: "Fontaine", ver: "5.6", role: "Support / Healer",
      blurb: "Fontaine's master chef. A Cryo healer who shreds Cryo resistance and buffs the team's Cryo damage.",
      w: "Best 5★ Cryo polearm (signature unconfirmed)", wn: "Her value is the buff, not her own damage — a support stat line works.",
      alts: ["Favonius Lance — particles", "Wavebreaker's Fin — ATK if you want her to hit"],
      sets: [{ name: "Song of Days Past (4pc)", note: "Healing converted into a team damage buff." }, { name: "Noblesse Oblige (4pc)", note: "Team ATK buff alternative." }],
      main: ["Sands: Energy Recharge", "Goblet: ATK%", "Circlet: Healing Bonus"],
      sub: "Energy Recharge > ATK% > CRIT only for Favonius",
      er: "180%+ so the team buff stays active.",
      teams: [
        { name: "Freeze premium", members: ["Wriothesley", "Escoffier", "Furina", "Shenhe"], note: "Cryo shred plus healing for Furina." },
        { name: "Cryo hypercarry", members: ["Ayaka", "Escoffier", "Kazuha", "Shenhe"], note: "Resistance shred stacked on Freeze." }
      ],
      tips: ["She heals and shreds Cryo resistance — a Freeze team's support slot.", "Her buff needs the team to be Cryo-focused; do not slot her elsewhere.", "Build Energy Recharge before anything else."]
    },
    {
      id: "ifa", name: "Ifa", rarity: 4, element: "Anemo", weapon: "Catalyst", region: "Natlan", ver: "5.6", role: "Support / Healer",
      blurb: "The vet of the Flower-Feather Clan. An Anemo healer who flies in on a Saurian and applies Swirl.",
      w: "Favonius Codex", wn: "Particles to keep the team healed.",
      sets: [{ name: "Viridescent Venerer (4pc)", note: "Swirl shred with healing." }, { name: "Song of Days Past (4pc)", note: "Healing as a team buff." }],
      main: ["Sands: Energy Recharge", "Goblet: ATK%", "Circlet: Healing Bonus"],
      teams: [
        { name: "Natlan healer", members: ["Chasca", "Ifa", "Bennett", "Xilonen"], note: "Healing plus VV shred in one slot." },
        { name: "Swirl support", members: ["Any DPS", "Ifa", "Bennett", "Flex"], note: "Cheap Anemo healing." }
      ],
      tips: ["His healing is tied to his skill, which also applies Anemo — use it before reactions.", "He is a 4★, so constellations come cheaply.", "He is the Natlan region's comfortable healer."]
    },

    /* ---------------- 5.7 ---------------- */
    {
      id: "skirk", name: "Skirk", rarity: 5, element: "Cryo", weapon: "Sword", region: "Other", ver: "5.7", role: "Main DPS",
      blurb: "The Foul's disciple. A Cryo sword DPS whose attacks ignore a share of enemy defence and reward precise combos.",
      w: "Best 5★ crit sword (signature unconfirmed)", wn: "She scales on crit and attack like any sword carry.",
      alts: ["Mistsplitter Reforged — elemental damage", "The Black Sword — crit and healing"],
      sets: [{ name: "Blizzard Strayer (4pc)", note: "Freeze teams: crit rate against frozen enemies." }, { name: "Marechaussee Hunter (4pc)", note: "Crit rate from HP changes." }],
      main: ["Sands: ATK%", "Goblet: Cryo DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Energy Recharge",
      er: "120–140%",
      teams: [
        { name: "Freeze", members: ["Skirk", "Furina", "Shenhe", "Escoffier"], note: "Cryo shred plus permanent freeze." },
        { name: "Cryo hypercarry", members: ["Skirk", "Shenhe", "Kazuha", "Bennett"], note: "Buffs stacked into her combo window." }
      ],
      tips: ["Her combo rewards hitting the full string; do not cancel early.", "She has no nation, so region-based material lists vary — check her page.", "Cryo supports like Shenhe and Escoffier are her best partners."]
    },
    {
      id: "dahlia", name: "Dahlia", rarity: 4, element: "Hydro", weapon: "Sword", region: "Mondstadt", ver: "5.7", role: "Support",
      blurb: "The deacon of the Church of Favonius. A Hydro support who buffs normal attacks and applies Hydro off-field.",
      w: "Favonius Sword", wn: "Particles for a burst-dependent support.",
      sets: [{ name: "Noblesse Oblige (4pc)", note: "Team ATK buff after the burst." }, { name: "Tenacity of the Millelith (4pc)", note: "HP and team ATK." }],
      main: ["Sands: Energy Recharge", "Goblet: HP%", "Circlet: HP%"],
      teams: [
        { name: "Normal-attack teams", members: ["Yoimiya", "Dahlia", "Yelan", "Zhongli"], note: "His buff targets normal attacks." },
        { name: "Free Hydro", members: ["Any DPS", "Dahlia", "Bennett", "Kazuha"], note: "A free support with Hydro application." }
      ],
      tips: ["His buff only helps normal-attack carries — check your DPS.", "He is free from the 5.7 event.", "Build Energy Recharge so his burst is always up."]
    },
  ];

  window.__genshinAdd(specs);
})();
