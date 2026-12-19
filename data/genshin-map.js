/* Genshin Impact — Teyvat map: region positions on the in-game world map and where each
   region's farmable materials sit. Positions are percentages of the map image.
   `mobs` lists the enemy camps behind each region's common drops. */
window.GAME_MAP = {
  image: "assets/img/map/teyvat.webp",
  caption: "The full in-game map of Teyvat, current for 7.3 “The World She Loves”. Pick a region to zoom in, then use the layers to show domains, bosses, level-up materials or monster camps.",
  note: "Pins mark the area, not the exact spawn point — zoom a region, read the note on each pin, then follow it in-game. Map art belongs to HoYoverse.",
  regions: [
    {
      id: "mondstadt",
      name: "Mondstadt",
      element: "Anemo",
      x: 52.5,
      y: 46.5,
      status: "available",
      blurb: "The city of freedom on its island in Cider Lake. Low-level farming country: every regional boss here is beginner-friendly and the talent domain is the first one you unlock.",
      areas: ["Windrise", "Starfell Valley", "Galesong Hill", "Brightcrown Mountains", "Windwail Highland", "Dragonspine"],
      specialties: [
        { n: "Cecilia", w: "Starsnatch Cliff — the cliff edge above the sea" },
        { n: "Philanemo Mushroom", w: "Mondstadt rooftops and walls around the city" },
        { n: "Small Lamp Grass", w: "Springvale and Windwail Highland at night" },
        { n: "Valberry", w: "Stormbearer Mountains and Windwail Highland" },
        { n: "Windwheel Aster", w: "Windrise and the Statue of the Seven plains" },
        { n: "Dandelion Seed", w: "Mondstadt gates and the road out of the city" }
      ],
      domains: [
        { n: "Forsaken Rift", w: "Talent books — Ballad / Freedom / Resistance, south of the city" },
        { n: "Cecilia Garden", w: "Weapon ascension — Decarabian series, near Windrise" }
      ],
      bosses: [
        { n: "Anemo Hypostasis", w: "Cape Oath", drop: "Hurricane Seed" },
        { n: "Cryo Regisvine", w: "Windwail Highland", drop: "Hoarfrost Core" },
        { n: "Electro Hypostasis", w: "Cape Oath", drop: "Lightning Prism" }
      ],
      weekly: [
        { n: "Andrius, Wolf of the North", w: "Wolvendom", drop: "Tail of Boreas" },
        { n: "Confront Stormterror", w: "Stormterror's Lair", drop: "Dvalin's Sigh" }
      ],
      mobs: [
        { n: "Hilichurl camps", w: "Windrise, Starfell Valley and Galesong Hill", drop: "Damaged Mask series" },
        { n: "Slimes", w: "Springvale ponds and every shallow pool", drop: "Slime Condensate series" },
        { n: "Whopperflowers", w: "Starfell Valley meadows, hidden as mint", drop: "Nectar series" },
        { n: "Fatui Skirmishers", w: "Cape Oath camps and the Dragonspine road", drop: "Insignia series" }
      ],
      drops: ["Hilichurl masks", "Slime condensate", "Whopperflower nectar", "Fatui insignia"]
    },
    {
      id: "liyue",
      name: "Liyue",
      element: "Geo",
      x: 68,
      y: 63,
      status: "available",
      blurb: "Harbour, stone forest and the Chasm. The widest early-game material spread: specialties sit on cliffs and in caves, so bring a Geo character or a climbing stamina meal.",
      areas: ["Liyue Harbor", "Bishui Plain", "Qiongji Estuary", "Minlin", "Lisha", "Sea of Clouds", "The Chasm", "Chenyu Vale"],
      specialties: [
        { n: "Glaze Lily", w: "Qingce Village and Liyue Harbor rooftops" },
        { n: "Silk Flower", w: "Liyue Harbor terraces and Bishui Plain" },
        { n: "Cor Lapis", w: "Mt. Hulao and the Lisha cliffs, in rock clusters" },
        { n: "Violetgrass", w: "Minlin and Nantianmen cliff faces" },
        { n: "Qingxin", w: "Jueyun Karst peaks — the highest ground in Liyue" },
        { n: "Noctilucous Jade", w: "Mingyun Village caves and The Chasm tunnels" },
        { n: "Starconch", w: "Liyue beaches at low tide, around the harbour" }
      ],
      domains: [
        { n: "Taishan Mansion", w: "Talent books — Prosperity / Diligence / Gold, Jueyun Karst" },
        { n: "Hidden Palace of Lianshan Formula", w: "Weapon ascension — Guyun series, Lisha" }
      ],
      bosses: [
        { n: "Geo Hypostasis", w: "Liyue coast, south of the harbour", drop: "Basalt Pillar" },
        { n: "Primo Geovishap", w: "Nantianmen", drop: "Juvenile Jade" },
        { n: "Pyro Regisvine", w: "Cuijue Slope", drop: "Everflame Seed" }
      ],
      weekly: [
        { n: "Childe / Tartaglia", w: "Enter the Golden House", drop: "Shadow of the Warrior" },
        { n: "Azhdaha", w: "Beneath Nantianmen", drop: "Bloodjade Branch" }
      ],
      mobs: [
        { n: "Treasure Hoarders", w: "Guili Plains, Bishui Plain and the harbour warehouses", drop: "Sealed Scroll series" },
        { n: "Hilichurl camps", w: "Lisha slopes and Minlin roads", drop: "Damaged Mask series" },
        { n: "Geovishaps", w: "Nantianmen and the Chasm floor", drop: "Fossilized Bone Shard" },
        { n: "Fatui agents", w: "Lingju Pass and the Chasm mine", drop: "Insignia series" }
      ],
      drops: ["Treasure Hoarder insignia", "Fatui insignia", "Whopperflower nectar"]
    },
    {
      id: "inazuma",
      name: "Inazuma",
      element: "Electro",
      x: 88,
      y: 80,
      status: "available",
      blurb: "The island chain across the eastern sea, reached after the Archon Quest. Most specialties are locked behind island-by-island quest unlocks, so open the map region by region.",
      areas: ["Narukami Island", "Kannazuka", "Yashiori Island", "Watatsumi Island", "Seirai Island", "Tsurumi Island", "Enkanomiya"],
      specialties: [
        { n: "Sakura Bloom", w: "Narukami Island — around the Grand Narukami Shrine" },
        { n: "Sea Ganoderma", w: "Shorelines on every Inazuma island" },
        { n: "Amakumo Fruit", w: "Seirai Island, after clearing the thunderstorm quest" },
        { n: "Naku Weed", w: "Yashiori Island and the Tatarigami zones" },
        { n: "Onikabuto", w: "Narukami and Kannazuka tree trunks" },
        { n: "Crystal Marrow", w: "Yashiori Island, on Orobashi's bones" }
      ],
      domains: [
        { n: "Violet Court", w: "Talent books — Transience / Elegance / Light, Narukami Island" },
        { n: "Court of Flowing Sand", w: "Weapon ascension — Kannazuka" }
      ],
      bosses: [
        { n: "Maguu Kenki", w: "Kannazuka", drop: "Marionette Core" },
        { n: "Thunder Manifestation", w: "Amakumo Peak, Seirai Island", drop: "Storm Beads" },
        { n: "Hydro Hypostasis", w: "Watatsumi Island", drop: "Dew of Repudiation" }
      ],
      weekly: [
        { n: "La Signora", w: "Tenshukaku", drop: "Molten Moment" },
        { n: "Raiden Shogun", w: "Tenshukaku", drop: "The Meaning of Aeons" }
      ],
      mobs: [
        { n: "Nobushi", w: "Narukami Island roads and Yashiori camps", drop: "Handguard series" },
        { n: "Specters", w: "Seirai Island and Watatsumi beaches", drop: "Spectral Husk series" },
        { n: "Ruin machines", w: "Kannazuka ruins and Jinren Island", drop: "Chaos device series" },
        { n: "Kairagi", w: "Yashiori Island shoreline", drop: "Handguard series" }
      ],
      drops: ["Nobushi handguards", "Specter cores", "Ruin machine parts"]
    },
    {
      id: "sumeru",
      name: "Sumeru",
      element: "Dendro",
      x: 52,
      y: 63,
      status: "available",
      blurb: "Rainforest in the east, red desert in the west. Desert specialties only grow on dunes and in oases, and the rainforest ones need the Dendro sigil puzzles cleared to reach.",
      areas: ["Sumeru City", "Vanarana", "Devantaka Mountain", "Great Red Sand", "Mawtiyima Forest", "Port Ormos"],
      specialties: [
        { n: "Nilotpala Lotus", w: "Rainforest rivers and ponds, around Devantaka" },
        { n: "Padisarah", w: "Sumeru City gardens and the Akademiya grounds" },
        { n: "Rukkhashava Mushrooms", w: "Vanarana, on the giant tree roots" },
        { n: "Kalpalata Lotus", w: "Cliff vines across the rainforest" },
        { n: "Henna Berry", w: "Great Red Sand cactus patches" },
        { n: "Redcrest", w: "Vanarana and Apep's oasis" },
        { n: "Sand Grease Pupa", w: "Desert dunes — look for the sand mounds" }
      ],
      domains: [
        { n: "Steeple of Ignorance", w: "Talent books — Admonition / Ingenuity / Praxis, near Sumeru City" }
      ],
      bosses: [
        { n: "Perpetual Mechanical Array", w: "Devantaka Mountain", drop: "Perpetual Heart" },
        { n: "Ruin Serpent", w: "The Chasm's Sumeru side, underground", drop: "Radiant Prism" },
        { n: "Jadeplume Terrorshroom", w: "Mawtiyima Forest" }
      ],
      weekly: [
        { n: "Everlasting Lord of Arcane Wisdom", w: "Sumeru story boss", drop: "Mirror of Mushin" },
        { n: "Guardian of Apep's Oasis", w: "Apep's oasis, after the Archon Quest" }
      ],
      mobs: [
        { n: "Fungi", w: "Vanarana, Mawtiyima and every rainforest path", drop: "Fungal Spores series" },
        { n: "Eremites", w: "Great Red Sand camps and caravan roads", drop: "Red Satin series" },
        { n: "Consecrated beasts", w: "Desert temples and the oasis outskirts", drop: "Fungal Spores series" },
        { n: "Ruin machines", w: "Devantaka Mountain and the desert ruins", drop: "Chaos device series" }
      ],
      drops: ["Fungi spores", "Eremite drops", "Ruin machine parts"]
    },
    {
      id: "fontaine",
      name: "Fontaine",
      element: "Hydro",
      x: 75.6,
      y: 47.7,
      status: "available",
      blurb: "The nation of water, built around the Court of Fontaine and the Sea of Bygone Eras. Underwater areas hold their own specialties, so unlock diving before you plan a route.",
      areas: ["Court of Fontaine", "Belleau Region", "Beryl Region", "Liffey Region", "Erinnyes Forest", "Sea of Bygone Eras"],
      specialties: [
        { n: "Romaritime Flower", w: "Belleau Region and the Elynas coastline" },
        { n: "Beryl Conch", w: "Salacia Plain and Fontaine's shallow coasts" },
        { n: "Lumidouce Bell", w: "Erinnyes Forest clearings" },
        { n: "Marcotte", w: "Court of Fontaine flower beds" },
        { n: "Rainbow Rose", w: "Roads around the Court of Fontaine" },
        { n: "Lakelight Lily", w: "Liffey Region lakesides" }
      ],
      domains: [
        { n: "Pale Forgotten Glory", w: "Talent books — Equity / Justice / Order, near the Court" },
        { n: "Echoes of the Deep Tides", w: "Weapon ascension — Fontaine coast" }
      ],
      bosses: [
        { n: "Emperor of Fire and Iron", w: "Beryl Region", drop: "Smoldering Pearl" },
        { n: "Hydro Tulpa", w: "Belleau Region", drop: "Water That Failed To Transcend" },
        { n: "Icewind Suite", w: "Erinnyes Forest", drop: "Artificed Spare Clockwork Component" }
      ],
      weekly: [
        { n: "All-Devouring Narwhal", w: "Fontaine story boss", drop: "Lightless Mass" },
        { n: "The Knave / Arlecchino", w: "Fontaine story boss", drop: "Fading Candle" }
      ],
      mobs: [
        { n: "Clockwork Meka", w: "Belleau Region and the Beryl workshops", drop: "Meshing Gear series" },
        { n: "Fontaine wildlife", w: "Erinnyes Forest and the underwater reefs", drop: "Transoceanic Pearl series" },
        { n: "Treasure Hoarders", w: "Roads around the Court of Fontaine", drop: "Sealed Scroll series" },
        { n: "Fatui operatives", w: "Liffey Region camps", drop: "Insignia series" }
      ],
      drops: ["Clockwork components", "Fontaine beast drops", "Fatui insignia"]
    },
    {
      id: "natlan",
      name: "Natlan",
      element: "Pyro",
      x: 29.4,
      y: 65.1,
      status: "available",
      blurb: "The land of war, spread across the widest region on the map. Saurian mounts and Nightsoul traversal make the long specialty routes much faster than they look.",
      areas: ["People of the Springs", "Scions of the Canopy", "Children of Echoes", "Masters of the Night-Wind", "Stadium of the Sacred Flame", "Ancient Sacred Mountain"],
      specialties: [
        { n: "Withering Purpurbloom", w: "Cliff clusters across the Natlan plateau" },
        { n: "Saurian Claw Succulent", w: "Rocky ground near saurian nests" },
        { n: "Sprayfeather Gill", w: "Hot springs and the People of the Springs" },
        { n: "Glowing Hornshroom", w: "Caves around the Children of Echoes" },
        { n: "Quenepa Berry", w: "Scions of the Canopy forest floor" }
      ],
      domains: [{ n: "Blazing Ruins", w: "Talent books — Contention / Kindling / Conflict, Natlan" }],
      bosses: [
        { n: "Goldflame Qucusaur Tyrant", w: "Natlan field boss, north of the stadium", drop: "Goldflame Qucusaur Tyrant drop" },
        { n: "Secret Source Automaton", w: "Natlan ruins", drop: "Secret Source Automaton drop" }
      ],
      weekly: [{ n: "Natlan story boss", w: "Act finale domain", drop: "Natlan weekly talent material" }],
      mobs: [
        { n: "Saurians", w: "Plateau tracks and the Ancient Sacred Mountain", drop: "Saurian fang and claw series" },
        { n: "Tribal warriors", w: "Every tribe's training grounds", drop: "Sentry's Wooden Whistle series" },
        { n: "Abyssal enemies", w: "Night Kingdom rifts and corrupted camps", drop: "Abyssal enemy drops" }
      ],
      drops: ["Saurian fang and claw series", "Tribal warrior drops", "Abyssal enemy drops"]
    },
    {
      id: "nod-krai",
      name: "Nod-Krai",
      element: "Lunoculus",
      x: 30.3,
      y: 29.9,
      status: "available",
      blurb: "The northern island region added in 5.8, reached from Natlan's north. Its materials are cold-weather finds tied to the moon, the frost-lamp flora and Moonsign machinery.",
      areas: ["Nasha Town", "Lempo Isle", "Hiisi Island", "Frost Moon", "Ashveil Peak"],
      specialties: [
        { n: "Portable Bearing", w: "Nasha Town workshops and the dockyard scrap piles" },
        { n: "Frostlamp Flower", w: "Lempo Isle cold slopes" },
        { n: "Moonfall Silver", w: "Moonlit mining nodes on Hiisi Island" },
        { n: "Winter Icelea", w: "Frost Moon frozen shorelines" },
        { n: "Pine Amber", w: "Pine woods around Nasha Town" },
        { n: "Etherwing Moth", w: "Frost Moon meadows at night" },
        { n: "Teardrop of the Moon", w: "Crafting only, no ascension use" }
      ],
      domains: [
        { n: "Domain of Mastery: Lightless Capital", w: "Talent books — Moonlight / Elysium / Vagrancy, under Nasha Town" }
      ],
      bosses: [
        { n: "Radiant Moonfly", w: "Hiisi Island, north plateau", drop: "Lightbearing Scale-Feather" },
        { n: "Frostnight Herra", w: "Lempo Isle, frozen ridge", drop: "Radiant Antler" },
        { n: "Knuckle Duckle", w: "Nasha Town outskirts", drop: "Precision Kuuvahki Stamping Die" },
        { n: "Super-Heavy Landrover: Mechanized Fortress", w: "Hiisi Island machine yard", drop: "Cyclic Military Kuuvahki Core" }
      ],
      weekly: [
        { n: "Heretic of the False Moon", w: "Ashveil Peak, Nod-Krai", drop: "Mask of the Virtuous Doctor" },
        { n: "Exalted Master of the Heretical Path", w: "6.6 trounce domain", drop: "Counterfeit Resin" }
      ],
      mobs: [
        { n: "Fatui patrols", w: "Nasha Town docks and the island roads", drop: "Tattered Warrant series" },
        { n: "Kuuvahki machines", w: "Ruined workshops and the machine yard", drop: "Broken Drive Shaft series" },
        { n: "Moonsign sentries", w: "Hiisi Island ruins", drop: "Sentry's Wooden Whistle series" },
        { n: "Heretical cultists", w: "Ashveil Peak shrines", drop: "Profaned Sprout series" }
      ],
      drops: ["Warrant series", "Drive Shaft series", "Whistle series"]
    },
    {
      id: "snezhnaya",
      name: "Snezhnaya",
      element: "Cryo",
      x: 43,
      y: 14,
      status: "available",
      blurb: "The Tsaritsa's nation, opened in 7.0. Its 7.x domains carry the Charity, Fortitude and Glory talent books, and its field bosses drop the Stellar-reaction materials.",
      areas: ["Zapolyarny Palace", "Snezhnaya mainland", "Frozen coast", "Northern wilds"],
      specialties: [
        { n: "Fairy Wormwood", w: "Wind-broken fields across the mainland" },
        { n: "Kristallfold", w: "Crystal shelves along the frozen coast" },
        { n: "Frostfairy Flower", w: "Snowfield edges near Zapolyarny Palace" },
        { n: "Flockingweed", w: "Roadside clumps on the mainland roads" },
        { n: "Golden Fern", w: "Sheltered valleys in the northern wilds" }
      ],
      domains: [
        { n: "Domain of Mastery: Relics of the Fallen Grace", w: "Talent books — Charity / Fortitude / Glory, south of Zapolyarny Palace" }
      ],
      bosses: [
        { n: "Immortal Construct", w: "Snezhnaya mainland, palace approach", drop: "Unscorched Blossom Branch" },
        { n: "Chimeric Winged Lion", w: "Northern wilds", drop: "Severed Tail of the Sky-Roamer" },
        { n: "Wavebinder", w: "Frozen coast, south shore", drop: "Shattered Stability Anchor" },
        { n: "Guardian Blade of Drifting Snow", w: "Zapolyarny Palace gate", drop: "Vagabond's Cracked Armor" }
      ],
      weekly: [
        { n: "Exalted Master of the Heretical Path", w: "6.6 trounce domain", drop: "Counterfeit Resin" },
        { n: "7.3 trounce domain boss", w: "Added in 7.3 with the finale quest", drop: "Talent material for the 7.3 characters" }
      ],
      mobs: [
        { n: "Fatui line troops", w: "Palace roads and mainland checkpoints", drop: "Chimeric Core series" },
        { n: "Ethereal constructs", w: "Frozen coast wrecks and the wilds", drop: "Ethereal Glimmershard series" },
        { n: "Heretical cultists", w: "Shrines in the northern wilds", drop: "Elixir of the Heretic" }
      ],
      drops: ["Chimeric core series", "Ethereal Glimmershard series"]
    }
  ]
};
