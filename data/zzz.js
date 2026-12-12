/* Zenless Zone Zero data — checked against Version 3.4 "The Finality of the Day" */
window.GAME_ZZZ = {
  id: "zzz",
  name: "Zenless Zone Zero",
  short: "Zenless",
  accent: "#f5d90a",
  image: "assets/img/zzz.jpg",
  genre: "Urban fantasy action RPG",
  tagline: "Fast tag-team combat where Daze windows and Attribute Anomaly decide the fight.",
  releaseYear: "2024",
  version: "Version 3.4 — The Finality of the Day",
  versionNote: "3.4 (December 2) closes the Roscaelifer arc, adds Sunbringer — the first Enchainer Agent — and starts the Honkai: Star Rail crossover with Robin (free S-Rank) and Kafka.",
  lead: "New Eridu's Proxies fight in Hollows with three Agents at once — build Daze, then cash it in during a Stun window.",
  description: [
    "Zenless Zone Zero is HoYoverse's urban fantasy action RPG. You take a team of three Agents into Hollows and fight in real time, switching characters on the fly. Combat is fast, animation-cancelled and built around two clocks: Daze and Anomaly.",
    "Hitting an enemy builds Daze. When the Daze bar fills, the enemy is Stunned and takes a big damage bonus for a short window — that window is where all your damage is supposed to happen. Separately, elemental attacks build Attribute Anomaly, which triggers a status effect (Assault, Burn, Shock, Freeze, Corruption, Frostbite) with its own damage.",
    "Gear is a W-Engine plus six Drive Discs: a 4-piece set and a 2-piece set. Unlike Genshin, discs can be farmed by slot with the right set, so builds are more targeted. Crit Attack Agents and Anomaly Agents want completely different stats, and mixing them wastes both."
  ],
  systems: [
    { title: "Daze and Stun windows", text: "Stun Agents build Daze fast; when the bar breaks, the enemy is stunned and takes increased damage. Every rotation should end with your Attack Agent spending the stun window." },
    { title: "Attribute Anomaly", text: "Applying enough of one Attribute triggers its anomaly. Anomaly Proficiency scales the damage, Anomaly Mastery scales how fast it triggers. Disorder — triggering a second anomaly while the first is active — is a whole damage archetype." },
    { title: "Energy and Ultimates", text: "Ultimates are per-Agent and share a Decibel gauge. Save the ultimate for the stun window; casting it on an unstunned boss throws away the multiplier." },
    { title: "Chain attacks and assists", text: "Switching at the right moment triggers an assist or a chain attack, which is both damage and a free daze contribution. The tag system is the skill ceiling of the game." },
    { title: "Specialty", text: "Attack, Stun, Anomaly, Support and Defense describe what an Agent contributes. A team normally runs one Stun, one Attack or Anomaly carry, and one Support/Defense." }
  ],
  facts: [
    { label: "Developer", value: "HoYoverse" },
    { label: "Released", value: "July 4, 2024" },
    { label: "Platforms", value: "PC, PS5, iOS, Android, Xbox Series X|S" },
    { label: "Team size", value: "3 Agents, real-time tag switching" },
    { label: "Attributes", value: "Physical, Fire, Ice, Electric, Ether, Frost" },
    { label: "Endgame", value: "Shiyu Defense, Deadly Assault, Hollow Zero" }
  ],
  gearLabel: "W-Engine",
  setLabel: "Drive Disc sets",
  energyLabel: "Stat / Energy target",
  universalTip: "Learn the stun window before you farm anything. A team with a good Stun Agent and a well-timed ultimate beats better discs on a bad rotation — and discs are the least efficient place to spend your energy early.",
  characters: [
    {
      id: "ellen", name: "Ellen Joe", rarity: 5, element: "Ice", role: "Attack", gearType: "Attack", status: "available", version: "1.0",
      blurb: "The Cunning Hares' shark-maid. An Ice Attack Agent with a fast, mobile combo and a burst built for stun windows.",
      build: {
        best: "Deep Sea Visitor", bestNote: "Crit rate and Ice damage; her signature and a large share of her ceiling.",
        alts: ["Marcato Desire — event Attack W-Engine", "Cannon Rotor — crit rate stat stick", "Housekeeper — budget crit option"],
        sets: [{ name: "Branch & Blade Song (4pc)", note: "Ice damage and crit damage; her best set by a wide margin." }, { name: "Polar Metal (4pc)", note: "Anomaly-leaning Ice set — only if you are running her in a Freeze/Disorder comp." }],
        main: ["Slot 4: CRIT Rate / CRIT DMG", "Slot 5: Ice DMG", "Slot 6: ATK%"],
        sub: "CRIT Rate ≈ CRIT DMG > ATK% > PEN",
        talents: "Basic Attack > Special > Ultimate; level the core passive for Ice shred",
        energy: "Aim for 50%+ crit rate before crit damage. Energy Regen only matters for ultimate uptime."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny (Routine Cleanup)" },
        { k: "Skill materials", v: "Expert Challenge — Attack-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Branch & Blade Song / Polar Metal" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Ice stun burst", members: ["Ellen Joe", "Lycaon", "Soukaku"], note: "Lycaon builds daze and shreds Ice resistance; Soukaku buffs ATK. The launch Ice team and still strong." },
        { name: "Mono Ice", members: ["Ellen Joe", "Lycaon", "Astra Yao"], note: "Astra's healing and buffs replace Soukaku for a safer, higher-ceiling version." }
      ],
      tips: ["Her charged attack and shark-nado are the damage; the basic string is just setup.", "Hold the special to extend the spin — it is her best daze contribution too.", "She wants a Stun Agent; Ellen without a stun window loses a huge multiplier."]
    },
    {
      id: "zhu-yuan", name: "Zhu Yuan", rarity: 5, element: "Ether", role: "Attack", gearType: "Attack", status: "available", version: "1.0",
      blurb: "Public Security's rising star. An Ether Attack Agent who converts her shotgun's Ether rounds into a rapid-fire burst.",
      build: {
        best: "Riot Suppressor Mark VI", bestNote: "Crit and Ether damage; built for her enhanced-shot burst.",
        alts: ["Starlight Engine — free Attack W-Engine", "Cannon Rotor — crit rate", "Marcato Desire — event option"],
        sets: [{ name: "Chaotic Metal (4pc)", note: "Ether damage and crit; her set." }, { name: "Woodpecker Electro (4pc)", note: "Generic crit set while farming Chaotic Metal." }],
        main: ["Slot 4: CRIT Rate / CRIT DMG", "Slot 5: Ether DMG", "Slot 6: ATK%"],
        sub: "CRIT > ATK% > PEN",
        talents: "Basic Attack > Ultimate > Special",
        energy: "Crit rate 50%+ before crit damage; she is a pure crit DPS."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Attack-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Chaotic Metal" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Ether public security", members: ["Zhu Yuan", "Qingyi", "Nicole"], note: "Qingyi's daze plus Nicole's defence shred; the classic launch team." },
        { name: "Ether burst", members: ["Zhu Yuan", "Qingyi", "Astra Yao"], note: "Trade Nicole's shred for Astra's buffs if you need survivability." }
      ],
      tips: ["Her enhanced rounds come from the special; fire them inside the stun window.", "Nicole's shred is a real damage multiplier — do not skip her.", "She is single-target leaning; bring AoE elsewhere for wave content."]
    },
    {
      id: "nekomata", name: "Nekomiya Mana", rarity: 5, element: "Physical", role: "Attack", gearType: "Attack", status: "available", version: "1.0",
      blurb: "The Cunning Hares' cat-eared brawler. A Physical Attack Agent with fast multi-hit combos and a dash-heavy kit.",
      build: {
        best: "Steel Cushion", bestNote: "Physical damage and crit — her signature.",
        alts: ["Marcato Desire — event Attack W-Engine", "Street Superstar — budget crit", "Cannon Rotor — crit rate"],
        sets: [{ name: "Fanged Metal (4pc)", note: "Physical damage and Assault synergy." }, { name: "Woodpecker Electro (4pc)", note: "Crit-focused alternative for pure Attack builds." }],
        main: ["Slot 4: CRIT Rate / CRIT DMG", "Slot 5: Physical DMG", "Slot 6: ATK%"],
        sub: "CRIT > ATK% > PEN",
        talents: "Basic Attack > Special > Ultimate",
        energy: "Standard crit DPS stat line; Energy Regen is a low priority."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Attack-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Fanged Metal" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Cunning Hares", members: ["Nekomata", "Anby", "Nicole"], note: "The story team: Anby stuns, Nicole shreds, Nekomata bursts." },
        { name: "Physical assault", members: ["Nekomata", "Lycaon", "Lucy"], note: "Lucy's buffs plus a stun window for her fast combo." }
      ],
      tips: ["Her dash cancels are the damage — do not just hold the basic attack.", "She is a launch unit: strong, but newer Attack Agents out-scale her.", "Pair with a Physical anomaly applier for Assault damage on top."]
    },
    {
      id: "lycaon", name: "Von Lycaon", rarity: 5, element: "Ice", role: "Stun", gearType: "Stun", status: "available", version: "1.0",
      blurb: "The Victoria Housekeeping butler. An Ice Stun Agent with the cleanest daze rotation in the game and an Ice resistance shred.",
      build: {
        best: "The Restrained", bestNote: "Impact and Ice damage; his signature support-Stun engine.",
        alts: ["Steam Oven — free Stun W-Engine", "Precious Fossilized Core — Impact option", "Hellfire Gears — if you want more personal damage"],
        sets: [{ name: "Shockstar Disco (4pc)", note: "Impact — daze builds faster, which is his entire job." }, { name: "Swing Jazz (4pc)", note: "Energy and team damage buff if your rotation is ultimate-gated." }],
        main: ["Slot 4: CRIT Rate / ATK% (he does not need crit)", "Slot 5: Ice DMG", "Slot 6: Impact"],
        sub: "Impact > ATK% > CRIT (only for his own damage)",
        talents: "Basic Attack > Special; his core passive (Ice shred) is the real value",
        energy: "Impact on slot 6 is the single most important stat. 100%+ Energy Regen if you run Swing Jazz."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Stun-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Shockstar Disco" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Ice stun", members: ["Ellen Joe", "Lycaon", "Soukaku"], note: "He is the reason Ellen's Ice damage lands so hard — shred plus daze." },
        { name: "Victoria Housekeeping", members: ["Corin or Ellen", "Lycaon", "Rina"], note: "Faction synergy with Rina's PEN buffs." }
      ],
      tips: ["Impact is his damage stat: more daze means more stun windows.", "His Ice resistance shred only helps Ice DPS — do not pair him with a Fire carry and expect value.", "Hold the special for the full daze; the charged version matters."]
    },
    {
      id: "koleda", name: "Koleda Belobog", rarity: 5, element: "Fire", role: "Stun", gearType: "Stun", status: "available", version: "1.0",
      blurb: "The Belobog Heavy Industries president. A Fire Stun Agent with heavy hits and a team ATK contribution while she is on field.",
      build: {
        best: "Hellfire Gears", bestNote: "Impact and Fire damage; her signature.",
        alts: ["Steam Oven — free Stun W-Engine", "Precious Fossilized Core — Impact", "Big Cylinder — budget Impact"],
        sets: [{ name: "Shockstar Disco (4pc)", note: "Impact for faster daze." }, { name: "Inferno Metal (4pc)", note: "Fire anomaly leaning — only for a Burn comp." }],
        main: ["Slot 4: ATK% / CRIT Rate", "Slot 5: Fire DMG", "Slot 6: Impact"],
        sub: "Impact > ATK% > CRIT",
        talents: "Basic Attack > Special > Ultimate",
        energy: "Slot 6 Impact is mandatory; she is a daze machine, not a carry."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Stun-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Shockstar Disco" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Belobog Fire", members: ["Soldier 11", "Koleda", "Lucy"], note: "Fire resonance with a stun window for Soldier 11's burst." },
        { name: "Fire disorder", members: ["Burnice", "Koleda", "Lucy"], note: "Burnice applies Burn, Koleda supplies daze and Fire resonance." }
      ],
      tips: ["Her combo ends in a big daze spike — finish the full string.", "She wants a Fire DPS to benefit from the resonance.", "Do not build crit on her unless she is your only damage."]
    },
    {
      id: "grace", name: "Grace Howard", rarity: 5, element: "Electric", role: "Anomaly", gearType: "Anomaly", status: "available", version: "1.0",
      blurb: "Belobog's gadget genius. An Electric Anomaly Agent who stacks Shock quickly and detonates it with her grenades.",
      build: {
        best: "Fusion Compiler", bestNote: "Anomaly Proficiency and Electric damage; her signature.",
        alts: ["Rainforest Gourmet — Anomaly Proficiency", "Weeping Cradle — PEN and anomaly", "Roaring Ride — budget anomaly"],
        sets: [{ name: "Thunder Metal (4pc)", note: "Electric damage and Shock damage — her set." }, { name: "Freedom Blues (4pc)", note: "Anomaly Proficiency stacking for Disorder comps." }],
        main: ["Slot 4: Anomaly Proficiency", "Slot 5: Electric DMG", "Slot 6: Anomaly Mastery or ATK%"],
        sub: "Anomaly Proficiency > ATK% > PEN; crit is wasted on her",
        talents: "Special > Basic Attack > Ultimate",
        energy: "Anomaly Proficiency 300+ is the target. Anomaly Mastery only if you need faster procs."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Anomaly-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Thunder Metal" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Shock disorder", members: ["Grace", "Yanagi", "Rina"], note: "Two Electric appliers plus Rina's PEN buff — Disorder procs constantly." },
        { name: "Mono Electric", members: ["Grace", "Anby", "Rina"], note: "Cheap version: Anby stuns, Rina buffs, Grace shocks." }
      ],
      tips: ["Her grenades refresh Shock — keep the anomaly rolling rather than letting it expire.", "Anomaly Agents do not want crit; proficiency is the damage stat.", "Rina's PEN buff is a large multiplier for Electric anomaly damage."]
    },
    {
      id: "soldier-11", name: "Soldier 11", rarity: 5, element: "Fire", role: "Attack", gearType: "Attack", status: "available", version: "1.0",
      blurb: "Obol Squad's blunt instrument. A Fire Attack Agent whose combo-string discipline unlocks a big damage bonus.",
      build: {
        best: "The Brimstone", bestNote: "ATK and Fire damage stacking with combo strings — built for her rhythm.",
        alts: ["Marcato Desire — event Attack W-Engine", "Cannon Rotor — crit rate", "Starlight Engine — free option"],
        sets: [{ name: "Inferno Metal (4pc)", note: "Fire damage; strong when paired with Burn." }, { name: "Woodpecker Electro (4pc)", note: "Pure crit set for a simple Attack build." }],
        main: ["Slot 4: CRIT Rate / CRIT DMG", "Slot 5: Fire DMG", "Slot 6: ATK%"],
        sub: "CRIT > ATK% > PEN",
        talents: "Basic Attack > Special > Ultimate",
        energy: "Crit DPS stat line; Energy Regen only for ultimate timing."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Attack-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Inferno Metal" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Obol Fire", members: ["Soldier 11", "Koleda", "Lucy"], note: "Fire resonance plus daze; the cheapest strong Fire team." },
        { name: "Fire hypercarry", members: ["Soldier 11", "Lighter", "Lucy"], note: "Lighter's Fire buffs and daze turn her into a real carry." }
      ],
      tips: ["Her combo timing matters — hitting the rhythm gives a large damage bonus.", "She needs a stun window and a Fire support to feel strong.", "Crit rate first; her base kit already supplies damage bonus."]
    },
    {
      id: "jane-doe", name: "Jane Doe", rarity: 5, element: "Physical", role: "Anomaly", gearType: "Anomaly", status: "available", version: "1.1",
      blurb: "A rat-themed undercover operator. A Physical Anomaly Agent who builds Assault with a dodge-counter playstyle.",
      build: {
        best: "Sharpened Stinger", bestNote: "Anomaly Proficiency and Physical damage; her signature.",
        alts: ["Rainforest Gourmet — proficiency", "Weeping Cradle — PEN", "Roaring Ride — budget anomaly"],
        sets: [{ name: "Fanged Metal (4pc)", note: "Physical damage and Assault — her set." }, { name: "Freedom Blues (4pc)", note: "Proficiency stack for Disorder teams." }],
        main: ["Slot 4: Anomaly Proficiency", "Slot 5: Physical DMG", "Slot 6: Anomaly Mastery or ATK%"],
        sub: "Anomaly Proficiency > ATK% > PEN",
        talents: "Special ≈ Basic Attack > Ultimate",
        energy: "300+ Anomaly Proficiency; she is the strongest pure Assault applier in the game."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Anomaly-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Fanged Metal" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Physical assault", members: ["Jane Doe", "Seth", "Caesar"], note: "Seth buffs Anomaly, Caesar shields — Jane carries the damage alone." },
        { name: "Disorder", members: ["Jane Doe", "Burnice", "Lucy"], note: "Two anomalies alternating for Disorder detonations." }
      ],
      tips: ["Her dodge-counter is the damage window; do not facetank.", "She needs almost no crit — proficiency and ATK only.", "Assault scales with the applier's stats at the moment it triggers, so buff first."]
    },
    {
      id: "burnice", name: "Burnice White", rarity: 5, element: "Fire", role: "Anomaly", gearType: "Anomaly", status: "available", version: "1.2",
      blurb: "The Sons of Calydon's pyromaniac bartender. A Fire Anomaly Agent who applies Burn off-field with her flamethrowers.",
      build: {
        best: "Flamemaker Shaker", bestNote: "Anomaly Proficiency and off-field Fire damage — her signature.",
        alts: ["Rainforest Gourmet — proficiency", "Roaring Ride — budget anomaly", "Weeping Cradle — PEN"],
        sets: [{ name: "Inferno Metal (4pc)", note: "Fire damage and Burn — her set." }, { name: "Freedom Blues (4pc)", note: "Proficiency for Disorder comps." }],
        main: ["Slot 4: Anomaly Proficiency", "Slot 5: Fire DMG", "Slot 6: Anomaly Mastery or ATK%"],
        sub: "Anomaly Proficiency > ATK% > PEN",
        talents: "Special > Basic Attack > Ultimate",
        energy: "300+ Anomaly Proficiency, plus enough Energy Regen to keep the off-field burn running."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Anomaly-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Inferno Metal" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Burnice disorder core", members: ["Burnice", "Yanagi", "Lucy"], note: "Fire and Electric anomalies alternating — the Disorder benchmark." },
        { name: "Mono Fire", members: ["Soldier 11", "Burnice", "Lucy"], note: "Burn enables the whole Fire team's damage bonus." }
      ],
      tips: ["She is an off-field applier — swap in, set the burn, swap out.", "In Disorder teams her job is to leave a Fire anomaly for the second applier to overwrite.", "Do not build crit; anomaly damage ignores it."]
    },
    {
      id: "yanagi", name: "Tsukishiro Yanagi", rarity: 5, element: "Electric", role: "Anomaly", gearType: "Anomaly", status: "available", version: "1.3",
      blurb: "Section 6's deputy chief. An Electric Anomaly Agent who is the best Disorder enabler in the game.",
      build: {
        best: "Timeweaver", bestNote: "Anomaly Proficiency with a Disorder damage bonus — made for her.",
        alts: ["Rainforest Gourmet — proficiency", "Weeping Cradle — PEN", "Roaring Ride — budget anomaly"],
        sets: [{ name: "Freedom Blues (4pc)", note: "Proficiency and anomaly application — her set." }, { name: "Thunder Metal (4pc)", note: "Electric-leaning alternative." }],
        main: ["Slot 4: Anomaly Proficiency", "Slot 5: Electric DMG", "Slot 6: Anomaly Mastery"],
        sub: "Anomaly Proficiency > Anomaly Mastery > ATK%",
        talents: "Special > Basic Attack > Ultimate",
        energy: "300+ proficiency, and enough Anomaly Mastery to proc on her own."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Anomaly-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Freedom Blues" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Disorder premium", members: ["Yanagi", "Burnice", "Lucy"], note: "The most consistent Disorder team; Lucys buffs push both anomalies." },
        { name: "Section 6", members: ["Miyabi", "Yanagi", "Soukaku"], note: "Faction synergy with Miyabi's Frost application." }
      ],
      tips: ["Her special can hold to continue the combo — she is a long-field applier, unlike Burnice.", "Disorder damage is the point; keep two anomalies alternating.", "She wants a second applier; mono-Electric wastes her Disorder bonus."]
    },
    {
      id: "miyabi", name: "Hoshimi Miyabi", rarity: 5, element: "Frost", role: "Anomaly / Attack", gearType: "Anomaly", status: "available", version: "1.4",
      blurb: "Section 6's chief. A Frost Agent who applies Frostbite and then converts it into enormous slash damage — the strongest carry of her era.",
      build: {
        best: "Hailstorm Shrine", bestNote: "Crit and Frost damage; her signature is a huge part of her output.",
        alts: ["Rainforest Gourmet — proficiency", "Marcato Desire — event crit option", "Weeping Cradle — PEN"],
        sets: [{ name: "Branch & Blade Song (4pc)", note: "Crit damage and Frost synergy." }, { name: "Polar Metal (4pc)", note: "Ice/Frost anomaly leaning alternative." }],
        main: ["Slot 4: CRIT DMG or Anomaly Proficiency", "Slot 5: Ice/Frost DMG", "Slot 6: ATK%"],
        sub: "CRIT DMG ≈ Anomaly Proficiency > ATK%; her kit converts both",
        talents: "Basic Attack > Special > Ultimate",
        energy: "She is a hybrid: build crit damage and proficiency together, and take the core passive to max."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Anomaly-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Branch & Blade Song" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Mono Frost", members: ["Miyabi", "Yanagi", "Soukaku"], note: "Yanagi's Disorder converts Frostbite into bonus damage; Soukaku buffs." },
        { name: "Section 6 premium", members: ["Miyabi", "Yanagi", "Astra Yao"], note: "Astra's buffs and heals let Miyabi stay on field longer." }
      ],
      tips: ["Build her Frost anomaly first, then spend the slashes — the order is the kit.", "She is the rare hybrid that wants both crit and proficiency; do not neglect either.", "Her ultimate is one of the highest-damage buttons in the game; hold it for a stun window."]
    },
    {
      id: "astra", name: "Astra Yao", rarity: 5, element: "Ether", role: "Support", gearType: "Support", status: "available", version: "1.5",
      blurb: "New Eridu's biggest pop star. An Ether Support Agent whose songs heal the team and buff attack and damage — the universal support.",
      build: {
        best: "Elegant Vanity", bestNote: "Support W-Engine with team ATK and Energy — made for her.",
        alts: ["Swing Jazz (4pc) support engines", "Kaboom the Cannon — team ATK buff", "Slice of Time — Energy support"],
        sets: [{ name: "Astral Voice (4pc)", note: "Team ATK buff after her ultimate — her set." }, { name: "Swing Jazz (4pc)", note: "Energy Regen and team damage buff." }],
        main: ["Slot 4: ATK%", "Slot 5: Ether DMG or ATK%", "Slot 6: Energy Regen"],
        sub: "Energy Regen > ATK% > HP%",
        talents: "Special ≈ Core Passive > Ultimate",
        energy: "She lives on ultimate uptime — stack Energy Regen and take the core passive high."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Support-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Astral Voice" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Universal support", members: ["Any DPS", "Astra Yao", "Any stun"], note: "She fits every team; the healing makes a Defense slot optional." },
        { name: "Miyabi / Ellen comfort", members: ["Miyabi or Ellen", "Lycaon", "Astra Yao"], note: "Replace the buffer with Astra for healing plus buffs." }
      ],
      tips: ["Her buff comes from singing — the ult uptime is the build.", "She is also a healer, which frees a team slot for a second damage unit.", "She returns in the 3.4 HSR crossover, and again as a Star Rail 4.8 unit."]
    },
    {
      id: "evelyn", name: "Evelyn Chevalier", rarity: 5, element: "Fire", role: "Attack", gearType: "Attack", status: "available", version: "1.7",
      blurb: "A Stars of Lyra bodyguard. A Fire Attack Agent with a chain-based combo that builds into a huge finisher.",
      build: {
        best: "Heartstring Nocturne", bestNote: "Crit and Fire damage with a chain-attack bonus — her signature.",
        alts: ["Marcato Desire — event Attack W-Engine", "The Brimstone — ATK and Fire", "Cannon Rotor — crit rate"],
        sets: [{ name: "Inferno Metal (4pc)", note: "Fire damage; best with a Burn applier." }, { name: "Woodpecker Electro (4pc)", note: "Crit set for a pure Attack build." }],
        main: ["Slot 4: CRIT Rate / CRIT DMG", "Slot 5: Fire DMG", "Slot 6: ATK%"],
        sub: "CRIT > ATK% > PEN",
        talents: "Basic Attack > Special > Ultimate",
        energy: "Crit DPS stat line; she wants a stun window for the finisher."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Attack-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Inferno Metal" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Fire chain", members: ["Evelyn", "Lighter", "Lucy"], note: "Lighter's Fire buffs plus Lucy's ATK — the modern Fire team." },
        { name: "Burn setup", members: ["Evelyn", "Burnice", "Astra Yao"], note: "Burnice applies Burn so Evelyn's Fire damage gets its bonus." }
      ],
      tips: ["Her chain combo must be completed — the finisher is most of the damage.", "She wants a dedicated Fire support rather than a second attacker.", "Hold the ultimate for the stun window."]
    },
    {
      id: "trigger", name: "Trigger", rarity: 5, element: "Electric", role: "Stun", gearType: "Stun", status: "available", version: "1.6",
      blurb: "An Obol Squad sniper. An Electric Stun Agent who builds daze from off-field with her rifle and marks targets.",
      build: {
        best: "Her signature Stun W-Engine", bestNote: "Impact and off-field daze — the intended pairing.",
        alts: ["Steam Oven — free Stun W-Engine", "Precious Fossilized Core — Impact", "Six Shooter — budget"],
        sets: [{ name: "Shockstar Disco (4pc)", note: "Impact for faster daze; her whole job." }, { name: "Swing Jazz (4pc)", note: "Energy support alternative." }],
        main: ["Slot 4: ATK% / CRIT Rate", "Slot 5: Electric DMG", "Slot 6: Impact"],
        sub: "Impact > ATK% > CRIT",
        talents: "Special ≈ Core Passive; her off-field daze is the kit",
        energy: "Impact on slot 6; she contributes daze while you play someone else."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Stun-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Shockstar Disco" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Off-field stun", members: ["Any Attack carry", "Trigger", "Astra Yao"], note: "She stuns from off-field while your carry stays on the field." },
        { name: "Obol Squad", members: ["Soldier 11", "Trigger", "Lucy"], note: "Faction synergy with Soldier 11's Fire carry." }
      ],
      tips: ["Her value is daze without giving up field time — pair her with a greedy carry.", "Impact is the stat; crit is a bonus.", "Her marks make the stun window easier to hit reliably."]
    },
    {
      id: "vivian", name: "Vivian Banshee", rarity: 5, element: "Ether", role: "Anomaly", gearType: "Anomaly", status: "available", version: "1.7",
      blurb: "A Mockingbird operative. An Ether Anomaly Agent who applies Corruption and detonates it with her parasol combos.",
      build: {
        best: "Her signature Anomaly W-Engine", bestNote: "Anomaly Proficiency and Ether damage.",
        alts: ["Rainforest Gourmet — proficiency", "Weeping Cradle — PEN", "Roaring Ride — budget anomaly"],
        sets: [{ name: "Chaotic Metal (4pc)", note: "Ether damage and crit — she is an anomaly hybrid and this set covers both." }, { name: "Freedom Blues (4pc)", note: "Pure proficiency alternative." }],
        main: ["Slot 4: Anomaly Proficiency", "Slot 5: Ether DMG", "Slot 6: Anomaly Mastery or ATK%"],
        sub: "Anomaly Proficiency > ATK% > CRIT DMG (her kit converts some crit)",
        talents: "Special > Basic Attack > Ultimate",
        energy: "Proficiency first, then crit damage if you are running the hybrid build."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Anomaly-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — Chaotic Metal" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Ether disorder", members: ["Vivian", "Yanagi", "Astra Yao"], note: "Corruption plus Shock alternation for Disorder." },
        { name: "Mono Ether", members: ["Vivian", "Zhu Yuan", "Nicole"], note: "Ether resonance with Nicole's shred." }
      ],
      tips: ["Apply Corruption before her burst combo — the detonation is the damage.", "She is a hybrid, so a crit damage disc is not wasted if proficiency is high enough.", "Paired with a second anomaly applier, Disorder is her best output."]
    },
    {
      id: "yixuan", name: "Yixuan", rarity: 5, element: "Ether", role: "Attack", gearType: "Attack", status: "available", version: "2.0",
      blurb: "The Waifei Peninsula's swordmaster. A 2.0 Ether Attack Agent whose kit revolves around her own resource instead of pure crit.",
      build: {
        best: "Her signature 2.x Attack W-Engine", bestNote: "Tuned to her unique resource; a large upgrade over generic engines.",
        alts: ["Marcato Desire — event Attack W-Engine", "Cannon Rotor — crit rate", "Starlight Engine — free option"],
        sets: [{ name: "Newest 2.x crit Attack set (4pc)", note: "Use the current 2.x Cavern/Routine Cleanup set for Attack Agents." }, { name: "Chaotic Metal (4pc)", note: "Ether damage fallback." }],
        main: ["Slot 4: CRIT Rate / CRIT DMG", "Slot 5: Ether DMG", "Slot 6: ATK%"],
        sub: "CRIT > ATK% > PEN",
        talents: "Basic Attack > Special > Ultimate",
        energy: "Build the stat her kit converts — check the core passive in-game before committing discs."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Attack-type skill chips" },
        { k: "Boss material", v: "Notorious Hunt — weekly boss rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — current 2.x crit set" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      teams: [
        { name: "Ether carry", members: ["Yixuan", "Trigger or Qingyi", "Astra Yao"], note: "A stun unit to open the window, Astra to buff and heal." },
        { name: "Waifei core", members: ["Yixuan", "Yanagi", "Astra Yao"], note: "2.x-era shell with strong single-target output." }
      ],
      tips: ["Read her core passive first — her damage conversion decides which disc is best.", "She is an Attack Agent, so a Stun partner is still mandatory.", "Do not blindly copy a 1.x disc guide onto a 2.0 kit."]
    },
    {
      id: "sunbringer", name: "Sunbringer", rarity: 5, element: "Fire", role: "Enchainer (new)", gearType: "Armorer", status: "new", version: "3.4", released: "New in 3.4",
      blurb: "Leader of the Sunbringers and Roscaelifer's Void Hunter. The first Enchainer Agent: Dracaene, Lindverne and Eldreda rotate through her lance, greatsword and shield.",
      build: {
        best: "Her 3.4 signature W-Engine", bestNote: "New specialty, new engine — there is no substitute yet.",
        alts: ["Any current 3.x Attack/Anomaly engine as a stopgap", "Do not pull an old signature expecting it to fit"],
        sets: [{ name: "3.4 Enchainer-oriented set (4pc)", note: "Brand new specialty: farm the 3.4 Routine Cleanup set that lists her." }, { name: "Fallback: current crit Attack set", note: "Only if her kit turns out to scale crit like an Attack Agent." }],
        main: ["Unconfirmed at launch — check the core passive before locking discs", "Expect slot 6 ATK% on any damage build"],
        sub: "Unconfirmed; build the resource her kit names",
        talents: "Unconfirmed",
        energy: "New specialty — treat the first week as a test period rather than a farming target."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — new Enchainer skill chips (3.4)" },
        { k: "Boss material", v: "Notorious Hunt — 3.4 rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — 3.4 sets" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      matNote: "3.4 launches December 2. Enchainer is a brand-new specialty, so expect new skill-chip and disc sets rather than reusing older ones.",
      teams: [
        { name: "Sunbringers", members: ["Sunbringer", "Dracaene", "Lindverne"], note: "The three Sunbringers fight side by side for the first time in 3.4 — her kit is built around stance switching." },
        { name: "Roscaelifer core", members: ["Sunbringer", "Astra Yao", "Any stun"], note: "The safe shell until the community settles her best stance partners." }
      ],
      tips: ["Three stances — lance (reach), greatsword (damage), shield (defence). Learn the switch timings.", "As the first Enchainer, her gear pool is new; do not pre-farm old sets.", "She is a Void Hunter: expect a high skill ceiling and a high payoff."]
    },
    {
      id: "robin-zzz", name: "Robin", rarity: 5, element: "Physical", role: "Support (crossover)", gearType: "Crossover", status: "new", version: "3.4", released: "Free in 3.4",
      blurb: "The Halovian singer crosses over from Honkai: Star Rail. Free S-Rank Agent for everyone who logs in during 3.4.",
      build: {
        best: "Her 3.4 crossover W-Engine", bestNote: "She arrives with a matching engine; use it unless you own a better support option.",
        alts: ["Any current Support W-Engine you already own", "Kaboom the Cannon — team ATK", "Slice of Time — Energy support"],
        sets: [{ name: "Crossover Drive Discs (4pc)", note: "3.4 gives her a full set with matching main stats as a login reward — start there." }, { name: "Astral Voice (4pc)", note: "Team ATK buff if you are building her long-term." }],
        main: ["Slot 4: ATK%", "Slot 5: ATK% or Physical DMG", "Slot 6: Energy Regen"],
        sub: "Energy Regen > ATK% > HP%",
        talents: "Special ≈ Core Passive > Ultimate",
        energy: "Support build: Energy Regen first, then ATK for the buff."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Support skill chips" },
        { k: "Boss material", v: "Notorious Hunt — 3.4 rotation" },
        { k: "Drive Discs", v: "Free 3.4 login set, then Routine Cleanup" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      matNote: "3.4 hands out Robin plus materials to level her to 40 and a full disc set with matching main stats — claim it before the version ends.",
      teams: [
        { name: "Any-team support", members: ["Any DPS", "Robin", "Any stun"], note: "A free S-Rank support that slots into every account." },
        { name: "Crossover squad", members: ["Robin", "Kafka", "Any stun"], note: "Both crossover units in one team for the event content." }
      ],
      tips: ["Log in during 3.4 — she is free, and the free discs save a week of farming.", "Her buffs are team-wide, so she does not need field time.", "In Star Rail she is a Harmony support; expect the same identity here."]
    },
    {
      id: "kafka-zzz", name: "Kafka", rarity: 5, element: "Electric", role: "Anomaly (crossover)", gearType: "Crossover", status: "new", version: "3.4", released: "Banner in 3.4",
      blurb: "The Stellaron Hunter arrives in New Eridu. An Electric crossover Agent on the second-half 3.4 banner alongside an Alice rerun.",
      build: {
        best: "Her 3.4 crossover W-Engine", bestNote: "Crossover signature; treat it as optional unless you main her.",
        alts: ["Rainforest Gourmet — proficiency", "Weeping Cradle — PEN", "Roaring Ride — budget anomaly"],
        sets: [{ name: "3.4 crossover disc set (4pc)", note: "The set released with the collaboration." }, { name: "Thunder Metal (4pc)", note: "Electric anomaly fallback." }],
        main: ["Slot 4: Anomaly Proficiency", "Slot 5: Electric DMG", "Slot 6: Anomaly Mastery"],
        sub: "Anomaly Proficiency > ATK% > PEN",
        talents: "Special > Basic Attack > Ultimate",
        energy: "Proficiency build — she is an anomaly applier, not a crit carry."
      },
      materials: [
        { k: "Agent EXP", v: "Combat Simulation — Investigator Logs" },
        { k: "Ascension", v: "Hollow enemy drops + Denny" },
        { k: "Skill materials", v: "Expert Challenge — Anomaly skill chips" },
        { k: "Boss material", v: "Notorious Hunt — 3.4 rotation" },
        { k: "Drive Discs", v: "Routine Cleanup — crossover / Thunder Metal" },
        { k: "W-Engine", v: "Combat Simulation — W-Engine chips + Denny" }
      ],
      matNote: "Second-half 3.4 banner (January 1–21, 2027 window per the announcement). Crossover units rarely rerun, so decide early.",
      teams: [
        { name: "Crossover squad", members: ["Kafka", "Robin", "Any stun"], note: "Both crossover units; Robin buffs while Kafka applies." },
        { name: "Electric disorder", members: ["Kafka", "Yanagi", "Astra Yao"], note: "Two Electric appliers for fast Shock and Disorder procs." }
      ],
      tips: ["Crossover banners do not follow the normal rerun schedule — do not assume a second chance.", "Her identity in Star Rail is a DoT applier; expect anomaly application here.", "Build proficiency, not crit."]
    }
  ],
  buildGuides: [
    {
      title: "Crit Attack carry", forWho: "Ellen, Zhu Yuan, Soldier 11, Evelyn, Nekomata",
      summary: "Attack Agents turn a stun window into a damage window. Build crit and elemental damage, and never spend your combo outside the stun.",
      stats: ["CRIT Rate: 50–70%", "CRIT DMG: 100–150%", "ATK: 2,500–3,000", "Impact: not your job — leave it to the Stun Agent", "Energy Regen: only enough for ultimate uptime"],
      steps: ["Level the Agent and W-Engine to 60/60 first.", "Raise the core passive and the basic attack — they carry the multipliers.", "Farm the 4-piece elemental set with crit main stats.", "Add the 2-piece crit or ATK set.", "Upgrade discs only when a piece has two useful substats."],
      loop: "Stun Agent builds daze → swap to your support for the buff → swap to the carry → ultimate + full combo inside the stun window → reset. The window is short; do not spend it on swapping.",
      pitfalls: ["Building Impact on an Attack Agent.", "Ulting before the stun — you lose the damage multiplier.", "Ignoring the support's buff because the swap feels slow."]
    },
    {
      title: "Anomaly carry", forWho: "Jane Doe, Grace, Burnice, Yanagi, Vivian",
      summary: "Anomaly damage ignores crit. You want Anomaly Proficiency for the damage and Anomaly Mastery for how often it triggers, plus a second applier for Disorder.",
      stats: ["Anomaly Proficiency: 300+", "Anomaly Mastery: 100–130%", "ATK%: the rest", "CRIT: skip it", "PEN Ratio: good with Rina or PEN engines"],
      steps: ["Level the Agent and engine, then the core passive and special.", "Farm the Anomaly set (Thunder Metal, Fanged Metal, Inferno Metal, Freedom Blues).", "Take proficiency on slot 4 and Anomaly Mastery on slot 6.", "Bring a second applier — a solo anomaly team loses Disorder entirely."],
      loop: "Apply anomaly one → swap → apply anomaly two → Disorder detonates. Refresh the first anomaly before it expires, and keep your buffs up before the proc lands.",
      pitfalls: ["Building crit on an Anomaly Agent.", "Letting the anomaly expire before reapplying.", "Running two appliers of the same attribute when you want Disorder."]
    },
    {
      title: "Stun Agent", forWho: "Lycaon, Koleda, Qingyi, Trigger, Lighter",
      summary: "Your damage contribution is the stun window. Stack Impact, level the daze talent, and get off the field once the enemy is stunned.",
      stats: ["Impact: as high as possible (slot 6)", "ATK%: secondary", "Energy Regen: for special uptime", "CRIT: only if the Agent has a damage passive"],
      steps: ["Level the core passive and basic attack — daze scales with them.", "Put Impact on slot 6 and take Impact substats.", "Add the Impact set (Shockstar Disco) as a 4-piece.", "Add Energy Regen so the special is always available."],
      loop: "Stay on field until the daze bar breaks, then immediately swap to your carry. Do not keep attacking a stunned enemy with the Stun Agent.",
      pitfalls: ["Staying on field after the stun.", "Building crit on a pure Stun Agent.", "Ignoring Impact substats because the number is small."]
    },
    {
      title: "Support / Defense", forWho: "Astra Yao, Nicole, Soukaku, Caesar, Seth",
      summary: "Support Agents multiply the team: ATK buffs, defence shred, shields and healing. Build the stat the buff scales with plus Energy Regen, and stop there.",
      stats: ["Energy Regen: 1.2–1.5 (for ultimate uptime)", "ATK% for ATK buffers (Astra, Soukaku)", "HP%/DEF% for shielders (Caesar, Seth)", "Effect-related stats only if the kit names them"],
      steps: ["Level the special and core passive — buffs scale with them.", "Farm the support set (Astral Voice, Swing Jazz, Proto Punk).", "Take Energy Regen on slot 6.", "Build the buff stat on slots 4 and 5."],
      loop: "Buff before the carry's window, not after. Shields go up before the boss's big move; heals go out before the HP drain, not after.",
      pitfalls: ["Building crit on a support.", "Casting the buff after the carry has already started.", "Skipping Energy Regen and losing the ultimate every other fight."]
    },
    {
      title: "Team building primer", forWho: "Every team",
      summary: "A team is a Stun slot, a carry slot and a support slot. Attribute resonance (two of the same attribute) is a real bonus, but a good rotation beats resonance every time.",
      stats: ["Stun: one Agent with high Impact", "Carry: Attack or Anomaly, not both unless the kit says so", "Support: buffs, shred, shield or heal", "Resonance: same-faction or same-attribute pairs add bonus effects"],
      steps: ["Pick the carry first — everything else serves it.", "Add a Stun Agent whose element does not fight the carry's anomaly.", "Add a support that buffs the carry's damage type.", "Check resonance: the extra effect is usually worth one team slot."],
      loop: "Stun → buff → carry burst → reset. Against anomaly teams, the loop is apply → swap → apply → Disorder, with stuns as a bonus window rather than the plan.",
      pitfalls: ["Two carries and no stun — nobody's damage window ever opens.", "Stacking three Attack Agents because they are your highest level.", "Ignoring faction resonance when it is free value."]
    }
  ],
  materials: [
    { name: "Agent EXP (Investigator Logs)", use: "Agent levels", where: "Combat Simulation — Agent EXP stage", note: "The most efficient early energy spend; level your three main Agents to 50 first." },
    { name: "Denny", use: "Everything — ascension, skills, discs, engines", where: "Routine Cleanup, Hollow Zero, events, Errands", note: "The silent bottleneck. Never skip the Denny stage when you are broke." },
    { name: "Ascension materials", use: "Agent ascension 1–6", where: "Hollow enemy drops (attribute-specific chips and cores)", note: "Attribute-specific; farm the ones your carry needs, not everything." },
    { name: "Skill chips", use: "Skill levels", where: "Expert Challenge — Attack / Stun / Anomaly / Support / Defense stages", note: "Higher stages give more chips per energy; do the highest you can clear." },
    { name: "Boss materials", use: "Final ascension and high skill levels", where: "Notorious Hunt — weekly boss rotation", note: "Limited weekly rewards; pick the boss your current project needs." },
    { name: "Drive Discs", use: "6-slot gear (4+2)", where: "Routine Cleanup, Music Store dismantling, Hollow Zero", note: "You can target the set and slot, so builds are far less random than Genshin artifacts." },
    { name: "W-Engine materials", use: "W-Engine levels and ascension", where: "Combat Simulation — W-Engine stages; chips from dismantling", note: "A maxed 4★ engine often beats an unlevelled 5★ — level before you pull." },
    { name: "Bangboo", use: "Team support slot", where: "Bangboo banner, events, Hollow Zero", note: "Pick a Bangboo matching your team's attribute or role; they add real damage and utility." }
  ],
  farmTips: [
    "Level one team of three to 50 before you build a fourth Agent — the game is team-based.",
    "Routine Cleanup is the best Denny-per-energy stage; run it when you are not sure what to farm.",
    "Dismantle bad discs into the Music Store for targeted pieces instead of re-running a domain.",
    "Expert Challenge stages are the only source of high-tier skill chips — do the highest stage you can clear.",
    "Save Notorious Hunt rewards for the Agent you are actually building this week."
  ],
  bossTips: [
    "Notorious Hunt gives limited weekly rewards — clear all three bosses before the reset.",
    "Shiyu Defense resets on a cycle; clear it as soon as your team can, not at the last minute.",
    "Deadly Assault rewards team depth — build one strong team, then a second for the second half.",
    "Hollow Zero is the main source of Bangboo and disc materials; it also gives weekly rewards.",
    "Ultimate decibel is shared across the team — plan who spends it before the fight starts."
  ]
};
