/* Honkai: Star Rail data — checked against Version 4.7 "Now, Lay Laughter to All Stars" */
window.GAME_HSR = {
  id: "hsr",
  name: "Honkai: Star Rail",
  short: "Star Rail",
  accent: "#a78bfa",
  image: "assets/img/hsr.jpg",
  genre: "Turn-based space RPG",
  tagline: "A turn-based RPG where Speed tuning and one big multiplier decide everything.",
  releaseYear: "2023",
  version: "Version 4.7 — Now, Lay Laughter to All Stars",
  versionNote: "4.7 added Aeon ★ Aha (5★ Quantum, Elation) and a new Affinitive Eidolon growth system for Acheron, Dan Heng • Imbibitor Lunae and Jing Yuan. 4.8 brings the ZZZ crossover with Ellen and Astra Yao.",
  lead: "Ride the Astral Express through the cosmos, build a team of four, and win fights before the enemy ever takes a turn.",
  description: [
    "Honkai: Star Rail is HoYoverse's turn-based RPG. Battles are resolved in a speed-ordered timeline: every action, ultimate and follow-up attack slots into a turn order that you can manipulate. Knowledge of the timeline is worth more than raw stats.",
    "Each character has a Combat Type (element), a Path (their role archetype) and one Light Cone. Gear is a 4-piece relic set plus a 2-piece planar ornament set, and unlike Genshin you can craft specific pieces with Self-Modeling Resin, so builds are far less random.",
    "The three damage archetypes are crit damage, Break Effect and Damage over Time. They do not mix well — a Break team and a crit team want different stats, different supports and different relic sets, so decide the archetype before you spend a single Trailblaze Power."
  ],
  systems: [
    { title: "Speed and turn order", text: "Action Value decides who acts when. 134 SPD gives two actions in the first cycle, 160 SPD is the common support benchmark. Speed tuning your supports so their buffs land before your DPS acts is the single biggest damage gain in the game." },
    { title: "Energy and ultimates", text: "Ultimates are usable any time once Energy is full and do not consume a turn. Casting a support ultimate right before your DPS acts is the core skill of the game." },
    { title: "Break Effect", text: "Breaking Toughness bars deals Break damage and delays the enemy. Break Effect scales that damage and is its own build archetype — it ignores crit entirely." },
    { title: "Paths", text: "The Destruction, Hunt, Erudition, Harmony, Nihility, Preservation, Abundance and Remembrance paths describe a role. Light Cones are restricted to matching paths, so the path also limits your gear pool." },
    { title: "Relics are craftable", text: "Relic remains plus Self-Modeling Resin let you guarantee a main stat, and planar ornaments come from the Simulated/Divergent Universe. This is why HSR builds are more deterministic than Genshin's." }
  ],
  facts: [
    { label: "Developer", value: "HoYoverse" },
    { label: "Released", value: "April 26, 2023" },
    { label: "Platforms", value: "PC, PS5, iOS, Android" },
    { label: "Party size", value: "4 characters, turn-based" },
    { label: "Combat types", value: "Physical, Fire, Ice, Lightning, Wind, Quantum, Imaginary" },
    { label: "Endgame", value: "Memory of Chaos, Pure Fiction, Apocalyptic Shadow, Divergent Universe" }
  ],
  gearLabel: "Light Cone",
  setLabel: "Relic & planar sets",
  energyLabel: "Speed / Energy target",
  universalTip: "Decide the archetype first (crit, Break or DoT), then pick the team, then the relics. A perfectly built crit DPS in a Break team is worse than a mediocre one in the right shell — and supports' Speed tuning beats DPS substats almost every time.",
  characters: [
    {
      id: "seele", name: "Seele", rarity: 5, element: "Quantum", role: "The Hunt · DPS", gearType: "Hunt", status: "available", version: "1.0",
      blurb: "A Belobog wildcard with a scythe and a Resurgence loop — kill something and she acts again immediately.",
      build: {
        best: "In the Night", bestNote: "Crit rate, crit damage and a speed-based damage bonus; still her best-in-slot.",
        alts: ["Cruising in the Stellar Sea — free 5★ from Herta's store", "Swordplay — 4★ with a stacking damage bonus", "Only Silence Remains — crit rate stat stick"],
        sets: [{ name: "Genius of Brilliant Stars (4pc)", note: "Quantum damage and defence ignore — best on Quantum-weak enemies." }, { name: "2pc Genius + 2pc Musketeer", note: "Budget mix while farming." }],
        main: ["Body: CRIT Rate", "Feet: ATK% (SPD if you can hit the breakpoint)", "Sphere: Quantum DMG", "Rope: ATK%"],
        sub: "CRIT Rate ≈ CRIT DMG > ATK% > SPD",
        talents: "Ultimate > Skill > Basic ATK; her Talent (Resurgence) needs no levels",
        energy: "134 SPD is the standard target. Her extra turns come from kills, not Energy."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Quantum ascension material" },
        { k: "Trace materials", v: "Voidranger enemy drops + trace material from Calyx (Crimson)" },
        { k: "Weekly (Echo of War)", v: "1.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Mono Quantum", members: ["Seele", "Silver Wolf", "Sparkle", "Fu Xuan"], note: "Silver Wolf forces Quantum weakness, Sparkle feeds turns, Fu Xuan keeps her alive." },
        { name: "Hypercarry", members: ["Seele", "Bronya", "Tingyun", "Luocha"], note: "Bronya's action advance doubles her turn count — the classic Seele shell." }
      ],
      tips: ["Resurgence refunds a turn on a kill — finish low-HP enemies with the skill, not a basic.", "She wants enemies that actually die; in single-target boss fights other Hunt units are easier.", "Do not build Break on her — her damage is crit."]
    },
    {
      id: "bronya", name: "Bronya", rarity: 5, element: "Wind", role: "Harmony · Support", gearType: "Harmony", status: "available", version: "1.0",
      blurb: "The Silvermane Guards' commander. Action-advances an ally and grants a damage bonus — the support that defines hypercarry teams.",
      build: {
        best: "But the Battle Isn't Over", bestNote: "Energy regeneration and a Skill Point refund; makes her rotation sustainable.",
        alts: ["Past and Future — damage bonus after the skill", "Dance! Dance! Dance! — action advance for the whole team", "Memories of the Past — free break-focused option"],
        sets: [{ name: "Messenger Traversing Hackerspace (4pc)", note: "Speed for the team after her ultimate — best support set." }, { name: "2pc Messenger + 2pc any HP/def set", note: "Survivability stopgap." }],
        main: ["Body: CRIT DMG (her skill buff scales with it)", "Feet: SPD", "Sphere: HP% or Wind DMG", "Rope: Energy Regeneration Rate"],
        sub: "SPD > CRIT DMG > HP%/DEF% > Effect RES",
        talents: "Skill > Ultimate > Talent",
        energy: "160+ SPD, and enough Energy Regeneration to ultimate every other rotation."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Wind ascension material" },
        { k: "Trace materials", v: "Silvermane Guard / Fragmentum enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "1.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Hypercarry core", members: ["Any DPS", "Bronya", "Tingyun", "Sustain"], note: "The default shell for every single-target DPS in the game." },
        { name: "Blade / Jingliu", members: ["Blade or Jingliu", "Bronya", "Pela", "Luocha"], note: "Action advance plus defence shred on a crit DPS." }
      ],
      tips: ["Use her skill on your DPS every turn; her basic attack is for Skill Point emergencies only.", "Her buff is a percentage of her own crit damage — a crit damage body is a support stat on her.", "Speed tune so she acts just before your DPS."]
    },
    {
      id: "kafka", name: "Kafka", rarity: 5, element: "Lightning", role: "Nihility · DoT", gearType: "Nihility", status: "available", version: "1.2",
      blurb: "A Stellaron Hunter who detonates Damage over Time. The anchor of every DoT team and still the best applier in the game.",
      build: {
        best: "Patience Is All You Need", bestNote: "Applies DoT, boosts effect hit rate and damage — her signature.",
        alts: ["Good Night and Sleep Well — 4★ with a stacking damage bonus", "Fermata — free, boosts DoT damage", "In the Name of the World — effect hit rate"],
        sets: [{ name: "Prisoner in Deep Confinement (4pc)", note: "Ignores defence per DoT on the target; the DoT set." }, { name: "2pc Prisoner + 2pc Messenger", note: "Budget mix." }],
        main: ["Body: ATK% (Effect Hit Rate if under 30%)", "Feet: SPD", "Sphere: Lightning DMG", "Rope: ATK% (Energy if the ultimate is inconsistent)"],
        sub: "ATK% > SPD > Effect Hit Rate (to ~30%) > Break Effect",
        talents: "Skill > Ultimate > Talent",
        energy: "134–145 SPD; Effect Hit Rate around 30% is enough for her DoT application."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Lightning ascension material" },
        { k: "Trace materials", v: "Fragmentum / Voidranger drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "1.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "DoT core", members: ["Kafka", "Black Swan", "Ruan Mei", "Huohuo"], note: "The benchmark DoT team: two appliers, a damage amplifier and a healer." },
        { name: "Budget DoT", members: ["Kafka", "Sampo", "Asta", "Natasha"], note: "All four-stars, still clears story and early Memory of Chaos." }
      ],
      tips: ["Her ultimate detonates all DoTs on the target — stack DoTs first, detonate second.", "DoT damage does not crit; do not build crit on her.", "Effect Hit Rate only needs to clear her application threshold; the rest goes to ATK and Speed."]
    },
    {
      id: "jing-yuan", name: "Jing Yuan", rarity: 5, element: "Lightning", role: "Erudition · DPS", gearType: "Erudition", status: "available", version: "1.0",
      blurb: "The Divine Foresight. His Lightning-Lord follow-up hits everything on the field every time it acts — AoE damage with a slow, heavy rhythm.",
      build: {
        best: "Before Dawn", bestNote: "Crit damage, follow-up damage and skill damage — every line applies.",
        alts: ["Night on the Milky Way — AoE damage scaling", "The Birth of the Self — free follow-up damage cone", "Today Is Another Peaceful Day — energy-scaling damage"],
        sets: [{ name: "The Ashblazing Grand Duke (4pc)", note: "Follow-up attack damage and ATK stacks — built for the Lightning-Lord." }, { name: "2pc Grand Duke + 2pc Musketeer", note: "Stopgap." }],
        main: ["Body: CRIT Rate / DMG", "Feet: ATK% (SPD if you need the breakpoint)", "Sphere: Lightning DMG", "Rope: ATK%"],
        sub: "CRIT > ATK% > SPD > Break Effect",
        talents: "Ultimate ≈ Talent (Lightning-Lord) > Skill",
        energy: "Aim for the Lightning-Lord to act at 10 stacks — Speed on him and his supports matters more than Energy."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Lightning ascension material" },
        { k: "Trace materials", v: "Cloud Knight / Fragmentum drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "1.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Follow-up AoE", members: ["Jing Yuan", "Topaz", "Robin", "Aventurine"], note: "Robin's buff plus Topaz's follow-up synergy; Aventurine shields." },
        { name: "Pure Fiction AoE", members: ["Jing Yuan", "Herta", "Ruan Mei", "Huohuo"], note: "Wave-clear specialist for Pure Fiction." }
      ],
      tips: ["The Lightning-Lord's stacks come from his skill and ultimate, not from his own turns.", "He is slow by design — do not sacrifice ATK for Speed unless you are chasing a specific breakpoint.", "4.7's Affinitive Eidolon gives him extra tools; check it before chasing duplicates."]
    },
    {
      id: "dan-heng-il", name: "Dan Heng • Imbibitor Lunae", rarity: 5, element: "Imaginary", role: "Destruction · DPS", gearType: "Destruction", status: "available", version: "1.3",
      blurb: "The High Elder's true form. A Skill Point-hungry Imaginary DPS who scales his attack with how many Skill Points he spends.",
      build: {
        best: "Brighter Than the Sun", bestNote: "Crit rate, ATK and Skill Point synergy — the only cone made for his rotation.",
        alts: ["On the Fall of an Aeon — free 5★ from Herta's store, very strong", "Something Irreplaceable — ATK and healing", "Under the Blue Sky — crit rate 4★"],
        sets: [{ name: "Musketeer of Wild Wheat (4pc)", note: "ATK and Speed; his basic-attack-heavy kit loves it." }, { name: "Wastelander of Banditry Desert (4pc)", note: "Imaginary damage and crit against debuffed targets." }],
        main: ["Body: CRIT Rate / DMG", "Feet: ATK% (SPD is optional)", "Sphere: Imaginary DMG", "Rope: ATK%"],
        sub: "CRIT > ATK% > SPD > Effect RES",
        talents: "Basic ATK > Talent > Ultimate",
        energy: "He does not need Energy; he needs Skill Points. Bring a Skill Point-positive support."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Imaginary ascension material" },
        { k: "Trace materials", v: "Borisin / Fragmentum drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "1.x–2.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Imaginary hypercarry", members: ["Dan Heng • IL", "Sparkle", "Tingyun", "Luocha"], note: "Sparkle's Skill Point generation is what makes his rotation work at all." },
        { name: "Imaginary team", members: ["Dan Heng • IL", "Welt", "Yukong", "Luocha"], note: "Imaginary synergy with Welt's delay and Yukong's buffs." }
      ],
      tips: ["Three Skill Points for the full basic attack is correct — do not cheap out.", "His 4.7 Affinitive Eidolon unlocks extra abilities; the base kit is already complete.", "Pair him with a Skill Point-positive sustain; he eats the team's economy."]
    },
    {
      id: "acheron", name: "Acheron", rarity: 5, element: "Lightning", role: "Nihility · DPS", gearType: "Nihility", status: "available", version: "2.1",
      blurb: "A self-proclaimed Emanator of Nihility. Builds stacks from debuffs, then deletes the field with a Slashed Dream ultimate.",
      build: {
        best: "Along the Passing Shore", bestNote: "Crit damage, damage bonus and a debuff on hit — everything her kit wants.",
        alts: ["Good Night and Sleep Well — 4★, still competitive", "Boundless Choreo — crit damage and debuff synergy", "In the Name of the World — effect hit and damage"],
        sets: [{ name: "Pioneer Diver of Dead Waters (4pc)", note: "Damage against debuffed enemies and crit damage — her set." }, { name: "2pc Pioneer + 2pc Lightning", note: "Budget mix." }],
        main: ["Body: CRIT DMG (crit rate if under 50%)", "Feet: ATK% (SPD optional)", "Sphere: Lightning DMG", "Rope: ATK%"],
        sub: "CRIT DMG > CRIT Rate > ATK% > SPD",
        talents: "Ultimate > Talent > Skill",
        energy: "She has no Energy bar — she charges Slashed Dream from debuffs applied by the team. Crit rate around 50–60% is enough."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Lightning ascension material" },
        { k: "Trace materials", v: "2.x Penacony enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "2.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Acheron premium", members: ["Acheron", "Jiaoqiu", "Pela", "Aventurine"], note: "Debuff appliers charge her stacks; Aventurine shields and also debuffs." },
        { name: "Double Nihility", members: ["Acheron", "Silver Wolf", "Pela", "Fu Xuan"], note: "The original shell — two Nihility units charge her ultimate fast." }
      ],
      tips: ["Her ultimate needs Slashed Dream stacks; every debuff the team applies charges it.", "She does not use Energy — Energy Recharge stats are dead on her.", "C2 frees her team-building constraints, which is why it is a famously strong pull."]
    },
    {
      id: "firefly", name: "Firefly", rarity: 5, element: "Fire", role: "Destruction · Break DPS", gearType: "Destruction", status: "available", version: "2.3",
      blurb: "A Stellaron Hunter in a SAM suit. The Break DPS — converts Break Effect into raw damage and wants to be the one who breaks the bar.",
      build: {
        best: "Whereabouts Should Dreams Rest", bestNote: "Break Effect and defence shred on break — every part of it is her damage stat.",
        alts: ["On the Fall of an Aeon — free and strong", "Something Irreplaceable — survivability option", "Indelible Promise — break-focused 4★"],
        sets: [{ name: "Iron Cavalry Against the Scourge (4pc)", note: "Break Effect and break damage; the dedicated Break set." }, { name: "Thief of Shooting Meteor (4pc)", note: "Budget Break set." }],
        main: ["Body: Break Effect (ATK% only while farming)", "Feet: SPD", "Sphere: ATK% or Fire DMG", "Rope: Break Effect"],
        sub: "Break Effect > SPD > ATK% — crit is worthless on her",
        talents: "Talent > Skill > Ultimate",
        energy: "Aim for 250%+ Break Effect and 145–160 SPD. More Break Effect is always more damage."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Fire ascension material" },
        { k: "Trace materials", v: "2.x Penacony enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "2.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Break core", members: ["Firefly", "Ruan Mei", "Harmony Trailblazer", "Gallagher"], note: "The definitive Break team: Ruan Mei amplifies, HMC extends break, Gallagher sustains and breaks." },
        { name: "Super Break", members: ["Firefly", "Harmony Trailblazer", "Fugue", "Lingsha"], note: "Super Break converts Break Effect into extra damage on every hit." }
      ],
      tips: ["Break Effect is her only damage stat — do not build crit.", "Her enhanced state ignores a lot of mechanics; use the skill to enter it and stay there.", "Break teams need enemies with Toughness bars; against toughness-locked enemies she stalls."]
    },
    {
      id: "ruan-mei", name: "Ruan Mei", rarity: 5, element: "Ice", role: "Harmony · Support", gearType: "Harmony", status: "available", version: "1.6",
      blurb: "A member of the Genius Society. The universal damage amplifier — bonus damage, Break efficiency and Speed for the whole team.",
      build: {
        best: "Past Self in a Mirror", bestNote: "Break Effect for the team plus Skill Point generation — her signature.",
        alts: ["Memories of the Past — free break-focused 4★", "Meshing Cogs — cheap Energy", "Dance! Dance! Dance! — team action advance"],
        sets: [{ name: "Watchmaker, Master of Dream Machinations (4pc)", note: "Break Effect for the team after her ultimate — the support set for Break comps." }, { name: "Thief of Shooting Meteor (4pc)", note: "Break Effect stat set when farming." }],
        main: ["Body: HP% or Break Effect", "Feet: SPD", "Sphere: HP% or Ice DMG", "Rope: Energy Regeneration Rate"],
        sub: "Break Effect (if Break team) > SPD > HP% > Effect RES",
        talents: "Skill > Talent > Ultimate",
        energy: "160+ SPD and enough Break Effect to clear her buff threshold (around 120% for most builds)."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Ice ascension material" },
        { k: "Trace materials", v: "1.x–2.x enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "2.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Break amplifier", members: ["Firefly or Boothill", "Ruan Mei", "Harmony Trailblazer", "Gallagher"], note: "She is the damage multiplier every Break team is built around." },
        { name: "Universal slot", members: ["Any DPS", "Ruan Mei", "Bronya", "Sustain"], note: "Her buffs are element-agnostic, so she slots into almost anything." }
      ],
      tips: ["Her bonus damage applies to all damage, which is why she fits crit teams too.", "She is a Harmony unit that wants Break Effect — unusual, but correct.", "Her ultimate extends break duration; time it with the enemy's toughness break."]
    },
    {
      id: "robin", name: "Robin", rarity: 5, element: "Physical", role: "Harmony · Support", gearType: "Harmony", status: "available", version: "2.2",
      blurb: "A Halovian singer. A team-wide ATK buff and full-team action advance — the strongest offensive Harmony unit in the game.",
      build: {
        best: "Flowing Nightglow", bestNote: "ATK for the team and Energy regeneration; her buff scales with her own ATK.",
        alts: ["For Tomorrow's Journey — free ATK and Energy", "Carve the Moon, Weave the Clouds — team buffs", "Dance! Dance! Dance! — action advance"],
        sets: [{ name: "2pc ATK + 2pc ATK (Musketeer / Messenger mix)", note: "Her buff scales with her own ATK, so pure ATK is correct." }, { name: "Watchmaker, Master of Dream Machinations (4pc)", note: "Only if the team benefits from Break Effect." }],
        main: ["Body: ATK%", "Feet: SPD (or ATK% if speed-tuned)", "Sphere: ATK%", "Rope: Energy Regeneration Rate"],
        sub: "ATK% > SPD > HP% > Effect RES",
        talents: "Ultimate ≈ Skill > Talent",
        energy: "160+ SPD, and enough Energy Regeneration to ultimate every rotation — her ultimate is the win condition."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Physical ascension material" },
        { k: "Trace materials", v: "2.x Penacony enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "2.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Follow-up FUA", members: ["Feixiao", "Robin", "Topaz", "Aventurine"], note: "The premium follow-up team — Robin's advance on every ally attack." },
        { name: "Hypercarry", members: ["Any DPS", "Robin", "Bronya", "Sustain"], note: "Two action-advance supports is a legitimate (and brutal) shell." }
      ],
      tips: ["Her ultimate gives the whole team a turn — cast it right before your damage window.", "Build ATK on her; her buff is a percentage of her own ATK.", "ZZZ players will meet her again in the 3.4 crossover — she is the free S-Rank there."]
    },
    {
      id: "feixiao", name: "Feixiao", rarity: 5, element: "Wind", role: "The Hunt · DPS", gearType: "Hunt", status: "available", version: "2.5",
      blurb: "The Merlin's Claw. A Wind Hunt DPS who stacks Flying Rays from ally attacks and converts them into follow-up damage.",
      build: {
        best: "I Venture Forth to Hunt", bestNote: "Crit rate and a defence-ignore follow-up — made for her stacking loop.",
        alts: ["Cruising in the Stellar Sea — free and strong", "Swordplay — stacking 4★", "Worrisome, Blissful — crit rate"],
        sets: [{ name: "The Wind-Soaring Valorous (4pc)", note: "Attack and follow-up damage — her best set." }, { name: "2pc Valorous + 2pc Musketeer", note: "Budget mix." }],
        main: ["Body: CRIT Rate / DMG", "Feet: SPD or ATK%", "Sphere: Wind DMG", "Rope: ATK%"],
        sub: "CRIT > ATK% > SPD",
        talents: "Ultimate ≈ Talent > Skill",
        energy: "Her ultimate charges from Flying Rays, not Energy. 134 SPD is the usual target."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Wind ascension material" },
        { k: "Trace materials", v: "2.x Xianzhou enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "2.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Follow-up premium", members: ["Feixiao", "Robin", "Topaz", "Aventurine"], note: "Every ally attack feeds her; the best single-target team in the game for a long time." },
        { name: "Wind hypercarry", members: ["Feixiao", "Bronya", "Robin", "Huohuo"], note: "Action advance stacking when you do not own Topaz." }
      ],
      tips: ["Ally attacks generate Flying Rays — supports that attack on their turn are better than pure buffers.", "Her ultimate is the payoff; do not fire it at low stacks.", "She wants crit rate near 70% before crit damage."]
    },
    {
      id: "aglaea", name: "Aglaea", rarity: 5, element: "Lightning", role: "Remembrance · DPS", gearType: "Remembrance", status: "available", version: "3.0",
      blurb: "The Chrysos Heir of Romance. A Remembrance DPS who fights through a summoned memosprite and stacks Speed on everyone.",
      build: {
        best: "Her signature Remembrance Light Cone", bestNote: "Memosprite damage and Speed — the intended pairing.",
        alts: ["Victory In a Blink — free Remembrance cone", "Shadowburn — crit and Speed", "Sweat Now, Cry Less — budget damage"],
        sets: [{ name: "Hero of Triumphant Song (4pc)", note: "3.0 set built around memosprite damage." }, { name: "2pc Hero + 2pc Musketeer", note: "Transitional mix." }],
        main: ["Body: CRIT Rate / DMG", "Feet: SPD", "Sphere: Lightning DMG", "Rope: ATK% or Energy"],
        sub: "CRIT > SPD > ATK%",
        talents: "Memosprite Talent ≈ Ultimate > Skill",
        energy: "She wants very high Speed — 160+ on her and her memosprite is the point of the kit."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Lightning ascension material (3.x)" },
        { k: "Trace materials", v: "3.x Amphoreus enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "3.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Speed stack", members: ["Aglaea", "Sunday", "Robin", "Huohuo"], note: "Sunday's action advance plus Robin's buffs push her memosprite turns." },
        { name: "Remembrance core", members: ["Aglaea", "Ruan Mei", "Bronya", "Sustain"], note: "Generic amplifier shell while you build the premium version." }
      ],
      tips: ["Her damage lives on the memosprite — build the stats the memosprite inherits.", "Speed is a damage stat for her, unusually for a DPS.", "Remembrance units need their Light Cone path; you cannot use a Hunt cone on her."]
    },
    {
      id: "castorice", name: "Castorice", rarity: 5, element: "Quantum", role: "Remembrance · DPS", gearType: "Remembrance", status: "available", version: "3.2",
      blurb: "The Chrysos Heir of Death. A Quantum Remembrance DPS who drains her own team's HP to empower a memosprite dragon.",
      build: {
        best: "Her signature Remembrance Light Cone", bestNote: "HP scaling and memosprite damage; the kit is built around it.",
        alts: ["Victory In a Blink — free option", "Shadowburn — crit option", "Any HP% Remembrance cone"],
        sets: [{ name: "Poet of the Collapsing Sky (4pc)", note: "HP and crit damage for memosprite carries — her set." }, { name: "2pc Poet + 2pc HP set", note: "Stopgap while farming." }],
        main: ["Body: CRIT DMG", "Feet: HP% or SPD", "Sphere: Quantum DMG", "Rope: HP%"],
        sub: "CRIT DMG > HP% > CRIT Rate > SPD",
        talents: "Memosprite Talent > Skill > Ultimate",
        energy: "She consumes team HP, so bring a healer. Her damage scales with HP, not ATK."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Quantum ascension material (3.x)" },
        { k: "Trace materials", v: "3.x Amphoreus enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "3.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Castorice premium", members: ["Castorice", "Hyacine", "Tribbie", "Sunday"], note: "Hyacine's healing offsets her HP drain; Tribbie amplifies." },
        { name: "HP drain core", members: ["Castorice", "Luocha", "Ruan Mei", "Bronya"], note: "A strong healer is mandatory, not optional." }
      ],
      tips: ["Never run her without a healer — she spends the team's HP as a resource.", "HP% is her attack stat; ATK% does nothing for her.", "Her dragon's damage is the win condition; set the board before summoning it."]
    },
    {
      id: "phainon", name: "Phainon", rarity: 5, element: "Physical", role: "Destruction · DPS", gearType: "Destruction", status: "available", version: "3.4",
      blurb: "The Chrysos Heir of Strife. A Physical Destruction DPS with a transformation state and enormous single-target multipliers.",
      build: {
        best: "His signature Destruction Light Cone", bestNote: "Damage bonus and crit in his transformed state.",
        alts: ["On the Fall of an Aeon — free 5★", "Something Irreplaceable — ATK and sustain", "Under the Blue Sky — crit rate"],
        sets: [{ name: "4pc crit/DMG Destruction set (current 3.x)", note: "Use the newest crit DPS set from the 3.x Cavern of Corrosion." }, { name: "Musketeer of Wild Wheat (4pc)", note: "Reliable fallback." }],
        main: ["Body: CRIT Rate / DMG", "Feet: ATK% (SPD if transformation uptime needs it)", "Sphere: Physical DMG", "Rope: ATK%"],
        sub: "CRIT > ATK% > SPD",
        talents: "Ultimate ≈ Skill > Basic ATK",
        energy: "Crit DPS targets: 60–70% crit rate, then crit damage. Energy only if his transformation needs it."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Physical ascension material (3.x)" },
        { k: "Trace materials", v: "3.x Amphoreus enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "3.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Physical hypercarry", members: ["Phainon", "Sunday", "Robin", "Sustain"], note: "Action advance and ATK buffs into his transformed window." },
        { name: "Amphoreus core", members: ["Phainon", "Tribbie", "Ruan Mei", "Hyacine"], note: "3.x support shell with strong amplification." }
      ],
      tips: ["His transformation is the damage window — hold ultimates for it.", "Physical damage has no reaction system in HSR, so raw multipliers and shred matter.", "Crit rate first; his multipliers are already huge."]
    },
    {
      id: "hyacine", name: "Hyacine", rarity: 5, element: "Wind", role: "Abundance · Healer", gearType: "Abundance", status: "available", version: "3.3",
      blurb: "A healer who turns overhealing into a team damage buff — the sustain slot that also contributes offence.",
      build: {
        best: "Her signature Abundance Light Cone", bestNote: "Healing plus a team damage buff on overheal.",
        alts: ["Post-Op Conversation — free Energy and healing", "Shared Feeling — team Energy", "Time Waits for No One — healing and damage"],
        sets: [{ name: "4pc healing/SPD Abundance set (current 3.x)", note: "Healing bonus and Speed for uptime." }, { name: "Messenger Traversing Hackerspace (4pc)", note: "Speed for the team." }],
        main: ["Body: Outgoing Healing Bonus", "Feet: SPD", "Sphere: HP%", "Rope: Energy Regeneration Rate"],
        sub: "SPD > HP% > Effect RES",
        talents: "Skill ≈ Talent > Ultimate",
        energy: "160+ SPD and enough Energy Regeneration to keep the heal running every rotation."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Wind ascension material (3.x)" },
        { k: "Trace materials", v: "3.x Amphoreus enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "3.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "Castorice sustain", members: ["Castorice", "Hyacine", "Tribbie", "Sunday"], note: "She is the healer that makes Castorice's HP drain safe." },
        { name: "Universal healer", members: ["Any DPS", "Hyacine", "Ruan Mei", "Bronya"], note: "Overheal-to-damage makes her a real offensive slot, not a tax." }
      ],
      tips: ["Healing Bonus body and Speed boots are the whole build.", "Overhealing converts to damage — heal early and often.", "Do not build crit on her; the buff is what matters."]
    },
    {
      id: "the-herta", name: "The Herta", rarity: 5, element: "Ice", role: "Erudition · DPS", gearType: "Erudition", status: "available", version: "3.2",
      blurb: "The Genius Society's founder, in her true form. An Ice Erudition DPS who stacks Interpretation and hits the whole field.",
      build: {
        best: "Into the Unreachable Veil", bestNote: "Crit damage and skill damage scaling with Interpretation stacks.",
        alts: ["Night on the Milky Way — AoE damage", "Today Is Another Peaceful Day — Energy-scaling damage", "Geniuses' Repose — free crit damage"],
        sets: [{ name: "Scholar Lost in Erudition (4pc)", note: "Skill damage and crit — her set." }, { name: "2pc Scholar + 2pc Ice", note: "Stopgap." }],
        main: ["Body: CRIT Rate / DMG", "Feet: ATK% (SPD optional)", "Sphere: Ice DMG", "Rope: ATK%"],
        sub: "CRIT > ATK% > SPD",
        talents: "Skill ≈ Talent > Ultimate",
        energy: "Crit targets as usual; she wants Interpretation stacks, which come from allies attacking."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Ice ascension material (3.x)" },
        { k: "Trace materials", v: "3.x Amphoreus enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "3.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      teams: [
        { name: "AoE Erudition", members: ["The Herta", "Jade", "Robin", "Aventurine"], note: "Follow-up and AoE synergy with Jade's debt mechanic." },
        { name: "Pure Fiction", members: ["The Herta", "Herta", "Ruan Mei", "Huohuo"], note: "Wave-clear monster; Pure Fiction is her home mode." }
      ],
      tips: ["Interpretation stacks come from the team attacking; bring multi-hit allies.", "She is AoE-first — single-target boss fights are her weak spot.", "Crit rate around 60% is enough with a crit-support shell."]
    },
    {
      id: "aeon-aha", name: "Aeon ★ Aha", rarity: 5, element: "Quantum", role: "Elation · Support / DPS", gearType: "Elation", status: "new", version: "4.7", released: "New in 4.7",
      blurb: "The Aeon of Elation, finally playable. Buffs allies' Elation and crit damage, triggers follow-up attacks, and reduces enemy Max HP with THEIR ultimate.",
      build: {
        best: "Upon the First Echo of \"Aha\"", bestNote: "The 4.7 signature cone shown on their banner: Elation damage and crit damage for the team.",
        alts: ["Any Harmony-adjacent support cone you own", "Carve the Moon, Weave the Clouds — team buffs", "Meshing Cogs — cheap Energy while farming"],
        sets: [{ name: "4pc Elation-oriented support set (4.x)", note: "The newest 4.x Cavern of Corrosion set is tuned to the Elation path." }, { name: "Watchmaker, Master of Dream Machinations (4pc)", note: "Team damage bonus fallback." }],
        main: ["Body: CRIT DMG or HP%", "Feet: SPD", "Sphere: Quantum DMG", "Rope: Energy Regeneration Rate"],
        sub: "CRIT DMG > SPD > HP%/ATK% (their talent buffs team crit damage, so crit damage is a support stat here)",
        talents: "Talent ≈ Ultimate > Skill",
        energy: "They want Wishpower, not just Energy — build enough Energy Regeneration to ultimate consistently and Speed to keep the buff rolling."
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Quantum ascension material (4.x)" },
        { k: "Trace materials", v: "4.x Planarcadia enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "4.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      matNote: "4.7 is the current patch — confirm the Planarcadia trace material names in-game before prefarming.",
      teams: [
        { name: "Elation core", members: ["Aeon ★ Aha", "Elation DPS", "Robin", "Sustain"], note: "Their skill applies Emanator of Elation to one ally, so build around a single Elation carry." },
        { name: "Follow-up shell", members: ["Aeon ★ Aha", "Feixiao", "Topaz", "Aventurine"], note: "Follow-up attacks trigger their kit; the crit damage buff is team-wide." }
      ],
      tips: ["Their ultimate reduces enemy Max HP — bring them to boss fights for that alone.", "The talent's crit damage buff is team-wide; crit damage on Aha is a support stat.", "Elation is a new path, so do not expect to reuse older Light Cones."]
    },
    {
      id: "ellen-hsr", name: "Ellen Joe", rarity: 5, element: "Ice", role: "Destruction · DPS", gearType: "Destruction", status: "upcoming", version: "4.8", released: "Announced for 4.8",
      blurb: "The ZZZ crossover shark-maid, arriving in Star Rail with a 5★ Ice Destruction kit. Previewed during the 4.6 livestream.",
      build: {
        best: "TBA — 4.8 signature cone", bestNote: "No released cone yet. Do not pull Ice cones in advance.",
        alts: ["On the Fall of an Aeon — the safe free Destruction cone", "Something Irreplaceable — ATK and sustain"],
        sets: [{ name: "4pc Ice crit DPS set (hold)", note: "If she is a standard crit DPS, the current Ice-oriented 4.x set or Musketeer will be the fallback." }],
        main: ["Unconfirmed — expect Body CRIT, Feet ATK%/SPD, Sphere Ice DMG, Rope ATK%"],
        sub: "Unconfirmed; crit is the safe assumption for a Destruction DPS",
        talents: "Unconfirmed",
        energy: "Unconfirmed"
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Ice ascension material (4.x)" },
        { k: "Trace materials", v: "4.x enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "4.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      matNote: "Announced for 4.8 as part of the Zenless Zone Zero crossover. Ice ascension materials are a safe pre-farm; relics are not.",
      teams: [
        { name: "TBA", members: ["Wait for the 4.8 kit reveal"], note: "She is a crossover unit — her best teammates may be crossover-specific." }
      ],
      tips: ["Do not spend Self-Modeling Resin on her before the kit is released.", "Crossover units have historically been strong but narrow — decide after the livestream.", "In ZZZ she is a Freeze-adjacent Ice attacker; expect her HSR kit to lean the same way."]
    },
    {
      id: "astra-yao-hsr", name: "Astra Yao", rarity: 5, element: "Quantum", role: "Harmony · Support", gearType: "Harmony", status: "upcoming", version: "4.8", released: "Announced for 4.8",
      blurb: "New Eridu's biggest pop star, joining Star Rail's 4.8 crossover as a 5★ Quantum Harmony support. Previewed alongside Ellen.",
      build: {
        best: "TBA — 4.8 signature cone", bestNote: "No released cone or kit numbers yet.",
        alts: ["Dance! Dance! Dance! — the generic Harmony answer", "Carve the Moon, Weave the Clouds — team buffs"],
        sets: [{ name: "4pc Harmony support set (hold)", note: "Messenger or Watchmaker are the probable fallbacks depending on whether she buffs Speed or Break." }],
        main: ["Unconfirmed — expect Body HP%/ATK%, Feet SPD, Rope Energy Regeneration"],
        sub: "SPD first for any Harmony unit, then the stat her buff scales with",
        talents: "Unconfirmed",
        energy: "Unconfirmed"
      },
      materials: [
        { k: "Ascension", v: "Stagnant Shadow: Quantum ascension material (4.x)" },
        { k: "Trace materials", v: "4.x enemy drops + Calyx trace material" },
        { k: "Weekly (Echo of War)", v: "4.x Echo of War boss material" },
        { k: "Tracks of Destiny", v: "Events, Embers Exchange, weekly bosses" }
      ],
      matNote: "Announced for Phase 2 of 4.8. Quantum ascension materials are safe; her buff stat is not known yet.",
      teams: [
        { name: "TBA", members: ["Wait for the 4.8 kit reveal"], note: "Harmony supports are usually universal, so she will probably slot into most teams." }
      ],
      tips: ["In ZZZ she is a healer/buffer who sings — expect an offensive-support design here too.", "Save Self-Modeling Resin until you know whether she wants ATK% or HP%.", "Harmony units age well; historically a safe long-term pull."]
    }
  ],
  buildGuides: [
    {
      title: "Crit DPS", forWho: "Seele, Feixiao, Jing Yuan, Phainon, The Herta",
      summary: "Crit archetype: stack crit, ATK and damage bonus, then make sure the supports act before your DPS so every buff is live when the damage lands.",
      stats: ["CRIT Rate: 60–75% (crit rate body unless a cone gives it)", "CRIT DMG: 120–180%", "ATK: 2,800–3,500 with a support shell", "SPD: 134 breakpoint, or 0 and let Bronya/Sunday carry the turns"],
      steps: ["Level the character and Light Cone to 80 first.", "Take the damage traces to 8–10 and the minor traces that give crit/ATK.", "Farm the 4-piece set with the right main stats; craft a crit body with Self-Modeling Resin if unlucky.", "Add the 2-piece planar set for crit or damage.", "Speed tune the supports: buffs must land before your DPS's turn."],
      loop: "Support buff → debuff application → DPS skill/ultimate. Ultimates are free actions, so cast them immediately before the DPS turn rather than on cooldown.",
      pitfalls: ["Crit rate below 50% — a missed crit is a lost turn.", "Building SPD on a DPS who is meant to be action-advanced by Bronya.", "Using an ATK rope when the character scales on HP or Break Effect."]
    },
    {
      title: "Break DPS", forWho: "Firefly, Boothill, Rappa, Harmony Trailblazer teams",
      summary: "Break archetype: Break Effect is the damage stat, crit is worthless, and the team's job is to break Toughness as fast as possible and extend the window.",
      stats: ["Break Effect: 200–300%+", "SPD: 145–160", "ATK: whatever is left", "Effect Hit Rate: only if the kit applies a debuff", "CRIT: zero"],
      steps: ["Level the character and cone, then all Break Effect traces.", "Farm the Break set (Iron Cavalry / Thief) — Break Effect main stats.", "Add the Break Effect planar set.", "Bring the enablers: Ruan Mei, Harmony Trailblazer, a breaking sustain."],
      loop: "Apply break with your fastest unit, then dump the DPS's enhanced attacks inside the broken window. Break delays the enemy's turn, so the window is also your defence.",
      pitfalls: ["Building crit on a Break unit.", "Forgetting the enemy needs a Toughness bar — toughness-locked bosses stall the whole team.", "Ignoring Speed; Break teams live and die by acting first."]
    },
    {
      title: "DoT", forWho: "Kafka, Black Swan, Guinaifen, Sampo",
      summary: "Damage over Time ignores crit and scales on ATK, Effect Hit Rate and the number of DoTs stacked. Kafka's detonation turns the stack into a burst.",
      stats: ["ATK%: as high as possible", "Effect Hit Rate: 30–60% to land the DoT", "SPD: 134–145", "Break Effect: secondary", "CRIT: none"],
      steps: ["Level the applier's skill/talent first — the DoT multiplier is the damage.", "Farm the DoT set (Prisoner in Deep Confinement).", "Take an ATK body, SPD feet, ATK rope.", "Add a second applier — one DoT is half a team."],
      loop: "Stack DoTs from both appliers, then detonate with Kafka's ultimate. Refresh before the DoTs expire; the detonation only sees what is currently applied.",
      pitfalls: ["Building crit on DoT units.", "Detonating before the second applier has acted.", "Skipping Effect Hit Rate and watching the DoT fail to apply."]
    },
    {
      title: "Harmony support", forWho: "Bronya, Robin, Ruan Mei, Tingyun, Sparkle",
      summary: "Your value is turn economy and multipliers. Speed tuning and Energy are the build; the buff stat is whatever the kit scales with.",
      stats: ["SPD: 160+ (or tuned one point under your DPS)", "Energy Regeneration Rope on almost every Harmony unit", "Buff stat: ATK% for Robin, CRIT DMG for Bronya, Break Effect for Ruan Mei", "HP%/DEF% for survivability"],
      steps: ["Get the buff talent to 8–10 — buffs scale with talent level.", "Put an Energy Regeneration rope on.", "Hit 160 SPD with Speed boots and substats.", "Add survivability last; a dead support gives no buffs."],
      loop: "Ultimate before the DPS turn, skill on the DPS, and never waste a turn on a basic attack unless you need the Skill Point.",
      pitfalls: ["Speed tuning the support to act after your DPS, so the buff misses the window.", "Building crit on a buffer.", "Running out of Skill Points because two supports both spend every turn."]
    },
    {
      title: "Sustain (Abundance / Preservation)", forWho: "Luocha, Huohuo, Aventurine, Gallagher, Hyacine",
      summary: "One sustain slot is standard. Build healing/shield scaling, Speed and Energy, then pick the set that gives the team something extra.",
      stats: ["Outgoing Healing or DEF%/HP% as the kit states", "SPD: 160+", "Energy Regeneration Rope", "Effect RES: 30%+ to resist control"],
      steps: ["Level the heal/shield talent.", "Stack the scaling stat on body and sphere.", "Speed boots and Energy rope for uptime.", "Add a team-value set (Messenger, Watchmaker) rather than a selfish one."],
      loop: "Heal or shield before the enemy's turn, not after. Preservation units want their shield up before the boss acts; Abundance units want the heal rolling continuously.",
      pitfalls: ["Building damage on a sustain.", "Skipping Effect RES and getting stunned out of the heal.", "Running zero sustain in content that needs one — two Harmony units is a luxury, not a default."]
    },
    {
      title: "Speed tuning primer", forWho: "Every team",
      summary: "Action Value = 10,000 / Speed. Hitting 134 SPD gives two actions in the first cycle; 160 SPD is the support benchmark. The order of actions matters more than the size of any single buff.",
      stats: ["100 AV at 100 SPD = one action per cycle", "134 SPD: two actions in cycle 1", "143 SPD: three actions in two cycles", "160 SPD: two actions per cycle (support standard)", "Tune supports 1–5 SPD above the DPS, or 1 below if the buff is applied on their turn"],
      steps: ["Write down the order you want: buffer → debuffer → DPS → sustain.", "Check each unit's Speed and adjust with boots and substats.", "Re-check after any relic upgrade — one substat roll can flip the order.", "Use action-advance units (Bronya, Sunday, Robin) to break the rules deliberately."],
      loop: "Ultimates do not take a turn, so the ideal line is: cast every ultimate right before the DPS acts, then let the DPS spend the buffed turn.",
      pitfalls: ["Ignoring Speed because the numbers look small — it is the strongest stat in the game.", "Letting a 161 SPD support outrun a 160 SPD DPS and waste the buff.", "Forgetting that action advance changes the order mid-fight."]
    }
  ],
  materials: [
    { name: "Ascension materials", use: "Character ascension 1–6", where: "Stagnant Shadow (30 Trailblaze Power per run)", note: "Element-specific; you need 4 tiers of the same material. Do not farm before you know the ascension path." },
    { name: "Trace materials", use: "Trace levels and minor traces", where: "Calyx (Crimson) for trace material + enemy drops from the field", note: "Trace levels are the biggest single damage increase — do these before relics." },
    { name: "Tracks of Destiny", use: "Upper trace levels", where: "Events, Embers Exchange, Echo of War, Nameless Honour", note: "Time-gated. Never skip an event that awards them." },
    { name: "Weekly boss materials (Echo of War)", use: "High-level traces", where: "Echo of War, three discounted clears per week", note: "The discount resets weekly; clear the bosses whose materials you need." },
    { name: "Relics (Cavern of Corrosion)", use: "4-piece sets", where: "Cavern of Corrosion, 40 Trailblaze Power per run", note: "Use Self-Modeling Resin to guarantee a main stat; do not gamble on a crit body forever." },
    { name: "Planar Ornaments", use: "2-piece sets", where: "Simulated Universe / Divergent Universe, plus the Ornament Extraction", note: "You get two ornaments per run; check the set list before spending." },
    { name: "Credits & EXP", use: "Everything", where: "Calyx (Golden), assignments, events", note: "The silent bottleneck. Budget credits like you budget resin." },
    { name: "Light Cone superimposition", use: "Cone upgrades", where: "Duplicate cones or superimposition material from Herta's store", note: "A 4★ cone at S5 often beats a 5★ at S1 for support units." }
  ],
  farmTips: [
    "Traces first, relics last. Trace levels are guaranteed damage; relic rolls are not.",
    "Use Self-Modeling Resin on the main stat you cannot get — usually a crit body or a Break Effect rope.",
    "Calyx (Golden) for credits is the most underrated farm in the game.",
    "Divergent Universe gives planar ornaments and weekly rewards — clear it every week.",
    "Do not farm a 4-piece set for a support; 2+2 with Speed is usually enough."
  ],
  bossTips: [
    "Echo of War: three discounted clears each week — always use all three.",
    "Stagnant Shadow costs 30 Trailblaze Power; a full ascension needs a lot of runs, so pre-farm the element you know you need.",
    "Cavern of Corrosion: 40 per run, roughly one 5★ relic per two runs. Set a stop condition.",
    "Memory of Chaos / Pure Fiction / Apocalyptic Shadow reset on a cycle — clear them before the reset, not after.",
    "Tracks of Destiny are the real cap on traces; spend them on the talent that carries the build."
  ]
};
