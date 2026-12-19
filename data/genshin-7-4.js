/* Genshin Impact — Version 7.4 (Lanter Rite, expected 27 January 2027) leaked characters.
   Everything here comes from December 2026 beta leaks (build 7.3.50, leaker "Seele",
   reposted by Genshin Universe, GamesAndChill, Sportskeeda and BitTopup). Nothing is
   official yet: names, numbers, weapons and materials can change before release. */
(function () {
  if (!window.__genshinAdd) return;

  var LEAK = "Leak-based (beta 7.3.50, December 2026). Nothing is official until HoYoverse announces 7.4; numbers can change.";

  var specs = [
    {
      id: "pingmo", name: "Pingmo", rarity: 5, element: "Hydro", weapon: "Polearm", region: "Liyue", ver: "7.4", role: "Support / Sub-DPS", status: "upcoming",
      blurb: "The young form of Madame Ping (Streetward Rambler), leaked for 7.4. An off-field Hydro support: her skill leaves a realm that follows the active character, and her stacks and buffs grow with Liyue teammates.",
      w: "Unnamed 7.4 signature polearm (leak)", wn: "Beta stats: 674 ATK, 22.1% CRIT Rate. Passive: 20% ATK for 20s after a Skill or Burst, +2 Energy, and 20% Elemental DMG when a party member lands a normal, charged or plunge attack. Liyue wielders share both buffs with nearby allies.",
      alts: [
        "Lithic Spear R5 — best 4★ in leaks, about 2,660 ATK with 3 Liyue units",
        "Favonius Lance — Energy for the team, lets you skip an ER sands",
        "Missive Windspear R5 — free event polearm",
        "Calamity Queller / Vortex Vanquisher / Engulfing Lightning — 5★ alternatives"
      ],
      sets: [
        { name: "Empyrean Sojourn (4pc)", note: "Leaked 7.4 beta pick: after a Skill or Burst hit, nearby Enlightened allies gain 30% All Elemental DMG for 10s (works off field)." },
        { name: "Noblesse Oblige (4pc)", note: "Safe option when no Enlightened carry is on the team." }
      ],
      main: ["Sands: ATK%", "Goblet: ATK%", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT Rate / CRIT DMG > ATK% > Energy Recharge. The aim is exactly 2,500 ATK, then stop.",
      tal: "Elemental Skill > Elemental Burst > Normal Attack",
      er: "No confirmed target yet. Add an Energy Recharge sands only if the burst is not ready every rotation.",
      spec: "Glaze Lily — Liyue", drop: "Hilichurl Arrowhead series", boss: "Blightmaw Ravager (Ravager's Broken Horn, new 7.4 boss)",
      weekly: "Effulgent Illusion's Essence — Matrix of Eternally Transcendent Algorithms (7.3 weekly boss)",
      matNote: LEAK,
      teams: [
        { name: "Hu Tao double Hydro (leak)", members: ["Hu Tao", "Pingmo", "Yelan", "Zhongli"], note: "Two Liyue teammates max out her passive; early calcs rank this among her best teams." },
        { name: "Ganyu Freeze (leak)", members: ["Ganyu", "Pingmo", "Shenhe", "Escoffier"], note: "Off-field Hydro for Freeze, plus the Enlightened Accord buff." },
        { name: "Xiao hypercarry (leak)", members: ["Xiao", "Pingmo", "Xianyun", "Faruzan"], note: "Xiao, Xianyun and Pingmo all gain from the 7.4 Liyue buffs." },
        { name: "Lantern Rite budget (leak)", members: ["Yanfei", "Pingmo", "Zhongli", "Bennett"], note: "No limited 5★ besides Pingmo." }
      ],
      tips: [
        "Leaked kit: her skill creates a realm that makes Enigmas. Normal, charged or plunge hits make Lake Lotus; Skill or Burst hits make Mountain Pavilion. Each manifestation gives 1 Cleansing stack (max 5, 20s).",
        "Cleansing adds flat damage based on her ATK: 131.3% on field, 58.3% off field, capped at 2,500 ATK. ATK% on every slot is the build, not a compromise.",
        "Burst costs 55 Energy: AoE Hydro, +3 Cleansing, and upgrades the realm to Sub-Space Epiphany with a third Enigma (Arbored Zithersong).",
        "Passive A1 (Cloudborne Grandeur) cuts the Enigma interval and trigger cooldown by 0.4s for each other Liyue teammate, up to 2 stacks.",
        "Passive A4: trigger all three Enigma types within 6s (or just use the Burst) for Preserved Panorama: the party gains +1.6% All Elemental DMG per 100 ATK, max 40% at 2,500 ATK.",
        "Constellations (leak): C1 raises the Cleansing cap to 3,000 ATK and adds +10% ATK per manifested scenery; C2 makes Cleansing 1.5× stronger and shares stacks with all allies; C4 drops enemy DEF by 30% for 6s; C6 gives allies +100% CRIT DMG for 3s and gives Pingmo a Hydro infusion with +360% ATK normal attack damage.",
        "Annals of Enlightenment (leak): Pingmo counts as both Radiant Yang and Profound Yin, so she fills either half of the Accord on her own. In Grand Accord she and every Enlightened ally gain 30% ATK.",
        "Ascension stat is CRIT DMG 38.4%. Full level 90 and 3×Lv10 talents need 168 Glaze Lilies, 46 Ravager's Broken Horn, Arrowheads 36/96/129, Diligence books 9/63/114 and 18 Effulgent Illusion's Essence.",
        "Leaked 7.4 banner: Pingmo first half (27 January 2027) with a Zhongli rerun and Qingping as the new 4★. All of it is unconfirmed."
      ]
    },
    {
      id: "qingping", name: "Qingping", rarity: 4, element: "Cryo", weapon: "Catalyst", region: "Liyue", ver: "7.4", role: "Support", status: "upcoming",
      blurb: "The other 4★ leaked for 7.4: a Liyue Cryo catalyst with a Go-board kit. Her skill lays a board that drops White Stones to give the team CRIT Rate, Energy Recharge and damage. Leaks place her in the Lantern Rite free 4★ selector.",
      w: "Favonius Codex", wn: "No signature in the leaks. Favonius gives Energy and particles, so she can skip an Energy Recharge sands.",
      alts: [
        "The Widsith — crit damage and a large buff for her own damage",
        "Prototype Amber — cheap, heals and returns Energy",
        "Thrilling Tales of Dragon Slayers — team ATK on a budget"
      ],
      sets: [
        { name: "Empyrean Sojourn (4pc)", note: "Leaked 7.4 Enlightened support set: Skill or Burst hits give nearby Enlightened allies 30% All Elemental DMG for 10s." },
        { name: "Noblesse Oblige (4pc)", note: "Team ATK if nobody else carries it." }
      ],
      main: ["Sands: ATK% or Energy Recharge", "Goblet: Cryo DMG", "Circlet: CRIT Rate or CRIT DMG"],
      sub: "CRIT Rate / CRIT DMG > ATK% > Energy Recharge. Her passive already gives CRIT Rate, so a CRIT DMG circlet often balances better.",
      tal: "Elemental Skill > Elemental Burst > Normal Attack (leave at 1)",
      er: "No confirmed target. Burst costs 60 Energy; Favonius Codex or an Energy Recharge sands covers it.",
      spec: "Clearwater Jade — Chenyu Vale, Liyue", drop: "Treasure Hoarder Insignia series", boss: "7.4 field boss (Vagabond's Cracked Armor, leak)",
      weekly: "Profaned Sprout — Exalted Master of the Heretical Path",
      matNote: LEAK,
      teams: [
        { name: "Ganyu Freeze (beta trial)", members: ["Ganyu", "Qingping", "Shenhe", "Xingqiu"], note: "This was her leaked beta trial team; Xingqiu keeps the off-field stone timer busy." },
        { name: "Budget Liyue (leak)", members: ["Chongyun", "Qingping", "Xingqiu", "Bennett"], note: "No 5★ needed; Chongyun is Radiant Yang, Qingping is Profound Yin." },
        { name: "Double new 7.4 (leak)", members: ["Ganyu", "Pingmo", "Qingping", "Shenhe"], note: "Pingmo covers both Accord halves and frees a team slot." }
      ],
      tips: [
        "Leaked kit: her skill (Battle for the Throne) deals AoE Cryo and lays a game board. On-field hits drop a White Stone every 1.5s, off-field hits every 1.0s. Enemies on the board get Black Stone; at 4 White Stones she fires Capture (216%, much more against Black Stone targets).",
        "Burst (Phoenix-Wing Formation, 60 Energy): AoE Cryo, drops 1 to 4 White Stones depending on talent level, and clears Black Stones.",
        "Passive A1 (Subtle Foresight): each White Stone gives one random stack of +4% DMG, CRIT Rate or Energy Recharge, up to 4 per type (16% each) until the board ends.",
        "Passive A4: the first Capture after her Burst deals an extra 444% ATK.",
        "Constellations (leak): C1 board lasts 6s longer and drops an extra stone every 3s; C2 each Capture adds 25% Capture DMG (3 stacks); C4 a stone drop restores 5 Energy (6s cooldown); C6 Subtle Foresight buffs are 150% stronger.",
        "Annals of Enlightenment (leak): Qingping is Profound Yin. In Accord her stack cap rises from 4 to 6, and Grand Accord lets other Enlightened allies gain 75% of her buffs.",
        "Materials (leak): 168 Clearwater Jade, 46 Vagabond's Cracked Armor, Insignias 36/96/129, Prosperity books 9/63/114 and 18 Profaned Sprout.",
        "A December 2026 leak lists her in the Lantern Rite free 4★ selector, so you may get her without spending wishes."
      ]
    }
  ];

  window.__genshinAdd(specs);

  // Exact material checklists so each row shows an inventory icon where one exists.
  var MAT = {
    pingmo: [
      { k: "Ascension gems", v: "Varunada Lazurite series (Hydro)" },
      { k: "Local specialty", v: "Glaze Lily — Liyue" },
      { k: "Common drop", v: "Hilichurl Arrowhead series" },
      { k: "Ascension boss", v: "Blightmaw Ravager (Ravager's Broken Horn, 7.4 boss)" },
      { k: "Talent books", v: "Guide to Diligence — Taishan Mansion, Liyue" },
      { k: "Weekly boss", v: "Effulgent Illusion's Essence — Matrix of Eternally Transcendent Algorithms" }
    ],
    qingping: [
      { k: "Ascension gems", v: "Shivada Jade series (Cryo)" },
      { k: "Local specialty", v: "Clearwater Jade — Chenyu Vale, Liyue" },
      { k: "Common drop", v: "Treasure Hoarder Insignia series" },
      { k: "Ascension boss", v: "7.4 field boss (Vagabond's Cracked Armor, leak)" },
      { k: "Talent books", v: "Guide to Prosperity — Taishan Mansion, Liyue" },
      { k: "Weekly boss", v: "Profaned Sprout — Exalted Master of the Heretical Path" }
    ]
  };

  if (window.GAME_GENSHIN) {
    window.GAME_GENSHIN.characters.forEach(function (c) {
      if (MAT[c.id]) c.materials = MAT[c.id];
    });
  }
})();
