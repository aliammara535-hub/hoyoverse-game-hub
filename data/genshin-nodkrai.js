/* Genshin Impact — Nod-Krai (5.8–6.5) and Snezhnaya (6.7–7.3) build sheets.
   These two regions are the newest content in the game, so each sheet uses the gear names the
   community guides agree on and says plainly where a value is still unconfirmed. */
(function () {
  if (!window.__genshinAdd) return;

  var NK = "Nod-Krai talent and artifact domains (6.x). Nod-Krai is where the Moonsign and Lunar-reaction kits come from.";
  var SZ = "Snezhnaya talent and artifact domains (7.x). Snezhnaya is the 7.x region and the home of the Stellar-reaction kits.";
  var ER_UNKNOWN = "No fixed number is published yet — build Energy Recharge until the burst is ready every rotation.";

  var specs = [
    /* ---------------- Nod-Krai ---------------- */
    {
      id: "ineffa", name: "Ineffa", rarity: 5, element: "Electro", weapon: "Polearm", region: "Nod-Krai", ver: "5.8", role: "Sub-DPS",
      blurb: "A mechanical Nod-Krai unit with a constant companion. She turns Electro-Charged into Lunar-Charged and deals most of her damage off field.",
      w: "Fractured Halo", wn: "Her passive does the damage, so the weapon's passive matters more than raw ATK.",
      alts: ["Prospector's Shovel — Nod-Krai craftable with a Lunar-Charged line", "The Catch — free burst and skill damage", "Deathmatch — crit rate on a budget"],
      sets: [
        { name: "Aubade of Morningstar and Moon (4pc)", note: "Guide pick when Lunar-Charged carries the team's damage." },
        { name: "Silken Moon's Serenade (4pc)", note: "Strong alternative for her own damage; guides still disagree on which is first." }
      ],
      main: ["Sands: ATK%", "Goblet: ATK% or Electro DMG", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Energy Recharge. Do not chase Energy Recharge before C2.",
      tal: "Elemental Skill > Elemental Burst. Leave Normal Attack at 1 — her damage comes from passives, not swings.",
      er: "100–140% at C0. More only pays off if you need her buff up every rotation.",
      spec: "Nod-Krai regional specialties", drop: "Nod-Krai enemy drops", boss: "Nod-Krai field boss", weekly: "6.x weekly boss", note: NK,
      teams: [
        { name: "Lunar-Charged", members: ["Flins", "Ineffa", "Columbina", "Sucrose"], note: "Flins drives, Ineffa and Columbina convert Electro-Charged into Lunar-Charged." },
        { name: "Off-field sub-DPS", members: ["Any Electro DPS", "Ineffa", "Kazuha", "Bennett"], note: "Damage without stealing field time." }
      ],
      tips: ["Her companion keeps near-100% uptime, so her damage lives in passives — levelling Normal Attack is wasted resin.", "She converts Electro-Charged into Lunar-Charged; bring Hydro and Electro together.", "Pre-C2 do not force Energy Recharge; her buffs come from passives."]
    },
    {
      id: "lauma", name: "Lauma", rarity: 5, element: "Dendro", weapon: "Catalyst", region: "Nod-Krai", ver: "6.0", role: "Support",
      blurb: "The Nod-Krai Dendro catalyst who introduced Lunar-Bloom. She buffs the reaction and keeps it running from off field.",
      w: "Nightweaver's Looking Glass", wn: "Signature catalyst for her Lunar-Bloom buff; the free option is close.",
      alts: ["Etherlight Spindlelute — free, only a small step down", "Sacrificial Fragments — extra skill cast and EM", "Mappa Mare — cheap EM craftable"],
      sets: [
        { name: "Silken Moon's Serenade (4pc)", note: "Team EM tied to Moonsign — the default for Nod-Krai supports." },
        { name: "Deepwood Memories (4pc)", note: "Dendro shred if nobody else holds it." }
      ],
      main: ["Sands: Energy Recharge or Elemental Mastery", "Goblet: Elemental Mastery", "Circlet: Elemental Mastery"],
      sub: "Energy Recharge to burst every rotation > Elemental Mastery > CRIT",
      tal: "Elemental Burst ≈ Elemental Skill. Both carry the buff.",
      er: "180–230%. She has the highest Energy demand of the Nod-Krai supports.",
      spec: "Nod-Krai regional specialties", drop: "Nod-Krai enemy drops", boss: "Nod-Krai field boss", weekly: "6.x weekly boss", note: NK,
      teams: [
        { name: "Lunar-Bloom", members: ["Nefer", "Lauma", "Columbina", "Valeriy"], note: "Lauma buffs the reaction, Nefer spends it." },
        { name: "Dendro reactions", members: ["Nefer", "Lauma", "Fischl", "Sucrose"], note: "Budget shell without a second Nod-Krai 5★." }
      ],
      tips: ["Her quills scale on Elemental Mastery — EM on every slot is not a meme.", "Energy Recharge is her real gate; an ER sands is normal, not a compromise.", "The free Etherlight Spindlelute is a small step down from her signature."]
    },
    {
      id: "flins", name: "Flins", rarity: 5, element: "Electro", weapon: "Polearm", region: "Nod-Krai", ver: "6.0", role: "Main DPS",
      blurb: "A Nod-Krai Electro polearm carry built around Lunar-Charged. He needs a second Moonsign unit to switch the reaction on.",
      w: "Bloodsoaked Ruins", wn: "Signature polearm; his damage is Lunar-Charged, so reaction gear beats plain ATK.",
      alts: ["Prospector's Shovel — Nod-Krai craftable", "The Catch — free and still good", "Staff of the Scarlet Sands — EM and ATK conversion"],
      sets: [
        { name: "Night of the Sky's Unveiling (4pc)", note: "Crit rate and Lunar-reaction damage — the Nod-Krai DPS set." },
        { name: "Thundering Fury (4pc)", note: "Reaction-leaning fallback while you farm." }
      ],
      main: ["Sands: ATK% (EM with Staff of the Scarlet Sands)", "Goblet: ATK%", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Elemental Mastery > Energy Recharge",
      tal: "Elemental Burst > Elemental Skill",
      er: "110–135% — he needs two short bursts per rotation.",
      spec: "Nod-Krai regional specialties", drop: "Nod-Krai enemy drops", boss: "Nod-Krai field boss", weekly: "6.x weekly boss", note: NK,
      teams: [
        { name: "Lunar-Charged", members: ["Flins", "Columbina", "Ineffa", "Sucrose"], note: "The standard Moonsign core." },
        { name: "Electro carry", members: ["Flins", "Ineffa", "Xilonen", "Bennett"], note: "If you do not own Columbina yet." }
      ],
      tips: ["Almost all of his damage is Lunar-Charged, so Electro DMG% and generic DMG% are weak on him.", "He cannot switch the reaction on alone — bring a second Moonsign character.", "Energy Recharge buys comfort, not damage; two mini-bursts per rotation is the target."]
    },
    {
      id: "aino", name: "Aino", rarity: 4, element: "Hydro", weapon: "Claymore", region: "Nod-Krai", ver: "6.0", role: "Support",
      blurb: "The free Hydro claymore of the Nod-Krai debut. Low damage, strong off-field Hydro and Moonsign support.",
      w: "Favonius Greatsword", wn: "Particles for a burst support whose job is uptime.",
      alts: ["Master Key — craftable, cheap and fine", "Makhaira Aquamarine — EM and team ATK"],
      sets: [
        { name: "Silken Moon's Serenade (4pc)", note: "Team EM buff tied to Moonsign." },
        { name: "Noblesse Oblige (4pc)", note: "Team ATK after the burst." },
        { name: "Scroll of the Hero of Cinder City (4pc)", note: "Team elemental damage bonus, if nobody else holds it." }
      ],
      main: ["Sands: Energy Recharge or Elemental Mastery", "Goblet: Elemental Mastery", "Circlet: Elemental Mastery or CRIT Rate (Favonius)"],
      sub: "Energy Recharge > Elemental Mastery > CRIT only for Favonius",
      tal: "Elemental Burst > Elemental Skill",
      er: ER_UNKNOWN + " Her burst costs 50 Energy, 40 at C4.",
      spec: "Nod-Krai regional specialties", drop: "Nod-Krai enemy drops", boss: "Nod-Krai field boss", weekly: "6.x weekly boss", note: NK,
      teams: [
        { name: "Lunar-Charged budget", members: ["Flins", "Ineffa", "Aino", "Sucrose"], note: "Aino stands in for Columbina." },
        { name: "Free Hydro", members: ["Any DPS", "Aino", "Bennett", "Kazuha"], note: "A cheap Hydro applier with a small team buff." }
      ],
      tips: ["She is free from the Nod-Krai story — the cheapest Moonsign body you own.", "Her scalings are low: build Energy Recharge and Elemental Mastery, not damage.", "She cannot start Lunar reactions alone; she needs a Moonsign partner."]
    },
    {
      id: "nefer", name: "Nefer", rarity: 5, element: "Dendro", weapon: "Catalyst", region: "Nod-Krai", ver: "6.1", role: "Main DPS",
      blurb: "The Luna II Dendro catalyst headline. An on-field Lunar-Bloom carry who scales on Elemental Mastery alone.",
      w: "Reliquary of Truth", wn: "Signature catalyst for her Lunar-Bloom damage.",
      alts: ["Nightweaver's Looking Glass — EM catalyst already on your account", "Tome of the Eternal Flow — HP and charged-shot option", "Blackmarrow Lantern — free Nod-Krai catalyst"],
      sets: [
        { name: "Night of the Sky's Unveiling (4pc)", note: "Crit rate and Lunar-reaction damage — uncontested on her." },
        { name: "Gilded Dreams (4pc)", note: "EM alternative while you farm." }
      ],
      main: ["Sands: Elemental Mastery", "Goblet: Elemental Mastery", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "Elemental Mastery > CRIT > Energy Recharge",
      tal: "Elemental Skill > Elemental Burst",
      er: "100–110%. Her burst is filler, not the damage.",
      spec: "Nod-Krai regional specialties", drop: "Nod-Krai enemy drops", boss: "Nod-Krai field boss", weekly: "6.x weekly boss", note: NK,
      teams: [
        { name: "Lunar-Bloom", members: ["Nefer", "Lauma", "Columbina", "Valeriy"], note: "The full Nod-Krai support line." },
        { name: "No-Lauma shell", members: ["Nefer", "Columbina", "Fischl", "Sucrose"], note: "Still works if you skipped Lauma." }
      ],
      tips: ["She scales on Elemental Mastery, so EM sands and goblet are correct, not lazy.", "Skip Energy Recharge — her burst adds little to her damage.", "She wants the only Hydro on the team to be Columbina for clean Lunar-Bloom."]
    },
    {
      id: "jahoda", name: "Jahoda", rarity: 4, element: "Anemo", weapon: "Bow", region: "Nod-Krai", ver: "6.2", role: "Support",
      blurb: "A Nod-Krai Anemo bow who heals and shreds. The cheap Viridescent holder for Lunar teams.",
      w: "Favonius Warbow", wn: "Particles for the team; her job is uptime, not damage.",
      alts: ["Sacrificial Bow — extra skill cast", "Elegy for the End — team EM and ATK if you own it"],
      sets: [
        { name: "Viridescent Venerer (4pc)", note: "Swirl shred — the standard Anemo support set." },
        { name: "Deepwood Memories (4pc)", note: "Dendro shred in Nefer teams." },
        { name: "Silken Moon's Serenade (4pc)", note: "If Viridescent is already taken." }
      ],
      main: ["Sands: Energy Recharge or ATK%", "Goblet: ATK%", "Circlet: Healing Bonus or CRIT (Favonius)"],
      sub: "Energy Recharge to burst every rotation > ATK% > CRIT for Favonius",
      tal: "Elemental Burst > Elemental Skill",
      er: ER_UNKNOWN,
      spec: "Nod-Krai regional specialties", drop: "Nod-Krai enemy drops", boss: "Nod-Krai field boss", weekly: "6.x weekly boss", note: NK,
      teams: [
        { name: "Lunar-Bloom healer", members: ["Nefer", "Columbina", "Jahoda", "Lauma"], note: "Shred, healing and a cheap support slot." },
        { name: "Budget VV", members: ["Any DPS", "Jahoda", "Bennett", "Flex"], note: "Shred and grouping without Kazuha." }
      ],
      tips: ["She is the cheap Viridescent holder for anyone who skipped Kazuha.", "Build Energy Recharge, not crit damage.", "In a Nefer team, Deepwood Memories beats Viridescent when the Dendro shred is missing."]
    },
    {
      id: "columbina", name: "Columbina", rarity: 5, element: "Hydro", weapon: "Catalyst", region: "Nod-Krai", ver: "6.3", role: "Sub-DPS",
      blurb: "The Damselette of the Fatui Harbingers. A Hydro catalyst who buffs Lunar reactions and wants to be the only Hydro on the team.",
      w: "Nocturne's Curtain Call", wn: "Signature catalyst for her Lunar buff and off-field Hydro.",
      alts: ["Thrilling Tales of Dragon Slayers — team ATK on a 3★", "Sacrificial Fragments — extra skill cast", "Prototype Amber — HP and healing"],
      sets: [
        { name: "Silken Moon's Serenade (4pc)", note: "Team EM buff tied to Moonsign." },
        { name: "Aubade of Morningstar and Moon (4pc)", note: "Alternative Lunar-reaction set." }
      ],
      main: ["Sands: HP% or Energy Recharge", "Goblet: HP%", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > HP% to 35,000 HP > Energy Recharge",
      tal: "Elemental Skill > Elemental Burst",
      er: "130–200%. High in Lunar-Bloom teams, low if you burst every second rotation.",
      spec: "Nod-Krai regional specialties", drop: "Nod-Krai enemy drops", boss: "Nod-Krai field boss", weekly: "6.x weekly boss", note: NK,
      teams: [
        { name: "Lunar-Charged", members: ["Flins", "Ineffa", "Columbina", "Sucrose"], note: "The Nod-Krai core." },
        { name: "Lunar-Bloom", members: ["Nefer", "Lauma", "Columbina", "Valeriy"], note: "Hydro for the Bloom side." }
      ],
      tips: ["35,000 HP caps her Lunar buff — stop there and put the rest into crit.", "She wants to be the only Hydro in the team; a second Hydro dilutes the reaction.", "Her Energy cost is the main build problem before C1."]
    },
    {
      id: "illuga", name: "Illuga", rarity: 4, element: "Geo", weapon: "Polearm", region: "Nod-Krai", ver: "6.3", role: "Support",
      blurb: "A Nod-Krai Geo polearm buffer for Lunar-Crystallize teams. He buffs more than he damages.",
      w: "Favonius Lance", wn: "Particles for a pure burst support.",
      alts: ["Prospector's Shovel — Nod-Krai craftable", "Dragon's Bane — EM stat stick"],
      sets: [
        { name: "Silken Moon's Serenade (4pc)", note: "Moonsign team buff — his best set at C2 and above." },
        { name: "Scroll of the Hero of Cinder City (4pc)", note: "Team elemental damage if nobody else holds it." },
        { name: "Noblesse Oblige (4pc)", note: "Team ATK after the burst." }
      ],
      main: ["Sands: Energy Recharge or Elemental Mastery", "Goblet: Elemental Mastery", "Circlet: Elemental Mastery"],
      sub: "Energy Recharge > Elemental Mastery. Energy Recharge even on the sands is normal.",
      tal: "Elemental Burst only. Skill and Normal Attack stay low.",
      er: "180–240%.",
      spec: "Nod-Krai regional specialties", drop: "Nod-Krai enemy drops", boss: "Nod-Krai field boss", weekly: "6.x weekly boss", note: NK,
      teams: [
        { name: "Lunar-Crystallize", members: ["Zibai", "Illuga", "Columbina", "Zhongli"], note: "Zibai drives, Illuga buffs the reaction." },
        { name: "Geo support", members: ["Linnea", "Illuga", "Zhongli", "Flex"], note: "Shard generation plus a cheap buff." }
      ],
      tips: ["He is a buffer, not a damage dealer — treat his crit stats as irrelevant.", "Energy Recharge above 180% first, Elemental Mastery second.", "His best set only beats Scroll once he is C2; before that, Scroll is fine."]
    },
    {
      id: "linnea", name: "Linnea", rarity: 5, element: "Geo", weapon: "Bow", region: "Nod-Krai", ver: "6.5", role: "Sub-DPS",
      blurb: "A Nod-Krai Geo bow who fights with Lumi. Off-field Geo damage plus a team buff and a heal.",
      w: "Golden Frostbound Oath", wn: "Signature bow for her off-field Geo damage and buff.",
      alts: ["Favonius Warbow — particles for the burst heal", "Sacrificial Bow — extra skill cast"],
      sets: [
        { name: "Aubade of Morningstar and Moon (4pc)", note: "Lunar-reaction damage on top of her own Geo damage." },
        { name: "Husk of Opulent Dreams (4pc)", note: "DEF and Geo damage fallback." }
      ],
      main: ["Sands: DEF% or Energy Recharge", "Goblet: DEF%", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > DEF% > Energy Recharge only if you need her heal",
      tal: "Elemental Skill > Elemental Burst (the burst is optional).",
      er: "Only if you use her burst heal — there is no published target.",
      spec: "Nod-Krai regional specialties", drop: "Nod-Krai enemy drops", boss: "Nod-Krai field boss", weekly: "6.x weekly boss", note: NK,
      teams: [
        { name: "Lunar-Crystallize", members: ["Zibai", "Linnea", "Illuga", "Flex"], note: "The Geo shard core." },
        { name: "Geo off-field", members: ["Any Geo DPS", "Linnea", "Zhongli", "Bennett"], note: "Off-field Geo plus a shield." }
      ],
      tips: ["She scales on DEF, so DEF% sands and goblet are correct.", "Her burst is a heal, not damage — skip Energy Recharge if you do not need it.", "She is the off-field Geo partner for Zibai, not a main DPS."]
    },

    /* ---------------- Snezhnaya ---------------- */
    {
      id: "sandrone", name: "Sandrone", rarity: 5, element: "Cryo", weapon: "Claymore", region: "Snezhnaya", ver: "6.7", role: "Main DPS",
      blurb: "The Marionette of the Fatui Harbingers. An on-field Cryo claymore who enables Stellar-Conduct for her own team.",
      w: "A Teaspoon of Transcendence", wn: "Signature claymore; her charged attacks carry the damage.",
      alts: ["Serpent Spine — battle-pass crit damage", "Favonius Greatsword — Energy for the team", "Snow-Tombed Starsilver — free physical/Cryo option"],
      sets: [
        { name: "Disenchantment in Deep Shadow (4pc)", note: "The Stellar-Conduct damage set." },
        { name: "Blizzard Strayer (4pc)", note: "Freeze fallback." }
      ],
      main: ["Sands: ATK%", "Goblet: ATK%", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Energy Recharge",
      tal: "Normal Attack > Elemental Burst > Elemental Skill. Her charged attacks matter.",
      er: "100–140% — 100–130% in triple Cryo, 140–150% with one Electro plus a flex.",
      spec: "Snezhnaya regional specialties", drop: "Fatui insignia", boss: "Snezhnaya field boss", weekly: "7.x weekly boss", note: SZ,
      teams: [
        { name: "Stellar-Conduct", members: ["Sandrone", "Odette", "Yae Miko", "Qiqi"], note: "Cryo and Electro together switch the reaction on." },
        { name: "Harbinger core", members: ["Sandrone", "Odette", "Mitya", "Alyosha"], note: "Sandrone's own enabler plus a cheap support." }
      ],
      tips: ["She is the only native Stellar-Conduct enabler for her archetype — build the team around it.", "Her damage is in charged attacks, so the Normal Attack talent is not wasted.", "Triple Cryo lowers her Energy need a lot; a mixed team needs more."]
    },
    {
      id: "odette", name: "Odette", rarity: 5, element: "Cryo", weapon: "Sword", region: "Snezhnaya", ver: "7.0", role: "Sub-DPS",
      blurb: "A Snezhnaya Cryo sword from the 7.0 launch. An off-field turret who buffs Stellar damage.",
      w: "Whitelake Frostfeather", wn: "Signature sword for her off-field skill damage.",
      alts: ["Favonius Sword — Energy for the team", "The Black Sword — crit rate and healing"],
      sets: [
        { name: "Heart of the Furnace (4pc)", note: "Off-field Stellar damage; Disenchantment only if she has to deal the Stellar-Conduct damage herself." },
        { name: "Blizzard Strayer (4pc)", note: "Freeze fallback." }
      ],
      main: ["Sands: ATK%", "Goblet: ATK%", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Energy Recharge",
      tal: "Elemental Skill only. Skip the burst.",
      er: "Not needed — she never has to burst. Put everything into damage.",
      spec: "Snezhnaya regional specialties", drop: "Fatui insignia", boss: "Snezhnaya field boss", weekly: "7.x weekly boss", note: SZ,
      teams: [
        { name: "Stellar-Conduct", members: ["Sandrone", "Odette", "Yae Miko", "Qiqi"], note: "Odette is the off-field half of the core." },
        { name: "Stellar-Swirl", members: ["Vesna", "Odette", "Vodyanitsa", "Faruzan"], note: "Odette buffs the Swirl side." }
      ],
      tips: ["Press her skill twice and leave — that is the whole kit.", "Skipping the burst means Energy Recharge is a dead stat on her.", "Heart of the Furnace is the default unless nobody else brings Stellar damage."]
    },
    {
      id: "alyosha", name: "Alyosha", rarity: 4, element: "Electro", weapon: "Polearm", region: "Snezhnaya", ver: "7.0", role: "Support",
      blurb: "A Snezhnaya Electro polearm from 7.0. A Stellar-Conduct buff and heal support who is Energy hungry.",
      w: "Symphonist of Scents", wn: "Support polearm with a team buff; Favonius Lance is the Energy answer.",
      alts: ["Favonius Lance — the cheaper, safer pick", "Kitain Cross Spear — craftable EM"],
      sets: [
        { name: "Heart of the Furnace (4pc)", note: "Stellar damage buff for the team." },
        { name: "Noblesse Oblige (4pc)", note: "Team ATK alternative." }
      ],
      main: ["Sands: Energy Recharge or ATK%", "Goblet: ATK%", "Circlet: ATK% or CRIT (Favonius)"],
      sub: "Energy Recharge > ATK% > CRIT only for Favonius",
      tal: "Elemental Skill > Elemental Burst (the burst is optional at low constellations).",
      er: "180–250%. C1 drops his burst cost to 55.",
      spec: "Snezhnaya regional specialties", drop: "Fatui insignia", boss: "Snezhnaya field boss", weekly: "7.x weekly boss", note: SZ,
      teams: [
        { name: "Stellar-Conduct", members: ["Sandrone", "Odette", "Mitya", "Alyosha"], note: "Electro resonance and a cheap heal." },
        { name: "Snezhnaya core", members: ["Odette", "Alyosha", "Bennett", "Flex"], note: "Regional synergy from 7.0." }
      ],
      tips: ["He is very Energy hungry — Favonius Lance is often better than his signature.", "At C6 he is competitive with the standard Cryo healers.", "His buff needs Stellar-Conduct on the field to do anything."]
    },
    {
      id: "vesna", name: "Vesna", rarity: 5, element: "Anemo", weapon: "Sword", region: "Snezhnaya", ver: "7.1", role: "Main DPS",
      blurb: "A Snezhnaya Anemo sword carry from 7.1. An on-field Stellar-Swirl driver.",
      w: "Beyond the Chrysalis", wn: "Signature sword for her Stellar-Swirl damage.",
      alts: ["Freedom-Sworn — team buff", "The Black Sword — crit and healing"],
      sets: [
        { name: "Scarlet Proof (4pc)", note: "Her dedicated Stellar-Swirl set." },
        { name: "Viridescent Venerer (4pc)", note: "Swirl shred fallback while you farm." }
      ],
      main: ["Sands: ATK%", "Goblet: ATK%", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Energy Recharge",
      tal: "Elemental Skill > Elemental Burst",
      er: "Not needed in her own teams. 120–130% only when Faruzan is in the party.",
      spec: "Snezhnaya regional specialties", drop: "Fatui insignia", boss: "Snezhnaya field boss", weekly: "7.x weekly boss", note: SZ,
      teams: [
        { name: "Stellar-Swirl", members: ["Vesna", "Odette", "Vodyanitsa", "Faruzan"], note: "The 7.1 team the kit was written for." },
        { name: "Anemo carry", members: ["Vesna", "Faruzan", "Bennett", "Zhongli"], note: "Anemo shred plus a shield." }
      ],
      tips: ["She drives Stellar-Swirl, so she needs Hydro or Cryo application from the team.", "Do not build Energy Recharge unless Faruzan is in the party.", "Scarlet Proof is a real damage jump over Viridescent; farm it."]
    },
    {
      id: "vodyanitsa", name: "Vodyanitsa", rarity: 5, element: "Hydro", weapon: "Catalyst", region: "Snezhnaya", ver: "7.1", role: "Support",
      blurb: "A Snezhnaya Hydro catalyst healer who shreds resistance and enables Freeze and Stellar-Swirl.",
      w: "Hymn of the Maelstrom", wn: "Signature catalyst; HP scaling and team utility.",
      alts: ["Thrilling Tales of Dragon Slayers — a real 3★ pick for team ATK", "Prototype Amber — HP and healing"],
      sets: [
        { name: "Tenacity of the Millelith (4pc)", note: "HP and team ATK on her skill." },
        { name: "Scroll of the Hero of Cinder City (4pc)", note: "Elemental damage bonus if nobody else holds it." }
      ],
      main: ["Sands: HP%", "Goblet: HP%", "Circlet: HP%"],
      sub: "HP% to 65,000 > Energy Recharge only if you burst",
      tal: "Elemental Skill > Elemental Burst (the burst is optional).",
      er: "Only if you use her burst — there is no published target.",
      spec: "Snezhnaya regional specialties", drop: "Fatui insignia", boss: "Snezhnaya field boss", weekly: "7.x weekly boss", note: SZ,
      teams: [
        { name: "Stellar-Swirl", members: ["Vesna", "Odette", "Vodyanitsa", "Faruzan"], note: "Hydro for the Swirl side plus healing." },
        { name: "Freeze", members: ["Any Cryo DPS", "Vodyanitsa", "Kazuha", "Shenhe"], note: "Hydro application and healing." }
      ],
      tips: ["65,000 HP caps her buff — stop there.", "Thrilling Tales is a legitimate weapon if you only want the ATK buff.", "Her skill uptime is the build; the burst is optional."]
    },
    {
      id: "mitya", name: "Mitya", rarity: 5, element: "Electro", weapon: "Catalyst", region: "Snezhnaya", ver: "7.2", role: "Main DPS", status: "new",
      blurb: "The 7.2 Electro catalyst headline. An on-field Stellar-Conduct damage dealer who can also work off field.",
      w: "Starsealed Edict", wn: "Signature catalyst for Stellar-Conduct damage.",
      alts: ["Sacrificial Jade — crit and HP", "The Widsith", "Mappa Mare — EM craftable"],
      sets: [
        { name: "Disenchantment in Deep Shadow (4pc)", note: "Stellar-Conduct damage set." },
        { name: "Gilded Dreams (4pc)", note: "EM alternative while you farm." }
      ],
      main: ["Sands: Elemental Mastery", "Goblet: Elemental Mastery", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > Elemental Mastery > Energy Recharge",
      tal: "Normal Attack > Elemental Burst > Elemental Skill",
      er: "None with three Electro units. Add 20–40% in mixed teams.",
      spec: "Snezhnaya regional specialties", drop: "Fatui insignia", boss: "Snezhnaya field boss", weekly: "7.x weekly boss", note: SZ,
      teams: [
        { name: "Stellar-Conduct", members: ["Mitya", "Odette", "Sucrose", "Diona"], note: "Electro and Cryo for the reaction." },
        { name: "Sandrone Electro slot", members: ["Sandrone", "Odette", "Mitya", "Qiqi"], note: "He replaces Yae Miko if you do not own her." }
      ],
      tips: ["Elemental Mastery is his damage stat, so EM sands and goblet are correct.", "With three Electro units he needs no Energy Recharge at all.", "He slots into Sandrone teams as the Electro half of Stellar-Conduct."]
    },
    {
      id: "valeriy", name: "Valeriy", rarity: 4, element: "Electro", weapon: "Sword", region: "Snezhnaya", ver: "7.2", role: "Support", status: "new",
      blurb: "The 7.2 Electro sword support. A buff and shield unit who wants Stellar-Conduct on the field.",
      w: "Summit Shaper", wn: "ATK sword; his buff converts his own ATK into a team buff.",
      alts: ["Favonius Sword — Energy for the team", "Amenoma Kageuchi — craftable Energy"],
      sets: [
        { name: "Heart of the Furnace (4pc)", note: "Stellar damage buff for the team." },
        { name: "Noblesse Oblige (4pc)", note: "Team ATK alternative." },
        { name: "Instructor (4pc)", note: "Cheap EM buff for reaction teams." }
      ],
      main: ["Sands: Energy Recharge or ATK%", "Goblet: ATK%", "Circlet: ATK%"],
      sub: "ATK% > Energy Recharge > CRIT only for Favonius",
      tal: "Normal Attack > Elemental Skill",
      er: ER_UNKNOWN,
      spec: "Snezhnaya regional specialties", drop: "Fatui insignia", boss: "Snezhnaya field boss", weekly: "7.x weekly boss", note: SZ,
      teams: [
        { name: "Lunar-Bloom", members: ["Nefer", "Lauma", "Columbina", "Valeriy"], note: "C2 gives the team 100 EM plus Instructor." },
        { name: "Stellar-Conduct", members: ["Sandrone", "Odette", "Mitya", "Valeriy"], note: "Buff slot for a Stellar team." }
      ],
      tips: ["His buff uses flat ATK, so ATK% on every slot is the build.", "C2 is the constellation that makes him a real team buffer.", "He needs Stellar-Conduct on the field for his own damage line."]
    },
    {
      id: "anastasya", name: "Anastasya", rarity: 5, element: "Cryo", weapon: "Bow", region: "Snezhnaya", ver: "7.3", role: "Main DPS", status: "new",
      blurb: "The Tsaritsa, playable since 7.3, with two combat stances. A Cryo bow that can carry on field or buff Stellar damage from off field.",
      w: "Silverdawn", wn: "Announced signature bow for her damage stance.",
      alts: ["Breezeborne Refrain — rated higher than the signature for support teams at R5", "Amos' Bow — charged-shot damage"],
      sets: [
        { name: "Epochal Advent (4pc)", note: "Generalist 7.3 set announced with her." },
        { name: "Disenchantment in Deep Shadow (4pc)", note: "Stellar-Conduct option for the support stance." }
      ],
      main: ["Sands: ATK%", "Goblet: ATK%", "Circlet: CRIT Rate / CRIT DMG"],
      sub: "CRIT > ATK% > Energy Recharge",
      tal: "On field: Normal Attack > Elemental Skill > Elemental Burst. Support: Burst first.",
      er: "100–140% in the on-field stance, 130–180% as an off-field Stellar support.",
      spec: "Snezhnaya regional specialties", drop: "Fatui insignia", boss: "Snezhnaya field boss", weekly: "7.3 weekly boss", note: SZ + " Live since 16 December 2026.",
      teams: [
        { name: "Snezhnaya core", members: ["Anastasya", "Odette", "Danica", "Mitya"], note: "The 7.3 cast: Cryo carry, Cryo sub-DPS, Electro support." },
        { name: "Stellar support", members: ["Any Stellar DPS", "Anastasya", "Danica", "Flex"], note: "Her off-field stance buffs Stellar damage." }
      ],
      tips: ["Two stances means two builds: on-field wants crit, support wants Energy Recharge.", "For the support stance, Breezeborne Refrain at R5 beats her signature.", "Live since 16 December 2026 — numbers can still move with later patches."]
    },
    {
      id: "danica", name: "Danica", rarity: 5, element: "Electro", weapon: "Claymore", region: "Snezhnaya", ver: "7.3", role: "Support", status: "new",
      blurb: "The Head Maid of Zapolyarny Palace, playable since 7.3. An Electro claymore support with resistance shred, a shield and a flat ATK buff.",
      w: "Torrents of Spring", wn: "Announced signature claymore for her buff line.",
      alts: ["Favonius Greatsword — Energy for the team", "Sacrificial Greatsword — extra skill cast"],
      sets: [
        { name: "Tenacity of the Millelith (4pc)", note: "HP and team ATK — the support pick." },
        { name: "Disenchantment in Deep Shadow (4pc)", note: "Only if you play her on field." }
      ],
      main: ["Sands: Energy Recharge", "Goblet: ATK%", "Circlet: ATK%"],
      sub: "Energy Recharge > ATK% > CRIT only for Favonius",
      tal: "Elemental Burst > Elemental Skill",
      er: "160–250%. The lower end is typical once her constellations land.",
      spec: "Snezhnaya regional specialties", drop: "Fatui insignia", boss: "Snezhnaya field boss", weekly: "7.3 weekly boss", note: SZ + " Live since 16 December 2026.",
      teams: [
        { name: "Snezhnaya core", members: ["Anastasya", "Odette", "Danica", "Mitya"], note: "Shield, shred and ATK for the Cryo carries." },
        { name: "Stellar support", members: ["Sandrone", "Odette", "Danica", "Flex"], note: "Electro for Stellar-Conduct with a shield." }
      ],
      tips: ["Her ATK buff snapshots and caps at 4,000 ATK — check your snapshot order.", "Tenacity is the support set; Disenchantment is only for on-field play.", "She is the Electro half of the 7.3 Stellar team."]
    }
  ];

  window.__genshinAdd(specs);

  /* Exact material checklist per character, so every row resolves to an inventory icon. */
  var GEMS = {
    Pyro: "Agnidus Agate series (Pyro)", Hydro: "Varunada Lazurite series (Hydro)",
    Electro: "Vajrada Amethyst series (Electro)", Cryo: "Shivada Jade series (Cryo)",
    Anemo: "Vayuda Turquoise series (Anemo)", Geo: "Prithiva Topaz series (Geo)",
    Dendro: "Nagadus Emerald series (Dendro)"
  };

  var MAT = {
    ineffa: { spec: "Glowing Hornshroom", drop: "Sentry's Wooden Whistle", boss: "Secret Source Airflow Accumulator", books: "Guide to Conflict — Blazing Ruins, Natlan", weekly: "Eroded Sunfire — Lord of Eroded Primal Fire" },
    lauma: { spec: "Moonfall Silver", drop: "Tattered Warrant", boss: "Radiant Moonfly (Lightbearing Scale-Feather)", books: "Guide to Moonlight — Lightless Capital, Nod-Krai", weekly: "Eroded Scale-Feather — Lord of Eroded Primal Fire" },
    flins: { spec: "Frostlamp Flower", drop: "Broken Drive Shaft", boss: "Knuckle Duckle (Precision Kuuvahki Stamping Die)", books: "Guide to Vagrancy — Lightless Capital, Nod-Krai", weekly: "Ascended Sample: Queen — The Game Before the Gate" },
    aino: { spec: "Portable Bearing", drop: "Broken Drive Shaft", boss: "Knuckle Duckle (Precision Kuuvahki Stamping Die)", books: "Guide to Elysium — Lightless Capital, Nod-Krai", weekly: "Silken Feather — The Knave" },
    nefer: { spec: "Moonfall Silver", drop: "Tattered Warrant", boss: "Frostnight Herra (Radiant Antler)", books: "Guide to Elysium — Lightless Capital, Nod-Krai", weekly: "Ascended Sample: Rook — The Game Before the Gate" },
    jahoda: { spec: "Portable Bearing", drop: "Broken Drive Shaft", boss: "Radiant Moonfly (Lightbearing Scale-Feather)", books: "Guide to Vagrancy — Lightless Capital, Nod-Krai", weekly: "Ascended Sample: Knight — The Game Before the Gate" },
    columbina: { spec: "Winter Icelea", drop: "Slime Condensate", boss: "Frostnight Herra (Radiant Antler)", books: "Guide to Moonlight — Lightless Capital, Nod-Krai", weekly: "Mask of the Virtuous Doctor — Heretic of the False Moon" },
    illuga: { spec: "Pine Amber", drop: "Broken Drive Shaft", boss: "Super-Heavy Landrover (Cyclic Military Kuuvahki Core)", books: "Guide to Elysium — Lightless Capital, Nod-Krai", weekly: "Eroded Horn — Lord of Eroded Primal Fire" },
    linnea: { spec: "Etherwing Moth", drop: "Tattered Warrant", boss: "Plume of the Fallen Watcher", books: "Guide to Vagrancy — Lightless Capital, Nod-Krai", weekly: "Elixir of the Heretic — Heretic of the False Moon" },
    sandrone: { spec: "Subdetection Unit", drop: "Broken Drive Shaft", boss: "Plume of the Fallen Watcher", books: "Guide to Vagrancy — Lightless Capital, Nod-Krai", weekly: "Madman's Restraint — Heretic of the False Moon" },
    odette: { spec: "Frostfairy Flower", drop: "Ethereal Glimmershard", boss: "Immortal Construct (Unscorched Blossom Branch)", books: "Guide to Charity — Relics of the Fallen Grace, Snezhnaya", weekly: "Twisted Withered Branch — Exalted Master of the Heretical Path" },
    alyosha: { spec: "Flockingweed", drop: "Chimeric Core", boss: "Chimeric Winged Lion (Severed Tail of the Sky-Roamer)", books: "Guide to Fortitude — Relics of the Fallen Grace, Snezhnaya", weekly: "Elixir of the Heretic — Heretic of the False Moon" },
    vesna: { spec: "Golden Fern", drop: "Ethereal Glimmershard", boss: "Guardian Blade of Drifting Snow (Vagabond's Cracked Armor)", books: "Guide to Glory — Relics of the Fallen Grace, Snezhnaya", weekly: "Profaned Sprout — Exalted Master of the Heretical Path" },
    vodyanitsa: { spec: "Frostfairy Flower", drop: "Chimeric Core", boss: "Immortal Construct (Unscorched Blossom Branch)", books: "Guide to Fortitude — Relics of the Fallen Grace, Snezhnaya", weekly: "Madman's Restraint — Heretic of the False Moon" },
    mitya: { spec: "Kristallfold", drop: "Chimeric Core", boss: "Wavebinder (Shattered Stability Anchor)", books: "Guide to Charity — Relics of the Fallen Grace, Snezhnaya", weekly: "Mask of the Virtuous Doctor — Heretic of the False Moon" },
    valeriy: { spec: "Fairy Wormwood", drop: "Ethereal Glimmershard", boss: "Chimeric Winged Lion (Severed Tail of the Sky-Roamer)", books: "Guide to Glory — Relics of the Fallen Grace, Snezhnaya", weekly: "Counterfeit Resin — Exalted Master of the Heretical Path" },
    anastasya: { spec: "Fairy Wormwood", drop: "Chimeric Core", boss: "Wavebinder (Shattered Stability Anchor)", books: "Guide to Charity — Relics of the Fallen Grace, Snezhnaya", weekly: "7.3 trounce domain talent material — check in-game" },
    danica: { spec: "Flockingweed", drop: "Ethereal Glimmershard", boss: "Chimeric Shellspinner (7.3 boss drop — check in-game)", books: "Guide to Glory — Relics of the Fallen Grace, Snezhnaya", weekly: "Twisted Withered Branch — Exalted Master of the Heretical Path" }
  };

  if (window.GAME_GENSHIN) {
    window.GAME_GENSHIN.characters.forEach(function (c) {
      var m = MAT[c.id];
      if (!m) return;
      c.materials = [
        { k: "Ascension gems", v: GEMS[c.element] || "Elemental ascension gems" },
        { k: "Local specialty", v: m.spec },
        { k: "Common drop", v: m.drop },
        { k: "Ascension boss", v: m.boss },
        { k: "Talent books", v: m.books },
        { k: "Weekly boss", v: m.weekly }
      ];
    });
  }
})();
