/* HoYoverse Game Hub — app shell, routing and rendering */
(function () {
  "use strict";

  var GAMES = [window.GAME_GENSHIN, window.GAME_HSR, window.GAME_ZZZ].filter(Boolean);

  var COLORS = {
    Pyro: "#ff7a55", Fire: "#ff7a55",
    Hydro: "#4fc3f7", Ice: "#8fe6f2", Cryo: "#8fe6f2",
    Electro: "#b48cff", Lightning: "#b48cff", Electric: "#b48cff",
    Anemo: "#74e0b0", Wind: "#74e0b0",
    Geo: "#f2c15a", Dendro: "#9ada5a",
    Physical: "#e3ddd2", Quantum: "#8f8cf2", Imaginary: "#f2d75a",
    Ether: "#d68cf2", Frost: "#9fe8d8",
    Lumiflux: "#ffe08a", "Auric Ink": "#e8c15a", "Honed Edge": "#c9d4e0", "Genesis Flare": "#ffa94d"
  };

  var TABS = [
    ["overview", "Overview"],
    ["characters", "Characters"],
    ["builds", "Build guides"],
    ["teams", "Teams"],
    ["materials", "Materials"]
  ];
  // Each game shows the gear and the currency it actually has. Banners sits after Characters.
  function tabsFor(g) {
    var out;
    if (g.id === "hsr") {
      out = [["overview", "Overview"], ["characters", "Characters"], ["banners", "Banners"]];
      if (window.GAME_WEAPONS && window.GAME_WEAPONS.hsr) out.push(["lightcones", "Light cones"]);
      if (window.GAME_ARTIFACTS && window.GAME_ARTIFACTS.hsr) out.push(["relics", "Relics"]);
      if (window.HSR_PULLS) out.push(["pulls", "Stellar Jade"]);
      return out.concat([["builds", "Build guides"], ["teams", "Teams"], ["materials", "Materials"]]);
    }
    if (g.id === "zzz") {
      out = [["overview", "Overview"], ["characters", "Characters"], ["banners", "Banners"]];
      if (window.GAME_WEAPONS && window.GAME_WEAPONS.zzz) out.push(["wengines", "W-Engines"]);
      if (window.GAME_ARTIFACTS && window.GAME_ARTIFACTS.zzz) out.push(["discs", "Drive discs"]);
      if (window.ZZZ_PULLS) out.push(["pulls", "Polychromes"]);
      return out.concat([["builds", "Build guides"], ["teams", "Teams"], ["materials", "Materials"]]);
    }
    out = [["overview", "Overview"], ["news", "News"], ["characters", "Characters"], ["banners", "Banners"]];
    if (window.GAME_MAP) out.push(["map", "Map"]);
    if (window.GENSHIN_PRIMOGEMS) out.push(["primogems", "Primogems"]);
    out.push(["builds", "Build guides"]);
    if (window.GAME_WEAPONS && window.GAME_WEAPONS.genshin) out.push(["weapons", "Weapons"]);
    if (window.GAME_ARTIFACTS && window.GAME_ARTIFACTS.genshin) out.push(["artifacts", "Artifacts"]);
    out.push(["teams", "Teams"], ["materials", "Materials"]);
    return out;
  }

  // Region filter: the two newest regions come first so their sheets are easy to reach.
  var REGION_ORDER = ["Nod-Krai", "Snezhnaya"];
  var pendingRegion = null;
  // A result picked in the search sheet: open it after the game page renders.
  var pendingOpen = null;
  function regionsOf(g) {
    var list = [];
    g.characters.forEach(function (c) { if (c.region && list.indexOf(c.region) === -1) list.push(c.region); });
    return list.sort(function (a, b) {
      var ia = REGION_ORDER.indexOf(a), ib = REGION_ORDER.indexOf(b);
      if (ia === -1) ia = 99;
      if (ib === -1) ib = 99;
      return ia === ib ? a.localeCompare(b) : ia - ib;
    });
  }

  var app = document.getElementById("app");
  var modal = document.getElementById("modal");
  var modalBody = document.getElementById("modalBody");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function colorOf(elem) { return COLORS[elem] || "#8b97b5"; }
  // Small helpers so the checklist and the team builder can keep data on the phone.
  function lsGet(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function lsSet(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  // The last three characters opened in a game, newest first.
  function rememberRecent(g, c) {
    var key = "hoyo-recent:" + g.id;
    var list = lsGet(key, []).filter(function (id) { return id !== c.id; });
    list.unshift(c.id);
    lsSet(key, list.slice(0, 3));
  }
  function recentSection() {
    var rows = [];
    GAMES.forEach(function (g) {
      lsGet("hoyo-recent:" + g.id, []).forEach(function (id) {
        var c = g.characters.find(function (x) { return x.id === id; });
        if (c) rows.push({ g: g, c: c });
      });
    });
    if (!rows.length) return "";
    return '<section class="section recent"><div class="wrap">' +
      '<div class="section-head"><div><h2>Recently viewed</h2><p>The last characters you opened, newest first.</p></div></div>' +
      '<div class="recent-row">' + rows.slice(0, 6).map(function (r) {
        return '<button class="recent-card" type="button" data-recent="' + esc(r.g.id) + "|" + esc(r.c.id) + '" style="--ec:' + colorOf(r.c.element) + '">' +
          avatar(r.g, r.c) +
          '<span class="recent-info"><span class="recent-name">' + esc(r.c.name) + "</span>" +
          '<span class="recent-sub">' + esc(r.g.name) + " · " + esc(r.c.element) + "</span></span></button>";
      }).join("") + "</div></div></section>";
  }
  // Hard pity and the pull currency for the character banner of each game.
  var PITY = {
    genshin: { cap: 90, per: 160, currency: "Primogems", ticket: "Intertwined Fates" },
    hsr: { cap: 90, per: 160, currency: "Stellar Jade", ticket: "Special Passes" },
    zzz: { cap: 90, per: 160, currency: "Polychrome", ticket: "Encrypted Master Tapes" }
  };
  function stars(n) { return "★".repeat(n || 0); }
  function gameOf(id) { return GAMES.find(function (g) { return g.id === id; }); }
  function artFor(g, c) {
    return (window.GAME_IMAGES && window.GAME_IMAGES[g.id] && window.GAME_IMAGES[g.id][c.id]) || {};
  }
  // Circular portrait icon, with the element initial as fallback if the art is missing.
  function avatar(g, c) {
    var art = artFor(g, c);
    return '<span class="char-av" style="--ec:' + colorOf(c.element) + '">' +
      '<span class="char-av-letter">' + esc((c.element || "?")[0]) + "</span>" +
      (art.icon ? '<img src="' + esc(art.icon) + '" alt="' + esc(c.name) + ' icon" loading="lazy" onerror="this.remove()" />' : "") +
    "</span>";
  }
  // Full art for the detail sheet.
  function portrait(g, c) {
    var art = artFor(g, c);
    var src = art.banner || art.icon;
    if (!src) return "";
    return '<span class="char-portrait" style="--ec:' + colorOf(c.element) + '">' +
      '<img src="' + esc(src) + '" alt="' + esc(c.name) + ' artwork" loading="lazy" onerror="this.parentElement.style.display=\'none\'" />' +
    "</span>";
  }
  // Icons for weapons, sets and materials, resolved by tools/fetch-items.js.
  function iconKey(name) {
    return String(name == null ? "" : name).toLowerCase()
      .replace(/\([^)]*\)/g, " ")
      .replace(/\b[24]pc\b/g, " ")
      .replace(/\bseries\b/g, " ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }
  function itemIcon(g, name, cls) {
    var map = (window.GAME_ICONS && window.GAME_ICONS[g.id]) || {};
    var src = map[iconKey(name)];
    if (!src) {
      var parts = String(name == null ? "" : name).split(/\s+\+\s+/);
      for (var i = 0; i < parts.length && !src; i++) src = map[iconKey(parts[i])];
    }
    if (!src) return "";
    return '<img class="' + (cls || "iicon") + '" src="' + esc(src) + '" alt="" loading="lazy" onerror="this.remove()" />';
  }
  function matIcon(g, c, m) {
    var els = window.GAME_ICONS && window.GAME_ICONS.genshin && window.GAME_ICONS.genshin.__elements;
    if (els && /gems/i.test(m.k) && els[c.element]) return '<img class="iicon sm" src="' + esc(els[c.element]) + '" alt="" loading="lazy" />';
    var ic = itemIcon(g, m.v, "iicon sm");
    if (ic) return ic;
    // no single item exists for this row (category-level entry) — show a neutral chip
    return '<span class="iicon sm iicon-ph" aria-hidden="true">' + esc(String(m.k || "?").charAt(0)) + "</span>";
  }
  function statusTag(st) {
    if (st === "upcoming") return '<span class="tag upcoming">Upcoming</span>';
    if (st === "new") return '<span class="tag new">New</span>';
    return "";
  }

  /* ---------------- navigation ---------------- */
  function renderNav(activeId) {
    var nav = document.getElementById("mainNav");
    nav.innerHTML =
      '<a href="#/" data-nav="home" class="' + (activeId === "home" ? "active" : "") + '">Home</a>' +
      GAMES.map(function (g) {
        return '<a href="#/' + g.id + '" data-nav="' + g.id + '" class="' + (activeId === g.id ? "active" : "") + '">' + esc(g.short) + "</a>";
      }).join("") +
      '<button class="navsearch" id="navSearch" type="button" aria-label="Search the site">Search</button>';
  }

  /* ---------------- home ---------------- */
  function renderHome() {
    renderNav("home");
    var totalChars = GAMES.reduce(function (n, g) { return n + g.characters.length; }, 0);
    var totalTeams = GAMES.reduce(function (n, g) {
      var seen = {};
      g.characters.forEach(function (c) {
        (c.teams || []).forEach(function (t) { seen[t.name] = 1; });
      });
      return n + Object.keys(seen).length;
    }, 0);

    var html =
      '<section class="hero">' +
        // One wallpaper made of the three games' own key art, sliced into leaning panels.
        '<div class="hero-art" aria-hidden="true">' +
          // Space art stays behind the text, the bright fantasy and neon art take the open side.
          [1, 0, 2].map(function (i) {
            var g = GAMES[i] || GAMES[0];
            return '<span class="hero-panel" style="background-image:url(\'' + g.image + '\')"></span>';
          }).join("") +
        "</div>" +
        '<div class="hero-inner">' +
        '<span class="eyebrow">Three worlds · one hub</span>' +
        "<h1>Every HoYoverse roster, <em>built properly</em>.</h1>" +
        '<p class="hero-lead">Genshin Impact, Honkai: Star Rail and Zenless Zone Zero in one place — character sheets with ' +
        "weapons, sets, stat targets and materials, plus ready-to-run teams and role-by-role build guides. " +
        "Browse by game, open any character, and take the whole build with you.</p>" +
        '<div class="hero-actions">' +
          GAMES.map(function (g) {
            return '<a class="btn btn-ghost" href="#/' + g.id + '" style="border-color:' + g.accent + '55">' + esc(g.name) + " →</a>";
          }).join("") +
        "</div>" +
        '<div class="stat-strip">' +
          '<div><span class="stat-value">' + GAMES.length + '</span><span class="stat-label">Games covered</span></div>' +
          '<div><span class="stat-value">' + totalChars + '</span><span class="stat-label">Character sheets</span></div>' +
          '<div><span class="stat-value">' + totalTeams + '</span><span class="stat-label">Team comps</span></div>' +
          '<div><span class="stat-value">4</span><span class="stat-label">Categories per game</span></div>' +
          '<div><span class="stat-value">8</span><span class="stat-label">Regions on the Teyvat map</span></div>' +
        "</div>" +
      "</div></section>" +

      '<section class="section"><div class="wrap">' +
        '<div class="section-head"><div><h2>Pick a world</h2>' +
        "<p>Each game page has the same four categories: overview, full character sheets, build guides and team comps — plus a materials reference. Genshin also gets an interactive Teyvat map with the material spots for every region.</p></div></div>" +
        '<div class="game-grid">' +
          GAMES.map(function (g) {
            return '<a class="game-card" href="#/' + g.id + '" style="--gc:' + g.accent + '">' +
              '<img src="' + g.image + '" alt="' + esc(g.name) + ' key art" loading="lazy" />' +
              '<span class="go">↗</span>' +
              '<div class="game-card-body">' +
                '<div class="kicker">' + esc(g.genre) + "</div>" +
                "<h3>" + esc(g.name) + "</h3>" +
                "<p>" + esc(g.tagline) + "</p>" +
                '<div class="game-card-meta">' +
                  '<span class="pill">' + esc(g.version) + "</span>" +
                  '<span class="pill">' + g.characters.length + " characters</span>" +
                  '<span class="pill">' + esc(g.releaseYear) + "</span>" +
                "</div>" +
              "</div></a>";
          }).join("") +
        "</div>" +
      "</div></section>" +

      recentSection() +

      '<section class="section"><div class="wrap">' +
        '<div class="section-head"><div><h2>How to use the hub</h2>' +
        "<p>Everything is organised the same way across the three games, so you only have to learn the layout once.</p></div></div>" +
        '<div class="grid-3">' +
          infoCard("1 · Open a game", "Hit a world card. The page header always shows the live version the data was checked against, so you know how fresh it is.") +
          infoCard("2 · Read the category", "Overview explains the systems, Characters lists every roster entry with filters by element, role and release status, Build guides cover the role archetypes.") +
          infoCard("3 · Open a character", "Every character card opens a full sheet: best gear, alternatives, stat targets, talent priority, materials checklist and teams.") +
          infoCard("4 · Check materials", "The Materials tab lists the farming domains and bosses shared by a whole region, so you can plan a farming week instead of one character.") +
          infoCard("5 · Team comps", "The Teams tab collects the comps written on each character sheet and groups them, so you can see which four-stars slot in where.") +
          infoCard("6 · Verify in-game", "Numbers move with patches. The sheet gives you the shape of the build; confirm exact values in the game or on the official wiki.") +
        "</div>" +
      "</div></section>" +

      '<section class="section"><div class="wrap">' +
        '<div class="note"><strong>About this data.</strong> This is an unofficial fan reference. Rosters include launch-era characters, current banners and announced upcoming units ' +
        "(status is marked on every card). Build recommendations are community-standard archetypes, not official advice. Character names, games and art belong to HoYoverse.</div>" +
      "</div></section>";

    app.innerHTML = html;
    document.body.style.removeProperty("--gc");
    document.body.removeAttribute("data-game");

    var recent = document.querySelector(".recent-row");
    if (recent) recent.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-recent]");
      if (!btn) return;
      var parts = btn.getAttribute("data-recent").split("|");
      pendingOpen = { game: parts[0], kind: "char", id: parts[1] };
      location.hash = "#/" + parts[0] + "/characters";
    });
  }

  function infoCard(title, text) {
    return '<div class="info-card"><h3>' + esc(title) + "</h3><p>" + esc(text) + "</p></div>";
  }

  /* ---------------- game page ---------------- */
  // A small example icon for each Genshin tab: the art or item a reader finds inside.
  function tabIcon(g, tab) {
    if (g.id === "hsr" || g.id === "zzz") {
      var hui = (window.TAB_ICONS && window.TAB_ICONS[g.id]) || {};
      var hsrc = hui[tab] || "";
      if (!hsrc && tab === "overview") hsrc = g.image;
      if (!hsrc && tab === "lightcones") hsrc = ((window.GAME_WEAPONS || {}).hsr || {}).icon || "";
      if (!hsrc && tab === "wengines") hsrc = ((window.GAME_WEAPONS || {}).zzz || {}).icon || "";
      if (!hsrc && tab === "relics") hsrc = ((window.GAME_ARTIFACTS || {}).hsr || {}).icon || "";
      if (!hsrc && tab === "discs") hsrc = ((window.GAME_ARTIFACTS || {}).zzz || {}).icon || "";
      if (!hsrc && tab === "banners") hsrc = hui.characters || g.image;
      if (!hsrc) return "";
      return '<img class="tab-ic" src="' + esc(hsrc) + '" alt="" loading="lazy" onerror="this.remove()" />';
    }
    if (g.id !== "genshin") return "";
    var icons = (window.GAME_ICONS && window.GAME_ICONS.genshin) || {};
    var art = (window.GAME_IMAGES && window.GAME_IMAGES.genshin) || {};
    var ui = window.TAB_ICONS || {};
    var src = "";
    if (tab === "overview") src = g.image;
    else if (tab === "news") src = ui.paimon || g.image;
    else if (tab === "characters") src = (art.anastasya || art.nefer || {}).icon || "";
    else if (tab === "banners") src = (art.furina || art.mavuika || {}).icon || ui.fate || "";
    else if (tab === "map") src = (window.GAME_MAP || {}).image || "";
    else if (tab === "primogems") src = ui.primogem || ui.fate || "";
    else if (tab === "builds") {
      for (var i = 0; i < g.characters.length && !src; i++) src = icons[iconKey(g.characters[i].build.best)] || "";
    } else if (tab === "teams") src = (art.nefer || art.flins || {}).icon || "";
    else if (tab === "weapons") src = ((window.GAME_WEAPONS || {}).genshin || {}).icon || "";
    else if (tab === "artifacts") src = ((window.GAME_ARTIFACTS || {}).genshin || {}).icon || "";
    else if (tab === "materials") src = ui.wits || ui.mora || "";
    if (!src) return "";
    return '<img class="tab-ic" src="' + esc(src) + '" alt="" loading="lazy" onerror="this.remove()" />';
  }

  function renderGame(id, tab) {
    var g = gameOf(id);
    if (!g) { location.hash = "#/"; return; }
    if (!modal.hidden) closeModal(); // a sheet must not stay open when the page changes
    renderNav(id);
    var tabs = tabsFor(g);
    tab = tab || "overview";
    if (!tabs.some(function (t) { return t[0] === tab; })) tab = "overview";

    var html =
      '<article style="--gc:' + g.accent + ";--accent:" + g.accent + '">' +
        '<header class="game-hero">' +
          '<img class="game-hero-img" src="' + g.image + '" alt="" />' +
          '<div class="wrap game-hero-inner">' +
            '<a class="backlink" href="#/">← All games</a>' +
            "<h1>" + esc(g.name) + "</h1>" +
            '<p class="sub">' + esc(g.lead) + "</p>" +
            '<div class="game-meta">' +
              "<span><b>Version:</b> " + esc(g.version) + "</span>" +
              "<span><b>Released:</b> " + esc(g.releaseYear) + "</span>" +
              "<span><b>Genre:</b> " + esc(g.genre) + "</span>" +
              "<span><b>Roster here:</b> " + g.characters.length + " characters</span>" +
            "</div>" +
            '<nav class="tabs">' +
              tabs.map(function (t) {
                return '<a class="tab ' + (t[0] === tab ? "active" : "") + '" href="#/' + g.id + "/" + t[0] + '">' + tabIcon(g, t[0]) + t[1] + "</a>";
              }).join("") +
            "</nav>" +
          "</div>" +
        "</header>" +
        '<div class="wrap section" id="tabContent"></div>' +
      "</article>";

    app.innerHTML = html;
    document.body.style.setProperty("--gc", g.accent);
    document.body.setAttribute("data-game", g.id);

    // On a phone the tabs are one row: keep the open tab in view.
    var tabRow = document.querySelector(".tabs");
    var activeTab = tabRow && tabRow.querySelector(".tab.active");
    if (tabRow && activeTab) tabRow.scrollLeft = Math.max(0, activeTab.offsetLeft - 24);

    var host = document.getElementById("tabContent");
    if (tab === "overview") {
      host.innerHTML = viewOverview(g);
      wireOverview(g);
    }
    else if (tab === "news") host.innerHTML = viewNews(g);
    else if (tab === "characters") host.innerHTML = viewCharacters(g);
    else if (tab === "map") host.innerHTML = viewMap(g);
    else if (tab === "primogems") host.innerHTML = viewPrimogems(g);
    else if (tab === "lightcones" || tab === "wengines") host.innerHTML = viewGear(g);
    else if (tab === "banners") host.innerHTML = viewBanners(g);
    else if (tab === "pulls") host.innerHTML = viewPulls(g);
    else if (tab === "builds") host.innerHTML = viewBuilds(g);
    else if (tab === "teams") host.innerHTML = viewTeams(g);
    else if (tab === "weapons") host.innerHTML = viewWeapons(g);
    else if (tab === "artifacts" || tab === "relics" || tab === "discs") host.innerHTML = viewSets(g);
    else host.innerHTML = viewMaterials(g);

    if (tab === "news") wireNews(g);
    if (tab === "materials") wireMaterials(g);
    if (tab === "weapons") wireWeapons(g);
    if (tab === "artifacts" || tab === "relics" || tab === "discs") wireSets(g);
    if (tab === "characters") wireCharacters(g);
    if (tab === "map") wireMap(g);
    if (pendingOpen && pendingOpen.game === g.id) {
      var po = pendingOpen;
      pendingOpen = null;
      if (po.kind === "char") {
        var pc = g.characters.find(function (x) { return x.id === po.id; });
        if (pc) openChar(g, pc);
      } else if (po.kind === "gear") openWeapon(g, po.name, po.noun);
      else if (po.kind === "set") openArtifact(g, po.name, po.word);
    }
    if (tab === "primogems") wirePrimogems(g);
    if (tab === "lightcones" || tab === "wengines") wireGear(g);
    if (tab === "banners") wireBanners(g);
    if (tab === "teams") wireTeams(g);
    if (tab === "pulls") wirePulls(g);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "auto" : "auto" });
  }

  /* ---------------- overview ---------------- */
  function viewOverview(g) {
    if (g.id === "genshin") return viewGenshinOverview(g);
    if (g.id === "hsr" || g.id === "zzz") return viewTypedOverview(g);
    var byStatus = { available: 0, new: 0, upcoming: 0 };
    g.characters.forEach(function (c) { byStatus[c.status] = (byStatus[c.status] || 0) + 1; });

    return '<div class="grid-2" style="align-items:start">' +
      '<div class="panel prose">' +
        "<h2 style=\"font-size:1.35rem\">What this game is</h2>" +
        g.description.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
        "<h3>Systems that shape every build</h3>" +
        '<ul>' + g.systems.map(function (s) { return "<li><strong>" + esc(s.title) + "</strong> — " + esc(s.text) + "</li>"; }).join("") + "</ul>" +
      "</div>" +

      '<div style="display:grid;gap:1rem">' +
        '<div class="panel">' +
          '<h2 style="font-size:1.15rem">At a glance</h2>' +
          g.facts.map(function (f) {
            return '<div class="kv"><span>' + esc(f.label) + "</span><span>" + esc(f.value) + "</span></div>";
          }).join("") +
          '<div class="kv"><span>Characters on this site</span><span>' + g.characters.length + "</span></div>" +
          '<div class="kv"><span>Available / new / upcoming</span><span>' + byStatus.available + " / " + byStatus.new + " / " + byStatus.upcoming + "</span></div>" +
        "</div>" +
        '<div class="panel">' +
          '<h2 style="font-size:1.15rem">This version</h2>' +
          '<div class="note" style="--gc:' + g.accent + '"><strong>' + esc(g.version) + "</strong><br/>" + esc(g.versionNote) + "</div>" +
          '<p class="small muted" style="margin:.9rem 0 0">Build data is checked against this version. Newer units are flagged <span class="tag new">New</span> or <span class="tag upcoming">Upcoming</span> on their cards.</p>' +
        "</div>" +
      "</div>" +
    "</div>";
  }

  /* Genshin welcome page: in-game art, element icons and quick links. */
  var GX_STARS = ["furina", "neuvillette", "raiden", "nahida", "mavuika"];

  function viewGenshinOverview(g) {
    var imgs = (window.GAME_IMAGES && window.GAME_IMAGES.genshin) || {};
    var ui = window.TAB_ICONS || {};
    var els = window.ELEMENT_ICONS || {};
    var weapons = (window.GAME_WEAPONS || {}).genshin || {};
    var artifacts = (window.GAME_ARTIFACTS || {}).genshin || {};
    var mats = (window.GAME_MATERIALS || {}).genshin || {};
    var map = window.GAME_MAP || {};
    var byEl = {};
    g.characters.forEach(function (c) { byEl[c.element] = (byEl[c.element] || 0) + 1; });

    function charById(id) {
      return g.characters.find(function (c) { return c.id === id; });
    }
    var stars = GX_STARS.map(charById).filter(Boolean);
    var host = stars[0] || g.characters[0];
    var hostArt = (imgs[host.id] || {}).banner || "";

    var trio = stars.slice(0, 3).map(function (c) {
      var icon = (imgs[c.id] || {}).icon || "";
      return icon ? '<img src="' + esc(icon) + '" alt="" loading="lazy" />' : "";
    }).join("");

    var elements = ["Pyro", "Hydro", "Electro", "Cryo", "Anemo", "Geo", "Dendro"];
    var elChips = elements.map(function (e) {
      return '<span class="gx-el" style="--ec:' + colorOf(e) + '">' +
        (els[e] ? '<img src="' + esc(els[e]) + '" alt="" loading="lazy" />' : "") +
        '<span class="gx-el-name">' + esc(e) + "</span>" +
        '<span class="gx-el-n">' + (byEl[e] || 0) + "</span>" +
      "</span>";
    }).join("");

    var tiles =
      '<a class="gx-tile" href="#/genshin/characters">' +
        '<span class="gx-tile-ic gx-tile-faces">' + trio + "</span>" +
        '<span class="gx-tile-n">' + g.characters.length + "</span>" +
        "<span class=\"gx-tile-l\">Character sheets</span>" +
        '<span class="gx-tile-go">Builds, teams, materials →</span>' +
      "</a>" +
      '<a class="gx-tile" href="#/genshin/weapons">' +
        "<span class=\"gx-tile-ic\">" + (weapons.icon ? '<img src="' + esc(weapons.icon) + '" alt="" loading="lazy" />' : "") + "</span>" +
        '<span class="gx-tile-n">' + (weapons.total || 0) + "</span>" +
        "<span class=\"gx-tile-l\">Weapons</span>" +
        '<span class="gx-tile-go">Best characters for each →</span>' +
      "</a>" +
      '<a class="gx-tile" href="#/genshin/artifacts">' +
        "<span class=\"gx-tile-ic\">" + (artifacts.icon ? '<img src="' + esc(artifacts.icon) + '" alt="" loading="lazy" />' : "") + "</span>" +
        '<span class="gx-tile-n">' + (artifacts.total || 0) + "</span>" +
        "<span class=\"gx-tile-l\">Artifact sets</span>" +
        '<span class="gx-tile-go">Bonuses and best users →</span>' +
      "</a>" +
      '<a class="gx-tile" href="#/genshin/materials">' +
        "<span class=\"gx-tile-ic\">" + (ui.wits ? '<img src="' + esc(ui.wits) + '" alt="" loading="lazy" />' : "") + "</span>" +
        '<span class="gx-tile-n">' + (mats.total || 0) + "</span>" +
        "<span class=\"gx-tile-l\">Materials</span>" +
        '<span class="gx-tile-go">Every icon and source →</span>' +
      "</a>" +
      '<a class="gx-tile" href="#/genshin/map">' +
        '<span class="gx-tile-ic gx-tile-map">' + (map.image ? '<img src="' + esc(map.image) + '" alt="" loading="lazy" />' : "") + "</span>" +
        '<span class="gx-tile-n">' + (((map.regions || []).length) || "—") + "</span>" +
        "<span class=\"gx-tile-l\">Regions on the map</span>" +
        '<span class="gx-tile-go">Farm routes and pins →</span>' +
      "</a>";

    var spot = stars.map(function (c) {
      var art = imgs[c.id] || {};
      return '<button class="gx-spot" data-char="' + esc(c.id) + '" style="--ec:' + colorOf(c.element) + '" ' +
        'aria-label="Open the ' + esc(c.name) + ' sheet">' +
        (art.banner ? '<img src="' + esc(art.banner) + '" alt="" loading="lazy" />' : "") +
        '<span class="gx-spot-info">' +
          '<span class="gx-spot-name">' + esc(c.name) + "</span>" +
          '<span class="gx-spot-sub">' + (els[c.element] ? '<img src="' + esc(els[c.element]) + '" alt="" />' : "") +
            esc(c.element) + " · " + esc(c.role) + "</span>" +
        "</span>" +
      "</button>";
    }).join("");

    return '<section class="gx-intro">' +
        '<div class="gx-intro-copy">' +
          '<span class="gx-badge">' + (ui.paimon ? '<img src="' + esc(ui.paimon) + '" alt="" />' : "") + "Welcome, Traveler</span>" +
          '<h2>Your field guide to Teyvat</h2>' +
          '<p>' + esc(g.lead) + "</p>" +
          '<div class="gx-cta">' +
            '<a class="btn btn-primary" href="#/genshin/characters">Browse characters</a>' +
            '<a class="btn btn-ghost" href="#/genshin/builds">Plan a build</a>' +
          "</div>" +
        "</div>" +
        '<div class="gx-intro-art">' +
          (hostArt ? '<img src="' + esc(hostArt) + '" alt="" />' : "") +
          '<span class="gx-intro-tag">' + esc(host.name) + "</span>" +
        "</div>" +
      "</section>" +
      '<section class="gx-tiles">' + tiles + "</section>" +
      '<section class="gx-elements">' +
        '<div class="gx-sec-head"><h2>Seven elements, one world</h2>' +
          '<p>Every character on the site, sorted by the Vision they carry.</p></div>' +
        '<div class="gx-el-row">' + elChips + "</div>" +
      "</section>" +
      '<section class="gx-spotlight">' +
        '<div class="gx-sec-head"><h2>Start here</h2>' +
          '<p>Tap a face to open its full sheet: gear, stats, materials and teams.</p></div>' +
        '<div class="gx-spot-grid">' + spot + "</div>" +
      "</section>" +
      '<div class="grid-2" style="align-items:start;margin-top:1.6rem">' +
        '<div class="panel prose">' +
          '<h2 style="font-size:1.35rem">What this game is</h2>' +
          g.description.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
          "<h3>Systems that shape every build</h3>" +
          '<ul>' + g.systems.map(function (s) { return "<li><strong>" + esc(s.title) + "</strong> — " + esc(s.text) + "</li>"; }).join("") + "</ul>" +
        "</div>" +
        '<div style="display:grid;gap:1rem">' +
          '<div class="panel">' +
            '<h2 class="gx-h2">' + (ui.primogem ? '<img src="' + esc(ui.primogem) + '" alt="" loading="lazy" />' : "") + "At a glance</h2>" +
            g.facts.map(function (f) {
              return '<div class="kv"><span>' + esc(f.label) + "</span><span>" + esc(f.value) + "</span></div>";
            }).join("") +
            '<div class="kv"><span>Characters on this site</span><span>' + g.characters.length + "</span></div>" +
          "</div>" +
          '<div class="panel">' +
            '<h2 class="gx-h2">' + (ui.fate ? '<img src="' + esc(ui.fate) + '" alt="" loading="lazy" />' : "") + "This version</h2>" +
            '<div class="note" style="--gc:' + g.accent + '"><strong>' + esc(g.version) + "</strong><br/>" + esc(g.versionNote) + "</div>" +
            '<p class="small muted" style="margin:.9rem 0 0">Build data is checked against this version. Newer units are flagged <span class="tag new">New</span> or <span class="tag upcoming">Upcoming</span> on their cards.</p>' +
          "</div>" +
        "</div>" +
      "</div>";
  }

  /* Star Rail and Zenless welcome page: combat-type icons, art and quick links. */
  var TX_GAMES = {
    hsr: {
      badge: "Welcome, Trailblazer",
      heading: "Your field guide to the stars",
      typeHead: "Seven combat types, one galaxy",
      typeSub: "Every character on the site, sorted by the type they fight with.",
      types: ["Physical", "Fire", "Ice", "Lightning", "Wind", "Quantum", "Imaginary"],
      roleIcons: { builds: "Erudition", teams: "Harmony" },
      stars: ["firefly", "acheron", "the-herta", "castorice", "phainon"]
    },
    zzz: {
      badge: "Welcome, Proxy",
      heading: "Your field guide to New Eridu",
      typeHead: "Every Attribute, one city",
      typeSub: "Every Agent on the site, sorted by their Attribute.",
      types: ["Physical", "Fire", "Ice", "Electric", "Ether", "Frost", "Wind", "Lumiflux", "Auric Ink", "Honed Edge", "Genesis Flare"],
      roleIcons: { builds: "Attack", teams: "Support" },
      stars: ["miyabi", "astra", "evelyn", "vivian", "sunbringer"]
    }
  };

  function viewTypedOverview(g) {
    var cfg = TX_GAMES[g.id];
    var imgs = (window.GAME_IMAGES && window.GAME_IMAGES[g.id]) || {};
    var icons = (window.GAME_ICONS && window.GAME_ICONS[g.id]) || {};
    var types = (window.TYPE_ICONS || {})[g.id] || {};
    var roles = (window.ROLE_ICONS || {})[g.id] || {};
    var badge = (window.GAME_BADGE_ICONS || {})[g.id] || "";
    var byEl = {};
    g.characters.forEach(function (c) { byEl[c.element] = (byEl[c.element] || 0) + 1; });

    function charById(id) {
      return g.characters.find(function (c) { return c.id === id; });
    }
    var stars = cfg.stars.map(charById).filter(Boolean);
    if (stars.length < 4) stars = g.characters.slice(0, 5);
    var host = stars[0] || g.characters[0];
    var hostArt = (imgs[host.id] || {}).banner || "";
    var hostIcon = (imgs[host.id] || {}).icon || "";

    var trio = stars.slice(0, 3).map(function (c) {
      var icon = (imgs[c.id] || {}).icon || "";
      return icon ? '<img src="' + esc(icon) + '" alt="" loading="lazy" />' : "";
    }).join("");

    var shownTypes = cfg.types.filter(function (t) { return byEl[t]; });
    var typeChips = shownTypes.map(function (t) {
      return '<span class="gx-el" style="--ec:' + colorOf(t) + '">' +
        (types[t] ? '<img src="' + esc(types[t]) + '" alt="" loading="lazy" />' : "") +
        '<span class="gx-el-name">' + esc(t) + "</span>" +
        '<span class="gx-el-n">' + (byEl[t] || 0) + "</span>" +
      "</span>";
    }).join("");

    var gear = icons[iconKey((g.characters[0].build || {}).best)] || "";
    var teamCount = {};
    g.characters.forEach(function (c) { (c.teams || []).forEach(function (t) { teamCount[t.name] = 1; }); });
    var matIcon = (g.materials.find(function (m) { return m.icon; }) || {}).icon ||
      (window.MATERIAL_ICONS || {})[g.id] || "";

    var tiles =
      '<a class="gx-tile" href="#/' + g.id + '/characters">' +
        '<span class="gx-tile-ic gx-tile-faces">' + trio + "</span>" +
        '<span class="gx-tile-n">' + g.characters.length + "</span>" +
        "<span class=\"gx-tile-l\">Character sheets</span>" +
        '<span class="gx-tile-go">Builds, teams, materials →</span>' +
      "</a>" +
      '<a class="gx-tile" href="#/' + g.id + '/builds">' +
        '<span class="gx-tile-ic">' + (gear ? '<img src="' + esc(gear) + '" alt="" loading="lazy" />' : "") + "</span>" +
        '<span class="gx-tile-n">' + g.buildGuides.length + "</span>" +
        "<span class=\"gx-tile-l\">Build guides</span>" +
        '<span class="gx-tile-go">Stat targets and rotations →</span>' +
      "</a>" +
      '<a class="gx-tile" href="#/' + g.id + '/teams">' +
        '<span class="gx-tile-ic">' + (roles[cfg.roleIcons.teams] ? '<img src="' + esc(roles[cfg.roleIcons.teams]) + '" alt="" loading="lazy" />' : "") + "</span>" +
        '<span class="gx-tile-n">' + Object.keys(teamCount).length + "</span>" +
        "<span class=\"gx-tile-l\">Team comps</span>" +
        '<span class="gx-tile-go">Who plays together →</span>' +
      "</a>" +
      '<a class="gx-tile" href="#/' + g.id + '/materials">' +
        '<span class=\"gx-tile-ic\">' + (matIcon ? '<img src="' + esc(matIcon) + '" alt="" loading="lazy" />' : "") + "</span>" +
        '<span class="gx-tile-n">' + g.materials.length + "</span>" +
        "<span class=\"gx-tile-l\">Material groups</span>" +
        '<span class=\"gx-tile-go\">Farming spots and bosses →</span>' +
      "</a>";

    var spot = stars.map(function (c) {
      var art = imgs[c.id] || {};
      return '<button class="gx-spot" data-char="' + esc(c.id) + '" style="--ec:' + colorOf(c.element) + '" ' +
        'aria-label="Open the ' + esc(c.name) + ' sheet">' +
        (art.banner ? '<img src="' + esc(art.banner) + '" alt="" loading="lazy" />' : "") +
        '<span class="gx-spot-info">' +
          '<span class="gx-spot-name">' + esc(c.name) + "</span>" +
          '<span class="gx-spot-sub">' + (types[c.element] ? '<img src="' + esc(types[c.element]) + '" alt="" />' : "") +
            esc(c.element) + " · " + esc(c.role) + "</span>" +
        "</span>" +
      "</button>";
    }).join("");

    return '<section class="gx-intro gx-intro-' + g.id + '">' +
        '<div class="gx-intro-copy">' +
          '<span class="gx-badge">' + (badge ? '<img class="contain" src="' + esc(badge) + '" alt="" />' : "") + esc(cfg.badge) + "</span>" +
          '<h2>' + esc(cfg.heading) + "</h2>" +
          '<p>' + esc(g.lead) + "</p>" +
          '<div class="gx-cta">' +
            '<a class="btn btn-primary" href="#/' + g.id + '/characters">Browse characters</a>' +
            '<a class="btn btn-ghost" href="#/' + g.id + '/builds">Plan a build</a>' +
          "</div>" +
        "</div>" +
        '<div class="gx-intro-art">' +
          (hostArt ? '<img src="' + esc(hostArt) + '" alt="" />' : "") +
          '<span class="gx-intro-tag">' + esc(host.name) + "</span>" +
        "</div>" +
      "</section>" +
      '<section class="gx-tiles" style="--gc:' + esc(g.accent) + '">' + tiles + "</section>" +
      '<section class="gx-elements">' +
        '<div class="gx-sec-head"><h2>' + esc(cfg.typeHead) + "</h2>" +
          '<p>' + esc(cfg.typeSub) + "</p></div>" +
        '<div class="gx-el-row tx-' + shownTypes.length + '">' + typeChips + "</div>" +
      "</section>" +
      '<section class="gx-spotlight">' +
        '<div class="gx-sec-head"><h2>Start here</h2>' +
          '<p>Tap a face to open its full sheet: gear, stats, materials and teams.</p></div>' +
        '<div class="gx-spot-grid">' + spot + "</div>" +
      "</section>" +
      '<div class="grid-2" style="align-items:start;margin-top:1.6rem">' +
        '<div class="panel prose">' +
          '<h2 style="font-size:1.35rem">What this game is</h2>' +
          g.description.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
          "<h3>Systems that shape every build</h3>" +
          '<ul>' + g.systems.map(function (s) { return "<li><strong>" + esc(s.title) + "</strong> — " + esc(s.text) + "</li>"; }).join("") + "</ul>" +
        "</div>" +
        '<div style="display:grid;gap:1rem">' +
          '<div class="panel">' +
            '<h2 class="gx-h2">' + (badge ? '<img class="contain" src="' + esc(badge) + '" alt="" loading="lazy" />' : "") + "At a glance</h2>" +
            g.facts.map(function (f) {
              return '<div class="kv"><span>' + esc(f.label) + "</span><span>" + esc(f.value) + "</span></div>";
            }).join("") +
            '<div class="kv"><span>Characters on this site</span><span>' + g.characters.length + "</span></div>" +
          "</div>" +
          '<div class="panel">' +
            '<h2 class="gx-h2">' + (hostIcon ? '<img class="round" src="' + esc(hostIcon) + '" alt="" loading="lazy" />' : "") + "This version</h2>" +
            '<div class="note" style="--gc:' + g.accent + '"><strong>' + esc(g.version) + "</strong><br/>" + esc(g.versionNote) + "</div>" +
            '<p class="small muted" style="margin:.9rem 0 0">Build data is checked against this version. Newer units are flagged <span class="tag new">New</span> or <span class="tag upcoming">Upcoming</span> on their cards.</p>' +
          "</div>" +
        "</div>" +
      "</div>";
  }

  function wireOverview(g) {
    var host = document.getElementById("tabContent");
    if (!host) return;
    host.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-char]");
      if (!btn) return;
      var c = g.characters.find(function (x) { return x.id === btn.getAttribute("data-char"); });
      if (c) openChar(g, c);
    });
  }

  /* ---------------- characters ---------------- */
  function viewCharacters(g) {
    var elements = [];
    var roles = [];
    g.characters.forEach(function (c) {
      if (elements.indexOf(c.element) === -1) elements.push(c.element);
      if (roles.indexOf(c.role) === -1) roles.push(c.role);
    });
    var regions = regionsOf(g);

    return '<div class="section-head"><div><h2>Character sheets</h2>' +
      "<p>Filter the roster, then open a card for its full build: gear, stat targets, materials, teams and rotation notes. Use the region filter for the newest regions, Nod-Krai and Snezhnaya.</p></div>" +
      '<span class="count" id="charCount"></span></div>' +
      '<div class="filters">' +
        '<input class="search" id="charSearch" type="search" placeholder="Search name or role…" aria-label="Search characters" />' +
        '<select class="filter" id="fElement"><option value="">All elements</option>' +
          elements.map(function (e) { return '<option value="' + esc(e) + '">' + esc(e) + "</option>"; }).join("") + "</select>" +
        '<select class="filter" id="fRole"><option value="">All roles</option>' +
          roles.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + "</option>"; }).join("") + "</select>" +
        (regions.length ? '<select class="filter" id="fRegion"><option value="">All regions</option>' +
          regions.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + "</option>"; }).join("") + "</select>" : "") +
        '<select class="filter" id="fStatus"><option value="">Any status</option>' +
          '<option value="available">Available</option><option value="new">New this version</option><option value="upcoming">Upcoming</option></select>' +
      "</div>" +
      '<div class="char-grid" id="charGrid"></div>';
  }

  function charCard(g, c) {
    var col = colorOf(c.element);
    var elIcon = (window.ELEMENT_ICONS || {})[c.element] || "";
    return '<button class="char-card r' + (c.rarity || 4) + '" data-char="' + esc(c.id) + '" style="--ec:' + col + '">' +
      '<span class="char-el" aria-hidden="true">' +
        (elIcon ? '<img src="' + esc(elIcon) + '" alt="" loading="lazy" onerror="this.remove()" />' : esc((c.element || "?")[0])) +
      "</span>" +
      '<span class="char-top">' +
        avatar(g, c) +
        "<span>" +
          '<span class="char-name">' + esc(c.name) + "</span>" +
          '<span class="char-sub">' + esc(c.element) + " · " + esc(c.role) + "</span>" +
        "</span>" +
      "</span>" +
      '<span class="stars">' + stars(c.rarity) + "</span>" +
      '<span class="char-tags">' + statusTag(c.status) +
        '<span class="tag">' + esc(c.version) + "</span>" +
        (c.region ? '<span class="tag">' + esc(c.region) + "</span>" : "") +
        (c.gearType ? '<span class="tag">' + esc(c.gearType) + "</span>" : "") +
      "</span>" +
      '<span class="char-desc">' + esc(c.blurb) + "</span>" +
    "</button>";
  }

  function wireCharacters(g) {
    var grid = document.getElementById("charGrid");
    var search = document.getElementById("charSearch");
    var fEl = document.getElementById("fElement");
    var fRole = document.getElementById("fRole");
    var fRegion = document.getElementById("fRegion");
    var fStatus = document.getElementById("fStatus");
    var count = document.getElementById("charCount");

    // Arriving from the news tab with a region pick.
    if (fRegion && pendingRegion) {
      fRegion.value = pendingRegion;
      pendingRegion = null;
    }

    function apply() {
      var q = (search.value || "").toLowerCase().trim();
      var list = g.characters.filter(function (c) {
        if (fEl.value && c.element !== fEl.value) return false;
        if (fRole.value && c.role !== fRole.value) return false;
        if (fRegion && fRegion.value && c.region !== fRegion.value) return false;
        if (fStatus.value && c.status !== fStatus.value) return false;
        if (q && (c.name + " " + c.role + " " + c.element + " " + (c.region || "")).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      count.textContent = list.length + " of " + g.characters.length + " shown";
      grid.innerHTML = list.length
        ? list.map(function (c) { return charCard(g, c); }).join("")
        : '<p class="muted">No characters match those filters.</p>';
    }
    [search, fEl, fRole, fRegion, fStatus].filter(Boolean).forEach(function (node) {
      node.addEventListener("input", apply);
      node.addEventListener("change", apply);
    });
    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-char]");
      if (!btn) return;
      var c = g.characters.find(function (x) { return x.id === btn.getAttribute("data-char"); });
      if (c) openChar(g, c);
    });
    apply();
  }

  /* ---------------- character modal ---------------- */
  function openChar(g, c) {
    var col = colorOf(c.element);
    var html =
      '<div class="sheet-bar">' +
        '<span class="sheet-bar-name">' + esc(c.name) + "</span>" +
        '<span class="sheet-jumps">' +
          '<button class="sheet-jump" type="button" data-jump="sheet-gear">Gear</button>' +
          '<button class="sheet-jump" type="button" data-jump="sheet-stats">Stats</button>' +
          '<button class="sheet-jump" type="button" data-jump="sheet-mats">Materials</button>' +
          '<button class="sheet-jump" type="button" data-jump="sheet-teams">Teams</button>' +
        "</span>" +
      "</div>" +
      '<div class="mh" style="--ec:' + col + '">' +
        portrait(g, c) +
        '<div class="mh-info">' +
          "<h2>" + esc(c.name) + "</h2>" +
          '<div class="sub">' + stars(c.rarity) + " · " + esc(c.element) + " · " + esc(c.role) +
            (c.gearType ? " · " + esc(c.gearType) : "") + "</div>" +
          '<div class="char-tags" style="margin-top:.6rem">' + statusTag(c.status) +
            '<span class="tag">' + esc(c.version) + "</span>" +
            (c.region ? '<span class="tag">' + esc(c.region) + "</span>" : "") +
            (c.released ? '<span class="tag">' + esc(c.released) + "</span>" : "") +
          "</div>" +
        "</div>" +
      "</div>" +
      '<p class="muted" style="font-size:.94rem">' + esc(c.blurb) + "</p>" +

      '<div class="detail-grid">' +
        '<div class="dbox" id="sheet-gear"><h4>Best ' + esc(g.gearLabel) + '</h4><p class="withicon">' + itemIcon(g, c.build.best, "iicon big") + "<strong>" + esc(c.build.best) + "</strong></p><p class=\"small muted\">" + esc(c.build.bestNote) + "</p>" +
          (c.build.alts && c.build.alts.length ? '<h4 style="margin-top:.7rem">Alternatives</h4><ul>' + c.build.alts.map(function (a) { return "<li>" + itemIcon(g, a, "iicon sm") + esc(a) + "</li>"; }).join("") + "</ul>" : "") +
        "</div>" +
        '<div class="dbox"><h4>Best ' + esc(g.setLabel) + "</h4><ul>" + c.build.sets.map(function (s) { return "<li>" + itemIcon(g, s.name, "iicon sm") + "<strong>" + esc(s.name) + "</strong> — " + esc(s.note) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="dbox" id="sheet-stats"><h4>Main stats</h4><ul>' + c.build.main.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>" +
          '<h4 style="margin-top:.7rem">Substat priority</h4><p>' + esc(c.build.sub) + "</p>" +
        "</div>" +
        '<div class="dbox"><h4>Talent priority</h4><p>' + esc(c.build.talents) + "</p>" +
          '<h4 style="margin-top:.7rem">' + esc(g.energyLabel) + "</h4><p>" + esc(c.build.energy || "—") + "</p>" +
        "</div>" +
        '<div class="dbox full" id="sheet-mats" style="grid-column:1/-1"><h4>Materials checklist <span class="checkcount" id="matCount"></span></h4>' +
          '<p class="small muted" style="margin:0 0 .5rem">Tick what you already have. The ticks stay on this phone.</p>' +
          c.materials.map(function (m, i) {
            return '<label class="kv matcheck"><span><input type="checkbox" data-mat="' + i + '" /> ' + esc(m.k) + '</span><span class="kv-v">' + matIcon(g, c, m) + esc(m.v) + "</span></label>";
          }).join("") +
          (c.matNote ? '<p class="small muted" style="margin:.6rem 0 0">' + esc(c.matNote) + "</p>" : "") +
        "</div>" +
        '<div class="dbox" id="sheet-teams"><h4>Teams</h4>' +
          c.teams.map(function (t) {
            return '<div class="teamline"><b>' + esc(t.name) + "</b><span>" + esc(t.members.join(" · ")) + "</span>" +
              (t.note ? '<span class="small muted"> — ' + esc(t.note) + "</span>" : "") + "</div>";
          }).join("") +
        "</div>" +
        '<div class="dbox"><h4>Build notes</h4><ul>' +
          c.tips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
      "</div>" +
      '<p class="small muted" style="margin-top:1rem">Gear names follow the game’s own terminology. Stat targets are guidelines for a comfortable endgame build — exact breakpoints depend on your team buffs.</p>';

    modalBody.innerHTML = html;
    document.body.style.setProperty("--gc", g.accent);
    document.body.style.setProperty("--accent", g.accent);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    wireChecklist(g, c);
    rememberRecent(g, c);

    [].forEach.call(modalBody.querySelectorAll("[data-jump]"), function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.getAttribute("data-jump"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // Tick boxes on the checklist, saved per character so they survive a reload.
  function wireChecklist(g, c) {
    var boxes = [].slice.call(modalBody.querySelectorAll("[data-mat]"));
    if (!boxes.length) return;
    var key = "hoyo-mats:" + g.id + ":" + c.id;
    var saved = lsGet(key, {});
    var count = document.getElementById("matCount");

    function paint() {
      var done = 0;
      boxes.forEach(function (el) {
        var on = !!saved[el.getAttribute("data-mat")];
        el.checked = on;
        if (el.closest("label")) el.closest("label").classList.toggle("done", on);
        if (on) done++;
      });
      if (count) count.textContent = done + " of " + boxes.length + " ready";
    }

    boxes.forEach(function (el) {
      el.addEventListener("change", function () {
        var i = el.getAttribute("data-mat");
        if (el.checked) saved[i] = 1; else delete saved[i];
        lsSet(key, saved);
        paint();
      });
    });
    paint();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    document.body.style.removeProperty("--accent");
  }

  /* ---------------- build guides ---------------- */
  function viewBuilds(g) {
    return '<div class="section-head"><div><h2>Build guides</h2>' +
      "<p>One guide per role archetype. Use these when you are building a new unit from scratch and want the order of operations, not just a gear list.</p></div></div>" +
      g.buildGuides.map(function (b) {
        return '<div class="guide">' +
          '<div class="guide-head"><div><h3>' + esc(b.title) + '</h3><div class="which">' + esc(b.forWho) + "</div></div></div>" +
          '<div class="guide-body">' +
            '<div><h4>The idea</h4><p>' + esc(b.summary) + "</p></div>" +
            '<div><h4>Stat targets</h4><ul>' + b.stats.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div>" +
            '<div class="full"><h4>Order of operations</h4><ul>' + b.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div>" +
            '<div class="full"><h4>Rotation / gameplay loop</h4><p>' + esc(b.loop) + "</p></div>" +
            (b.pitfalls ? '<div class="full"><h4>Common mistakes</h4><ul>' + b.pitfalls.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div>" : "") +
          "</div></div>";
      }).join("") +
      '<div class="note"><strong>Universal rule.</strong> ' + esc(g.universalTip) + "</div>";
  }

  /* ---------------- team builder ---------------- */
  function teamSize(g) { return g.id === "zzz" ? 3 : 4; }
  function teamKey(g) { return "hoyo-teams:" + g.id; }

  function viewTeamBuilder(g) {
    return '<div class="panel teambuilder">' +
      '<h3 style="margin-top:0">Build your own team</h3>' +
      '<p class="small muted">Pick up to ' + teamSize(g) + ' characters. The summary shows their elements, roles and the sets they share. Save the team to keep it on this phone.</p>' +
      '<div class="tb-slots" id="tbSlots"></div>' +
      '<div class="filters"><input class="search" id="tbSearch" type="search" placeholder="Search a character to add…" aria-label="Search characters for the team" /></div>' +
      '<div class="tb-roster" id="tbRoster"></div>' +
      '<p class="tb-sum" id="tbSum"></p>' +
      '<div class="tb-foot"><button class="btn btn-primary" id="tbSave" type="button">Save team</button><span class="small muted" id="tbNote"></span></div>' +
      '<div class="tb-saved" id="tbSaved"></div>' +
    '</div>';
  }

  function wireTeamBuilder(g) {
    var slots = document.getElementById("tbSlots");
    if (!slots) return;
    var roster = document.getElementById("tbRoster");
    var search = document.getElementById("tbSearch");
    var sum = document.getElementById("tbSum");
    var note = document.getElementById("tbNote");
    var savedBox = document.getElementById("tbSaved");
    var max = teamSize(g);
    var picked = [];

    function byId(id) { return g.characters.find(function (x) { return x.id === id; }) || null; }

    function sharedSets() {
      var counts = {};
      picked.forEach(function (id) {
        var c = byId(id);
        if (!c) return;
        ((c.build || {}).sets || []).forEach(function (s) {
          var name = String(s.name).split(/\s+[—–]\s+/)[0].replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
          if (!name) return;
          counts[name] = (counts[name] || 0) + 1;
        });
      });
      return Object.keys(counts).filter(function (k) { return counts[k] > 1; });
    }

    function paintSlots() {
      var html = "";
      for (var i = 0; i < max; i++) {
        var c = byId(picked[i]);
        html += c
          ? '<button class="tb-slot filled" type="button" data-remove="' + esc(c.id) + '" style="--ec:' + colorOf(c.element) + '" aria-label="Remove ' + esc(c.name) + '">' +
              avatar(g, c) + '<span class="tb-slot-info"><span class="tb-slot-name">' + esc(c.name) + "</span>" +
              '<span class="tb-slot-sub">' + esc(c.element) + " · " + esc(c.role) + "</span></span></button>"
          : '<span class="tb-slot empty">Slot ' + (i + 1) + "</span>";
      }
      slots.innerHTML = html;
    }

    function paintRoster() {
      var q = (search.value || "").toLowerCase().trim();
      if (picked.length >= max) {
        roster.innerHTML = '<p class="small muted">The team is full. Tap a slot to remove a character.</p>';
        return;
      }
      var list = g.characters.filter(function (c) {
        if (picked.indexOf(c.id) > -1) return false;
        return !q || (c.name + " " + c.element + " " + c.role).toLowerCase().indexOf(q) > -1;
      }).slice(0, 60);
      roster.innerHTML = list.length
        ? list.map(function (c) {
            return '<button class="tb-chip" type="button" data-add="' + esc(c.id) + '" style="--ec:' + colorOf(c.element) + '">' + avatar(g, c) + esc(c.name) + "</button>";
          }).join("")
        : '<p class="small muted">No character matches that.</p>';
    }

    function paintSummary() {
      if (!picked.length) { sum.innerHTML = ""; return; }
      var chars = picked.map(byId).filter(Boolean);
      var els = [], roles = [];
      chars.forEach(function (c) {
        if (els.indexOf(c.element) === -1) els.push(c.element);
        if (roles.indexOf(c.role) === -1) roles.push(c.role);
      });
      var shared = sharedSets();
      sum.innerHTML = '<b>' + chars.length + " of " + max + '</b> picked · ' + esc(els.join(", ")) + " · " + esc(roles.join(", ")) +
        (shared.length ? "<br/>Shared sets: " + esc(shared.join(", ")) : "");
    }

    function paintAll() { paintSlots(); paintRoster(); paintSummary(); }

    slots.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-remove]");
      if (!btn) return;
      var id = btn.getAttribute("data-remove");
      picked = picked.filter(function (x) { return x !== id; });
      paintAll();
    });
    roster.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-add]");
      if (!btn || picked.length >= max) return;
      picked.push(btn.getAttribute("data-add"));
      paintAll();
    });
    search.addEventListener("input", paintRoster);

    function paintSaved() {
      var teams = lsGet(teamKey(g), []);
      savedBox.innerHTML = teams.length
        ? '<h4 class="tb-h">Saved teams</h4>' + teams.map(function (t, i) {
            return '<div class="tb-saved-row"><button class="tb-load" type="button" data-load="' + i + '">' + esc(t.members.map(function (id) { var c = byId(id); return c ? c.name : id; }).join(" · ")) + "</button>" +
              '<button class="tb-del" type="button" data-del="' + i + '" aria-label="Delete this team">✕</button></div>';
          }).join("")
        : '<p class="small muted">No saved team yet.</p>';
    }

    savedBox.addEventListener("click", function (e) {
      var load = e.target.closest("[data-load]");
      var del = e.target.closest("[data-del]");
      var teams = lsGet(teamKey(g), []);
      if (load) {
        var t = teams[Number(load.getAttribute("data-load"))];
        if (t) {
          picked = t.members.slice(0, max);
          paintAll();
          note.textContent = "Team loaded.";
        }
      } else if (del) {
        teams.splice(Number(del.getAttribute("data-del")), 1);
        lsSet(teamKey(g), teams);
        paintSaved();
        note.textContent = "Team removed.";
      }
    });

    var saveBtn = document.getElementById("tbSave");
    if (saveBtn) saveBtn.addEventListener("click", function () {
      if (!picked.length) { note.textContent = "Pick at least one character first."; return; }
      var teams = lsGet(teamKey(g), []);
      var key = picked.join(",");
      var exists = teams.some(function (t) { return t.members.join(",") === key; });
      if (!exists) {
        teams.unshift({ members: picked.slice() });
        lsSet(teamKey(g), teams.slice(0, 12));
      }
      paintSaved();
      note.textContent = exists ? "That team is already saved." : "Team saved on this phone.";
    });

    paintAll();
    paintSaved();
  }

  /* ---------------- teams ---------------- */
  function viewTeams(g) {
    var seen = {};
    var teams = [];
    g.characters.forEach(function (c) {
      (c.teams || []).forEach(function (t) {
        var key = t.name + "|" + t.members.join(",");
        if (seen[key]) return;
        seen[key] = 1;
        teams.push({ name: t.name, members: t.members, note: t.note, owner: c.name });
      });
    });

    return viewTeamBuilder(g) + '<div class="section-head"><div><h2>Team comps</h2>' +
      "<p>Every comp written on a character sheet, collected here. Each line names a driver and the slots around it — swap the flex slot to match the content.</p></div>" +
      '<span class="count">' + teams.length + " comps</span></div>" +
      '<div class="grid-2">' +
        teams.map(function (t) {
          return '<div class="info-card">' +
            "<h3>" + esc(t.name) + "</h3>" +
            '<div class="char-tags" style="margin-bottom:.5rem">' +
              t.members.map(function (m) { return '<span class="tag">' + esc(m) + "</span>"; }).join("") +
            "</div>" +
            '<p class="small muted">' + esc(t.note) + "</p>" +
            '<p class="small muted" style="margin:0">Sheet: ' + esc(t.owner) + "</p>" +
          "</div>";
        }).join("") +
      "</div>";
  }

  function wireTeams(g) {
    wireTeamBuilder(g);
  }

  /* ---------------- materials ---------------- */
  function matCard(m, groupId) {
    var stars = m.rarity ? new Array(m.rarity + 1).join("★") : "";
    var search = [m.name, groupId, m.desc || ""].concat(m.src || []).join(" ").toLowerCase();
    return '<article class="mat-card r' + (m.rarity || 0) + '" data-group="' + esc(groupId) + '" data-search="' + esc(search) + '">' +
      '<div class="mat-top">' +
        (m.icon
          ? '<img class="mat-art" src="' + esc(m.icon) + '" alt="" loading="lazy" onerror="this.remove()" />'
          : '<span class="mat-art iicon-ph" aria-hidden="true">?</span>') +
        '<div><h4 class="mat-name">' + esc(m.name) + '</h4>' +
          (stars ? '<div class="stars" aria-label="' + m.rarity + ' star">' + stars + '</div>' : '') +
        '</div>' +
      '</div>' +
      (m.src && m.src.length ? '<ul class="mat-src">' + m.src.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' : '') +
      (m.desc ? '<p class="mat-desc">' + esc(m.desc) + '</p>' : '') +
    '</article>';
  }

  function viewMaterialCatalog(g) {
    var cat = (window.GAME_MATERIALS && window.GAME_MATERIALS[g.id]) || null;
    if (!cat || !cat.groups || !cat.groups.length) return '';

    return '<div class="section-head" style="margin-top:2.4rem"><div><h2 style="font-size:1.35rem">Full material catalog</h2>' +
        '<p>Every boss drop, weekly drop, flower, plant, ore, enemy drop and ascension gem, with the in-game icon, where it comes from and its flavour text. ' + cat.total + ' items.</p></div>' +
        '<span class="count">' + cat.total + ' items</span></div>' +
      '<div class="filters" id="matChips">' +
        '<button class="chip active" type="button" data-mgroup="all">All <b>' + cat.total + '</b></button>' +
        cat.groups.map(function (gr) {
          return '<button class="chip" type="button" data-mgroup="' + esc(gr.id) + '">' + esc(gr.name) + ' <b>' + gr.items.length + '</b></button>';
        }).join('') +
      '</div>' +
      '<div class="filters"><input class="search" id="matSearch" type="search" placeholder="Search a material, a boss or an enemy…" aria-label="Search materials" /></div>' +
      '<div class="mat-catalog" id="matCatalog">' +
        cat.groups.map(function (gr) {
          if (!gr.items.length) return '';
          return '<section class="mat-group" data-group="' + esc(gr.id) + '">' +
            '<div class="mat-group-head"><h3>' + esc(gr.name) + ' <span class="count">' + gr.items.length + '</span></h3>' +
              '<p class="small muted">' + esc(gr.blurb) + '</p></div>' +
            '<div class="mat-grid">' + gr.items.map(function (m) { return matCard(m, gr.id); }).join('') + '</div>' +
          '</section>';
        }).join('') +
        '<p class="mat-empty" id="matEmpty" hidden>No material matches that search.</p>' +
      '</div>';
  }

  function wireCardFilter(ids) {
    var box = document.getElementById(ids.box);
    if (!box) return;
    var chips = document.getElementById(ids.chips);
    var input = document.getElementById(ids.input);
    var empty = document.getElementById(ids.empty);
    var cards = [].slice.call(box.querySelectorAll('.mat-card'));
    var sections = [].slice.call(box.querySelectorAll('.mat-group'));
    var chipAttr = ids.chipAttr;
    var group = 'all';

    function apply() {
      var q = (input && input.value ? input.value : '').toLowerCase().trim();
      var shown = 0;
      cards.forEach(function (card) {
        var ok = (group === 'all' || card.getAttribute('data-group') === group) &&
          (!q || card.getAttribute('data-search').indexOf(q) > -1);
        card.hidden = !ok;
        if (ok) shown++;
      });
      sections.forEach(function (sec) {
        sec.hidden = !sec.querySelector('.mat-card:not([hidden])');
      });
      if (empty) empty.hidden = shown > 0;
    }

    if (chips) chips.addEventListener('click', function (e) {
      var chip = e.target.closest('[' + chipAttr + ']');
      if (!chip) return;
      group = chip.getAttribute(chipAttr);
      chips.querySelectorAll('[' + chipAttr + ']').forEach(function (b) { b.classList.toggle('active', b === chip); });
      apply();
    });
    if (input) input.addEventListener('input', apply);
  }

  function wireMaterials(g) {
    wireCardFilter({ box: 'matCatalog', chips: 'matChips', input: 'matSearch', empty: 'matEmpty', chipAttr: 'data-mgroup' });
  }

  function wireWeapons(g) {
    wireCardFilter({ box: 'weaponCatalog', chips: 'weaponChips', input: 'weaponSearch', empty: 'weaponEmpty', chipAttr: 'data-wgroup' });

    var box = document.getElementById('weaponCatalog');
    if (!box) return;
    function open(card) {
      var name = card && card.getAttribute('data-weapon');
      if (name) openWeapon(g, name);
    }
    box.addEventListener('click', function (e) {
      open(e.target.closest('.wp-card'));
    });
    box.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest('.wp-card');
      if (!card) return;
      e.preventDefault();
      open(card);
    });
  }

  function findWeapon(g, name) {
    var cat = (window.GAME_WEAPONS && window.GAME_WEAPONS[g.id]) || null;
    if (!cat) return null;
    for (var i = 0; i < cat.groups.length; i++) {
      var list = cat.groups[i].items;
      for (var j = 0; j < list.length; j++) if (list[j].name === name) return list[j];
    }
    return null;
  }

  function openWeapon(g, name, kind) {
    var w = findWeapon(g, name);
    if (!w) return;
    var noun = kind || "weapon";
    var users = (w.best || []).map(function (n) {
      var c = g.characters.find(function (x) { return x.name === n; }) || null;
      var art = c ? artFor(g, c) : {};
      var sub = c ? [c.element, c.role].filter(Boolean).join(' · ') : '';
      return '<div class="wp-user">' +
        (art.icon ? '<img src="' + esc(art.icon) + '" alt="" loading="lazy" />' : '<span class="wp-user-ph">' + esc(n.charAt(0)) + '</span>') +
        '<span><b>' + esc(n) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' +
      '</div>';
    }).join('');

    var html = '<div class="wp-modal">' +
      '<div class="wp-head">' +
        (w.icon ? '<img class="wp-art" src="' + esc(w.icon) + '" alt="" />' : '') +
        '<div><span class="wp-kind">' + esc(w.rarity ? w.rarity + '★ ' : '') + esc(w.type) + '</span>' +
          '<h3 style="margin:.15rem 0 .35rem">' + esc(w.name) + '</h3>' +
          '<div class="wp-stats">' +
            (w.atk ? '<span><b>Base ATK</b>' + w.atk + '</span>' : '') +
            (w.stat ? '<span><b>' + (kind ? 'Stats' : 'Sub stat') + '</b>' + esc(w.stat) + '</span>' : '') +
            (w.obtain ? '<span><b>Source</b>' + esc(w.obtain) + '</span>' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
      (w.effect ? '<div class="dbox"><h4>' + esc(w.passive || 'Passive') + '</h4><p>' + esc(w.effect) + '</p></div>' : '') +
      '<div class="dbox" style="margin-top:.9rem"><h4>Best characters' + (w.best && w.best.length ? ' (' + w.best.length + ')' : '') + '</h4>' +
        (users ? '<div class="wp-users">' + users + '</div>' : '') +
        '<p class="small muted" style="margin:.2rem 0 0">' + esc(w.best && w.best.length
          ? 'Characters whose build sheet on this site lists this ' + noun + ' as their main pick or an alternative.'
          : 'No build sheet on this site lists this ' + noun + ' yet. ' + w.fit + '.') + '</p>' +
      '</div>' +
    '</div>';

    modalBody.innerHTML = html;
    document.body.style.setProperty('--gc', g.accent);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function weaponCard(w, groupId) {
    var stars = w.rarity ? new Array(w.rarity + 1).join('★') : '';
    var meta = esc(w.type) + (w.atk ? ' · Base ATK ' + w.atk : '') + (w.stat ? ' · ' + esc(w.stat) : '');
    var best = w.best && w.best.length
      ? 'Best for: ' + w.best.slice(0, 4).join(', ') +
        (w.best.length > 4 ? ' +' + (w.best.length - 4) + ' more' : '')
      : w.fit;
    var search = [w.name, groupId, w.type, w.stat, w.passive, w.effect, best].join(' ').toLowerCase();
    return '<article class="mat-card wp-card r' + (w.rarity || 0) + '" role="button" tabindex="0" data-weapon="' + esc(w.name) + '" aria-label="' + esc(w.name + ' — best characters') + '" data-group="' + esc(groupId) + '" data-search="' + esc(search) + '">' +
      '<div class="mat-top">' +
        (w.icon
          ? '<img class="mat-art" src="' + esc(w.icon) + '" alt="" loading="lazy" onerror="this.remove()" />'
          : '<span class="mat-art iicon-ph" aria-hidden="true">?</span>') +
        '<div><h4 class="mat-name">' + esc(w.name) + '</h4>' +
          (stars ? '<div class="stars">' + stars + '</div>' : '') +
        '</div>' +
      '</div>' +
      '<div class="wp-meta">' + meta + '</div>' +
      (w.effect ? '<p class="wp-eff"><b>' + esc(w.passive || 'Passive') + '.</b> ' + esc(w.effect) + '</p>' : '') +
      '<p class="wp-best">' + esc(best) + '</p>' +
    '</article>';
  }

  function viewWeapons(g) {
    var cat = (window.GAME_WEAPONS && window.GAME_WEAPONS[g.id]) || null;
    if (!cat || !cat.groups || !cat.groups.length) return viewMaterials(g);

    return '<div class="section-head"><div><h2>Weapons</h2>' +
        '<p>Every weapon in the game with its base stats, its passive and the characters it suits. Click a weapon to open its best characters. ' + cat.total + ' weapons.</p></div>' +
        '<span class="count">' + cat.total + ' weapons</span></div>' +
      '<div class="filters" id="weaponChips">' +
        '<button class="chip active" type="button" data-wgroup="all">All <b>' + cat.total + '</b></button>' +
        cat.groups.map(function (gr) {
          return '<button class="chip" type="button" data-wgroup="' + esc(gr.id) + '">' + esc(gr.name) + ' <b>' + gr.items.length + '</b></button>';
        }).join('') +
      '</div>' +
      '<div class="filters"><input class="search" id="weaponSearch" type="search" placeholder="Search a weapon, a stat or a character…" aria-label="Search weapons" /></div>' +
      '<div class="mat-catalog" id="weaponCatalog">' +
        cat.groups.map(function (gr) {
          if (!gr.items.length) return '';
          return '<section class="mat-group" data-group="' + esc(gr.id) + '">' +
            '<div class="mat-group-head"><h3>' + esc(gr.name) + ' <span class="count">' + gr.items.length + '</span></h3>' +
              '<p class="small muted">' + esc(gr.blurb) + '</p></div>' +
            '<div class="mat-grid">' + gr.items.map(function (w) { return weaponCard(w, gr.id); }).join('') + '</div>' +
          '</section>';
        }).join('') +
        '<p class="mat-empty" id="weaponEmpty" hidden>No weapon matches that search.</p>' +
      '</div>' +
      '<div class="note" style="margin-top:1.4rem"><strong>Where the best-for line comes from.</strong> The characters are the ones whose build sheet on this site lists the weapon as their main pick or an alternative. When no sheet uses a weapon, the line says what kind of character its secondary stat suits instead. Base ATK is the level 1 value.</div>';
  }

  /* ---------- gear catalogs (Star Rail Light Cones, Zenless W-Engines) ---------- */
  var GEAR = {
    hsr: {
      title: "Light Cones",
      noun: "Light Cone",
      plural: "cones",
      data: function () { return (window.GAME_WEAPONS || {}).hsr; },
      intro: "Every Light Cone in the game, sorted by the path that can wear it, with its passive and the characters it suits. Click a cone to open its best characters.",
      note: "The names are the characters whose build sheet on this site lists the cone as their main pick or an alternative, plus the cone's featured character on the wiki. A cone with no name is a general stat stick — the card says what its path wants instead. Art and passive text come from the Star Rail wiki."
    },
    zzz: {
      title: "W-Engines",
      noun: "W-Engine",
      plural: "engines",
      data: function () { return (window.GAME_WEAPONS || {}).zzz; },
      intro: "Every W-Engine in the game, sorted by specialty, with its rank, base stats, passive and the Agents it suits. Click an engine to open its best Agents.",
      note: "The names are the Agents whose build sheet on this site lists the engine as their main pick or an alternative, plus the engine's exclusive owner on the wiki. An engine with no name is a general stat stick — the card says what its specialty wants instead. Art and passive text come from the ZZZ wiki."
    }
  };

  function wireGear(g) {
    var cfg = GEAR[g.id];
    if (!cfg) return;
    wireCardFilter({ box: 'gearCatalog', chips: 'gearChips', input: 'gearSearch', empty: 'gearEmpty', chipAttr: 'data-ggroup' });

    var box = document.getElementById('gearCatalog');
    if (!box) return;
    function open(card) {
      var name = card && card.getAttribute('data-weapon');
      if (name) openWeapon(g, name, cfg.noun);
    }
    box.addEventListener('click', function (e) {
      open(e.target.closest('.wp-card'));
    });
    box.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest('.wp-card');
      if (!card) return;
      e.preventDefault();
      open(card);
    });
  }

  function viewGear(g) {
    var cfg = GEAR[g.id];
    var cat = cfg && cfg.data();
    if (!cat || !cat.groups || !cat.groups.length) return viewMaterials(g);

    return '<div class="section-head"><div><h2>' + esc(cfg.title) + '</h2>' +
        '<p>' + esc(cfg.intro) + ' ' + cat.total + ' ' + esc(cfg.plural) + '.</p></div>' +
        '<span class="count">' + cat.total + ' ' + esc(cfg.plural) + '</span></div>' +
      '<div class="filters" id="gearChips">' +
        '<button class="chip active" type="button" data-ggroup="all">All <b>' + cat.total + '</b></button>' +
        cat.groups.map(function (gr) {
          return '<button class="chip" type="button" data-ggroup="' + esc(gr.id) + '">' + esc(gr.name) + ' <b>' + gr.items.length + '</b></button>';
        }).join('') +
      '</div>' +
      '<div class="filters"><input class="search" id="gearSearch" type="search" placeholder="Search a ' + esc(cfg.noun.toLowerCase()) + ', a stat or a character…" aria-label="Search ' + esc(cfg.title) + '" /></div>' +
      '<div class="mat-catalog" id="gearCatalog">' +
        cat.groups.map(function (gr) {
          if (!gr.items.length) return '';
          return '<section class="mat-group" data-group="' + esc(gr.id) + '">' +
            '<div class="mat-group-head"><h3>' + esc(gr.name) + ' <span class="count">' + gr.items.length + '</span></h3>' +
              '<p class="small muted">' + esc(gr.blurb) + '</p></div>' +
            '<div class="mat-grid">' + gr.items.map(function (w) { return weaponCard(w, gr.id); }).join('') + '</div>' +
          '</section>';
        }).join('') +
        '<p class="mat-empty" id="gearEmpty" hidden>No ' + esc(cfg.noun) + ' matches that search.</p>' +
      '</div>' +
      '<div class="note" style="margin-top:1.4rem"><strong>Where the best-for line comes from.</strong> ' + esc(cfg.note) + '</div>';
  }

  /* ---------- artifact, relic and Drive Disc sets ---------- */
  var SETS = {
    genshin: {
      title: "Artifact sets",
      noun: "Artifact set",
      intro: "Every artifact set in Genshin Impact with what its 2-piece and 4-piece bonuses do and the characters that wear it. Click a set icon to open the full explanation.",
      note: "The characters are the community-standard picks for the set, plus the ones whose build sheet on this site names it. A set with no names yet is a starter or niche set — the card says what it is for instead. Bonus text and set art come from the Genshin Impact wiki."
    },
    hsr: {
      title: "Relic sets",
      noun: "Relic set",
      intro: "Every relic set and planar ornament with what its 2-piece and 4-piece bonuses do and the characters that wear it. Click a set icon to open the full text.",
      note: "The names are the characters whose build sheet on this site lists the set. Sheets normally name the relic set only, so a planar ornament often has no name. Bonus text and set art come from the Star Rail wiki."
    },
    zzz: {
      title: "Drive Disc sets",
      noun: "Drive Disc set",
      intro: "Every Drive Disc set with its 2-piece and 4-piece bonuses and the Agents that wear it. Click a set icon to open the full text.",
      note: "The names are the Agents whose build sheet on this site lists the set. A set with no name is one that no sheet uses yet. Bonus text and art come from the ZZZ wiki."
    }
  };

  function wireSets(g) {
    var cfg = SETS[g.id];
    if (!cfg) return;
    wireCardFilter({ box: 'setCatalog', chips: 'setChips', input: 'setSearch', empty: 'setEmpty', chipAttr: 'data-sgroup' });

    var box = document.getElementById('setCatalog');
    if (!box) return;
    function open(card) {
      var name = card && card.getAttribute('data-artifact');
      if (name) openArtifact(g, name, cfg.noun);
    }
    box.addEventListener('click', function (e) {
      open(e.target.closest('.ar-card'));
    });
    box.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest('.ar-card');
      if (!card) return;
      e.preventDefault();
      open(card);
    });
  }

  function findArtifact(g, name) {
    var cat = (window.GAME_ARTIFACTS && window.GAME_ARTIFACTS[g.id]) || null;
    if (!cat) return null;
    for (var i = 0; i < cat.groups.length; i++) {
      var list = cat.groups[i].items;
      for (var j = 0; j < list.length; j++) if (list[j].name === name) return list[j];
    }
    return null;
  }

  // The detail sheet: what the set does, its two bonuses, its pieces and who wears it.
  function openArtifact(g, name, word) {
    var a = findArtifact(g, name);
    if (!a) return;
    var users = (a.best || []).map(function (n) {
      var c = g.characters.find(function (x) { return x.name === n; }) || null;
      var art = c ? artFor(g, c) : {};
      var sub = c ? [c.element, c.role].filter(Boolean).join(' · ') : '';
      return '<div class="wp-user">' +
        (art.icon ? '<img src="' + esc(art.icon) + '" alt="" loading="lazy" />' : '<span class="wp-user-ph">' + esc(n.charAt(0)) + '</span>') +
        '<span><b>' + esc(n) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' +
      '</div>';
    }).join('');

    var html = '<div class="wp-modal ar-modal">' +
      '<div class="wp-head">' +
        (a.icon ? '<img class="wp-art" src="' + esc(a.icon) + '" alt="" />' : '') +
        '<div><span class="wp-kind">' + esc(a.rarity ? a.rarity + '★ ' : '') + esc(word || 'Artifact set') + '</span>' +
          '<h3 style="margin:.15rem 0 .35rem">' + esc(a.name) + '</h3>' +
          '<div class="wp-stats">' +
            '<span><b>Pieces</b>' + (a.pieces || []).length + '</span>' +
            (a.source ? '<span><b>Source</b>' + esc(a.source) + '</span>' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
      (a.note ? '<div class="dbox"><h4>What it does</h4><p>' + esc(a.note) + '</p></div>' : '') +
      '<div class="grid-2" style="margin-top:.9rem;align-items:start">' +
        '<div class="dbox"><h4>2-Piece Bonus</h4><p class="ar-bonus">' + esc(a.two || 'This set has no 2-piece bonus.') + '</p></div>' +
        '<div class="dbox"><h4>4-Piece Bonus</h4><p class="ar-bonus">' + esc(a.four || 'This set has no 4-piece bonus.') + '</p></div>' +
      '</div>' +
      ((a.pieces || []).length
        ? '<div class="dbox" style="margin-top:.9rem"><h4>The five pieces</h4><div class="ar-pieces">' +
            a.pieces.map(function (p) { return '<span class="ar-piece">' + esc(p) + '</span>'; }).join('') +
          '</div></div>'
        : '') +
      '<div class="dbox" style="margin-top:.9rem"><h4>Best characters' + (a.best && a.best.length ? ' (' + a.best.length + ')' : '') + '</h4>' +
        (users ? '<div class="wp-users">' + users + '</div>' : '') +
        '<p class="small muted" style="margin:.2rem 0 0">' + esc(a.best && a.best.length
          ? 'Community-standard picks, plus the characters whose build sheet on this site lists this set.'
          : 'No build sheet on this site lists this set yet. ' + (a.note || 'The 2-piece bonus above is what it adds.')) + '</p>' +
      '</div>' +
    '</div>';

    modalBody.innerHTML = html;
    document.body.style.setProperty('--gc', g.accent);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function artifactCard(a, groupId) {
    var starRow = a.rarity ? new Array(a.rarity + 1).join('★') : '';
    var two = a.two ? '2pc: ' + a.two : 'No 2-piece bonus';
    if (a.four) two += ' · 4pc: ' + a.four;
    var best = a.best && a.best.length
      ? 'Best for: ' + a.best.slice(0, 4).join(', ') +
        (a.best.length > 4 ? ' +' + (a.best.length - 4) + ' more' : '')
      : (a.note || 'Best fit: a character that wants this bonus.');
    var search = [a.name, groupId, a.two, a.four, a.note, best].join(' ').toLowerCase();
    return '<article class="mat-card wp-card ar-card r' + (a.rarity || 0) + '" role="button" tabindex="0" data-artifact="' + esc(a.name) + '" aria-label="' + esc(a.name + ' — what it does and its best characters') + '" data-group="' + esc(groupId) + '" data-search="' + esc(search) + '">' +
      '<div class="mat-top">' +
        (a.icon
          ? '<img class="mat-art" src="' + esc(a.icon) + '" alt="" loading="lazy" onerror="this.remove()" />'
          : '<span class="mat-art iicon-ph" aria-hidden="true">?</span>') +
        '<div><h4 class="mat-name">' + esc(a.name) + '</h4>' +
          (starRow ? '<div class="stars">' + starRow + '</div>' : '') +
        '</div>' +
      '</div>' +
      '<div class="wp-meta">' + esc(a.two || 'One-piece set') + '</div>' +
      (a.note ? '<p class="wp-eff">' + esc(a.note) + '</p>' : '') +
      '<p class="wp-best">' + esc(best) + '</p>' +
    '</article>';
  }

  function viewSets(g) {
    var cfg = SETS[g.id];
    var cat = cfg && (window.GAME_ARTIFACTS || {})[g.id];
    if (!cat || !cat.groups || !cat.groups.length) return viewMaterials(g);

    return '<div class="section-head"><div><h2>' + esc(cfg.title) + '</h2>' +
        '<p>' + esc(cfg.intro) + ' ' + cat.total + ' sets.</p></div>' +
        '<span class="count">' + cat.total + ' sets</span></div>' +
      '<div class="filters" id="setChips">' +
        '<button class="chip active" type="button" data-sgroup="all">All <b>' + cat.total + '</b></button>' +
        cat.groups.map(function (gr) {
          return '<button class="chip" type="button" data-sgroup="' + esc(gr.id) + '">' + esc(gr.name) + ' <b>' + gr.items.length + '</b></button>';
        }).join('') +
      '</div>' +
      '<div class="filters"><input class="search" id="setSearch" type="search" placeholder="Search a set, a bonus or a character…" aria-label="Search ' + esc(cfg.title) + '" /></div>' +
      '<div class="mat-catalog" id="setCatalog">' +
        cat.groups.map(function (gr) {
          if (!gr.items.length) return '';
          return '<section class="mat-group" data-group="' + esc(gr.id) + '">' +
            '<div class="mat-group-head"><h3>' + esc(gr.name) + ' <span class="count">' + gr.items.length + '</span></h3>' +
              '<p class="small muted">' + esc(gr.blurb) + '</p></div>' +
            '<div class="mat-grid">' + gr.items.map(function (a) { return artifactCard(a, gr.id); }).join('') + '</div>' +
          '</section>';
        }).join('') +
        '<p class="mat-empty" id="setEmpty" hidden>No set matches that search.</p>' +
      '</div>' +
      '<div class="note" style="margin-top:1.4rem"><strong>Where the best-character line comes from.</strong> ' + esc(cfg.note) + '</div>';
  }

  function viewMaterials(g) {
    return '<div class="section-head"><div><h2>Materials reference</h2>' +
      "<p>Where the shared materials for this game come from. Character sheets list the individual checklist; this tab is the farming map.</p></div></div>" +
      '<div class="tablewrap"><table><thead><tr><th>Material</th><th>Used for</th><th>Where to farm</th><th>Notes</th></tr></thead><tbody>' +
        g.materials.map(function (m) {
          var ic = m.icon ? '<img class="iicon sm" src="' + esc(m.icon) + '" alt="" loading="lazy" onerror="this.remove()" />' : "";
          return "<tr><td><strong>" + ic + esc(m.name) + "</strong></td><td>" + esc(m.use) + "</td><td>" + esc(m.where) + "</td><td class=\"muted\">" + esc(m.note) + "</td></tr>";
        }).join("") +
      "</tbody></table></div>" +
      viewMaterialCatalog(g) +
      '<div class="grid-2" style="margin-top:1.2rem">' +
        '<div class="panel"><h3 style="font-size:1rem">Farming plan</h3><ul class="small" style="padding-left:1.1rem;color:#c3cbe2">' +
          g.farmTips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="panel"><h3 style="font-size:1rem">Weekly &amp; boss locks</h3><ul class="small" style="padding-left:1.1rem;color:#c3cbe2">' +
          g.bossTips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
      "</div>";
  }

  /* ---------------- news (Genshin) ---------------- */
  var NEWS_KINDS = [["", "All"], ["notice", "Notices"], ["event", "Events"], ["news", "News"]];
  var NEWS_LABEL = { notice: "Notice", event: "Event", news: "News" };

  function viewNews(g) {
    var counts = {};
    g.characters.forEach(function (c) { if (c.region) counts[c.region] = (counts[c.region] || 0) + 1; });
    var newest = REGION_ORDER.filter(function (r) { return counts[r]; });

    return '<div class="section-head"><div><h2>News and new-region builds</h2>' +
        "<p>Headlines from the official Genshin Impact feed on HoYoLAB, next to the build sheets for the two newest regions. Each card opens the original post on HoYoLAB.</p></div>" +
        '<span class="count" id="newsCount">Loading feed…</span></div>' +
      '<div class="news-regions">' +
        newest.map(function (r) {
          return '<button class="news-region" type="button" data-go-region="' + esc(r) + '">' +
            '<span class="nr-name">' + esc(r) + '</span><span class="nr-count">' + counts[r] + " build sheets →</span></button>";
        }).join("") +
      "</div>" +
      '<div class="filters" id="newsFilters">' +
        NEWS_KINDS.map(function (k) {
          return '<button class="chip' + (k[0] ? "" : " active") + '" type="button" data-kind="' + k[0] + '">' + k[1] + "</button>";
        }).join("") +
        '<button class="btn btn-ghost news-refresh" type="button" id="newsRefresh">Refresh</button>' +
      "</div>" +
      '<div class="news-grid" id="newsList" aria-live="polite">' +
        '<div class="news-skel"></div><div class="news-skel"></div><div class="news-skel"></div>' +
      "</div>" +
      '<div class="note" style="margin-top:1.2rem"><strong>Where this comes from.</strong> The feed is read from the official Genshin Impact news list on HoYoLAB (notices, events and news) and cached for ten minutes by the local server. HoYoverse can change or remove a post at any time, so every card links to the original.</div>';
  }

  function newsDate(sec) {
    if (!sec) return "";
    return new Date(sec * 1000).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }

  function newsCard(it) {
    var when = newsDate(it.createdAt);
    return '<a class="news-card" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="news-kind ' + esc(it.kind) + '">' + esc(NEWS_LABEL[it.kind] || "News") + "</span>" +
      "<h3>" + esc(it.title) + "</h3>" +
      (it.summary ? "<p>" + esc(it.summary) + "</p>" : "") +
      '<span class="news-foot">' + esc(when) + (when ? " · " : "") + "HoYoLAB ↗</span>" +
    "</a>";
  }

  function wireNews(g) {
    var host = document.getElementById("tabContent");
    var list = document.getElementById("newsList");
    var count = document.getElementById("newsCount");
    var filters = document.getElementById("newsFilters");
    var refresh = document.getElementById("newsRefresh");
    var items = [];
    var kind = "";

    function render() {
      var shown = items.filter(function (it) { return !kind || it.kind === kind; });
      count.textContent = shown.length + " of " + items.length + " posts";
      list.innerHTML = shown.length
        ? shown.map(newsCard).join("")
        : '<p class="muted">Nothing in this filter. Try another category.</p>';
    }
    function fail(msg) {
      count.textContent = "Feed unavailable";
      list.innerHTML = '<div class="note news-error"><strong>The news feed did not load.</strong> ' + esc(msg) +
        " The HoYoLAB API does not allow direct browser calls, so the feed needs the local server (bun serve.js). " +
        'You can still read the posts on <a href="https://www.hoyolab.com/community/2" target="_blank" rel="noopener noreferrer">HoYoLAB</a>.</div>';
    }
    function load() {
      refresh.disabled = true;
      count.textContent = "Loading feed…";
      fetch("/api/genshin-news", { headers: { accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        })
        .then(function (data) {
          items = (data && data.items) || [];
          if (!items.length) { fail("The feed returned no posts."); return; }
          render();
        })
        .catch(function (err) { items = []; fail(String((err && err.message) || err)); })
        .then(function () { refresh.disabled = false; });
    }

    filters.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-kind]");
      if (chip) {
        kind = chip.getAttribute("data-kind");
        filters.querySelectorAll("[data-kind]").forEach(function (b) { b.classList.toggle("active", b === chip); });
        if (items.length) render();
        return;
      }
      if (e.target.closest("#newsRefresh")) load();
    });
    host.addEventListener("click", function (e) {
      var jump = e.target.closest("[data-go-region]");
      if (!jump) return;
      pendingRegion = jump.getAttribute("data-go-region");
      location.hash = "#/" + g.id + "/characters";
    });
    load();
  }

  /* ---------------- primogems (Genshin) ---------------- */
  function primoWishes(v) { return Math.round(v.pulls); }
  function primoPrimos(v) { return Math.round(v.pulls * 160); }

  function viewPrimogems(g) {
    var data = window.GENSHIN_PRIMOGEMS;
    var list = data.versions;
    var wishes = 0, primos = 0, max = 1, released = 0;
    list.forEach(function (v) {
      if (v.pulls > max) max = v.pulls;
      if (v.estimated) return;
      wishes += primoWishes(v);
      primos += primoPrimos(v);
      released++;
    });
    var eras = [];
    list.forEach(function (v) {
      var e = v.v.split(".")[0];
      if (eras.indexOf(e) === -1) eras.push(e);
    });
    var stats = [
      ["Wishes, released updates", wishes.toLocaleString(), "All pulls from 1.0 to 7.2"],
      ["Primogems, released updates", primos.toLocaleString(), "Wishes × 160"],
      ["Average per update", Math.round(wishes / released).toLocaleString(), "Wishes per patch"],
      ["Updates listed", String(list.length), "1.0 through 7.3"]
    ];

    return '<div class="section-head"><div><h2>Primogems by update</h2>' +
        "<p>" + esc(data.intro) + "</p></div>" +
        '<span class="count">1.0 → ' + esc(list[list.length - 1].v) + "</span></div>" +
      '<div class="pg-stats">' +
        stats.map(function (s) {
          return '<div class="pg-stat"><b>' + esc(s[1]) + "</b><span>" + esc(s[0]) + "</span><p>" + esc(s[2]) + "</p></div>";
        }).join("") +
      "</div>" +
      '<div class="filters" id="pgEras"><button class="chip active" type="button" data-era="">All updates</button>' +
        eras.map(function (e) { return '<button class="chip" type="button" data-era="' + e + '">' + e + ".x</button>"; }).join("") +
        '<span class="count" id="pgCount" style="margin-inline-start:auto"></span>' +
      "</div>" +
      '<div class="pg-chart" id="pgChart"><div class="pg-bars">' +
        list.map(function (v) {
          var h = (v.pulls / max) * 100;
          return '<div class="pg-col" data-era="' + v.v.split(".")[0] + '">' +
            '<button class="pg-bar" type="button" style="--h:' + h.toFixed(1) + '" aria-label="' + esc(v.v + ": " + primoWishes(v) + " wishes") + '" title="' + esc(v.v + " — " + primoWishes(v) + " wishes ≈ " + primoPrimos(v).toLocaleString() + " primogems") + '"></button>' +
            '<span class="pg-x">' + esc(v.v) + "</span></div>";
        }).join("") +
      "</div></div>" +
      '<div class="tablewrap"><table><thead><tr><th>Update</th><th>Wishes</th><th>Primogems</th><th>Notes</th></tr></thead><tbody id="pgTable">' +
        list.map(function (v) {
          return '<tr data-era="' + v.v.split(".")[0] + '"><td><strong>' + esc(v.v) + "</strong>" +
            (v.estimated ? ' <span class="tag upcoming">Estimate</span>' : "") + "</td>" +
            "<td>" + primoWishes(v).toLocaleString() + "</td><td>" + primoPrimos(v).toLocaleString() + "</td>" +
            '<td class="muted">' + esc(v.note) + "</td></tr>";
        }).join("") +
      "</tbody></table></div>" +
      '<div class="note" style="margin-top:1.2rem"><strong>How to read this.</strong> ' + esc(data.method) + " " + esc(data.caveat) +
        "<br/><br/><strong>Source.</strong> " + esc(data.source) + "</div>";
  }

  function wirePrimogems() {
    var chips = document.getElementById("pgEras");
    var count = document.getElementById("pgCount");
    var cols = document.querySelectorAll("#pgChart .pg-col");
    var rows = document.querySelectorAll("#pgTable tr");
    function apply(era) {
      var n = 0;
      cols.forEach(function (c) {
        var hit = !era || c.getAttribute("data-era") === era;
        c.hidden = !hit;
        if (hit) n++;
      });
      rows.forEach(function (r) { r.hidden = !!era && r.getAttribute("data-era") !== era; });
      count.textContent = era ? n + " updates in " + era + ".x" : n + " updates · " + (window.GENSHIN_PRIMOGEMS.versions.length - 1) + " released";
    }
    chips.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-era]");
      if (!chip) return;
      chips.querySelectorAll("[data-era]").forEach(function (b) { b.classList.toggle("active", b === chip); });
      apply(chip.getAttribute("data-era"));
    });
    apply("");
  }

  /* ---------------- banners ---------------- */
  function cmpVersion(a, b) {
    var pa = String(a || "0").split(".").map(Number);
    var pb = String(b || "0").split(".").map(Number);
    for (var i = 0; i < Math.max(pa.length, pb.length); i++) {
      var d = (pa[i] || 0) - (pb[i] || 0);
      if (d) return d;
    }
    return 0;
  }

  function viewBanners(g) {
    var b = (window.GAME_BANNERS || {})[g.id] || {};
    var five = g.characters.filter(function (c) { return (c.rarity || 0) >= 5 && c.version; });
    five.sort(function (a, c) { return cmpVersion(c.version, a.version); });
    var fresh = five.filter(function (c) { return c.status === "new" || c.status === "upcoming"; });
    var list = (fresh.length ? fresh : five).slice(0, 8);

    var cards = list.map(function (c) {
      var art = artFor(g, c) || {};
      var src = art.banner || art.icon || "";
      var gear = (c.build || {}).best || "";
      var gearOut = /^tba\b/i.test(gear);
      if (gearOut) gear = "Signature gear not out yet";
      return '<button class="banner-card" data-char="' + esc(c.id) + '" style="--ec:' + colorOf(c.element) + '">' +
        (src ? '<img class="banner-art" src="' + esc(src) + '" alt="" loading="lazy" />' : "") +
        '<span class="banner-info">' +
          '<span class="banner-name">' + esc(c.name) + "</span>" +
          '<span class="banner-sub">' + esc([c.element, c.role, c.version].filter(Boolean).join(" · ")) + "</span>" +
          (gear ? '<span class="banner-gear">' + (gearOut ? "" : itemIcon(g, gear, "iicon sm")) + esc(gear) + "</span>" : "") +
        "</span>" +
        statusTag(c.status) +
      "</button>";
    }).join("");

    // Release order: every character with a version, newest version first.
    var byVer = {};
    g.characters.forEach(function (c) {
      if (!c.version) return;
      (byVer[c.version] = byVer[c.version] || []).push(c);
    });
    var timeline = Object.keys(byVer).sort(function (a, c) { return cmpVersion(c, a); }).map(function (v) {
      var list = byVer[v].sort(function (a, c) { return ((c.rarity || 0) - (a.rarity || 0)) || a.name.localeCompare(c.name); });
      return '<div class="tl-row"><span class="tl-ver">' + esc(v) + "</span>" +
        '<span class="tl-names">' + list.map(function (c) {
          return '<button class="tl-name" type="button" data-char="' + esc(c.id) + '">' + esc(c.name) + ((c.rarity || 0) >= 5 ? " ★" : "") + "</button>";
        }).join("") + "</span></div>";
    }).join("");
    var P = PITY[g.id] || PITY.genshin;

    return '<div class="section-head"><div><h2>Banners</h2>' +
        "<p>Who is featured in the live version and what comes next. Tap a card to open that character's sheet.</p></div>" +
        '<span class="count">' + esc(b.current || g.version) + "</span></div>" +
      '<div class="panel banner-now">' +
        '<div class="kv"><span>Live version</span><span>' + esc(g.version) + "</span></div>" +
        (b.window ? '<p style="margin:.6rem 0 0">' + esc(b.window) + "</p>" : "") +
        (b.next ? '<p style="margin:.4rem 0 0"><strong>Next:</strong> ' + esc(b.next) + "</p>" : "") +
        (b.note ? '<p class="small muted" style="margin:.7rem 0 0">' + esc(b.note) + "</p>" : "") +
      "</div>" +
      '<div class="panel pity">' +
        '<h3 class="banner-h" style="margin-top:0">Pity calculator</h3>' +
        '<p class="small muted" style="margin:0 0 .8rem">A 5★ is guaranteed at ' + P.cap + ' pulls on the character banner. Enter your pity — the pulls since your last 5★ — and what you have saved.</p>' +
        '<div class="pity-grid">' +
          '<label>Pity <input class="search pity-in" id="pityNow" type="number" min="0" max="' + (P.cap - 1) + '" value="0" inputmode="numeric" /></label>' +
          '<label>50/50 <select class="filter" id="pityGuar"><option value="0">Not guaranteed</option><option value="1">Guaranteed</option></select></label>' +
          '<label>' + esc(P.currency) + ' <input class="search pity-in" id="pityCurrency" type="number" min="0" step="10" value="0" inputmode="numeric" /></label>' +
          '<label>' + esc(P.ticket) + ' <input class="search pity-in" id="pityTickets" type="number" min="0" value="0" inputmode="numeric" /></label>' +
        '</div>' +
        '<p class="pity-out" id="pityOut" aria-live="polite"></p>' +
        '<p class="small muted" style="margin:.5rem 0 0">One pull is ' + P.per + ' ' + esc(P.currency.toLowerCase()) + '. Soft pity starts near pull 74, so most 5★s come before the hard cap.</p>' +
      '</div>' +
      '<h3 class="banner-h">Newest 5★</h3>' +
      '<div class="banner-grid">' + cards + "</div>" +
      '<h3 class="banner-h" style="margin-top:1.6rem">Release order</h3>' +
      '<p class="small muted" style="margin:0 0 .7rem">Every character with a version, newest first. Tap a name to open it. ★ marks a 5★.</p>' +
      '<div class="timeline">' + timeline + "</div>" +
      '<div class="note" style="margin-top:1.4rem"><strong>About this tab.</strong> The cards are the newest 5★ units in this codex, marked New or Upcoming on their sheets. Dates come from the version schedules. A banner can change, so check the in-game screen before you spend.</div>';
  }

  function wireBanners(g) {
    var host = document.getElementById("tabContent");
    if (!host) return;
    host.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-char]");
      if (!btn) return;
      var c = g.characters.find(function (x) { return x.id === btn.getAttribute("data-char"); });
      if (c) openChar(g, c);
    });

    // Pity calculator: how many pulls the player has, and what the worst case needs.
    var P = PITY[g.id] || PITY.genshin;
    var now = document.getElementById("pityNow");
    var guar = document.getElementById("pityGuar");
    var cur = document.getElementById("pityCurrency");
    var tick = document.getElementById("pityTickets");
    var out = document.getElementById("pityOut");
    if (!now || !out) return;

    function calc() {
      var pity = Math.max(0, Math.min(P.cap - 1, Number(now.value) || 0));
      var guaranteed = guar.value === "1";
      var pulls = Math.floor((Number(cur.value) || 0) / P.per) + (Number(tick.value) || 0);
      var worst = (guaranteed ? 0 : P.cap) + (P.cap - pity);
      var atLeast = P.cap - pity;
      var msg = "You have <b>" + pulls + " pull" + (pulls === 1 ? "" : "s") + "</b> saved. ";
      msg += guaranteed
        ? "A 5★ is guaranteed in at most <b>" + atLeast + "</b> pulls."
        : "If you lose the 50/50, the worst case is <b>" + worst + "</b> pulls. A win needs " + atLeast + ".";
      if (pulls >= worst) msg += " <b style=\"color:#74e0b0\">You are covered." + "</b>";
      else msg += " You are <b>" + (worst - pulls) + "</b> short of the worst case.";
      out.innerHTML = msg;
    }
    [now, cur, tick].forEach(function (el) { el.addEventListener("input", calc); });
    guar.addEventListener("change", calc);
    calc();
  }

  /* ---------------- site search ---------------- */
  var searchIndexCache = null;

  function gearTabOf(id) { return id === "genshin" ? "weapons" : id === "zzz" ? "wengines" : "lightcones"; }
  function gearNounOf(id) { return id === "genshin" ? "weapon" : id === "zzz" ? "W-Engine" : "Light Cone"; }
  function setTabOf(id) { return id === "genshin" ? "artifacts" : id === "zzz" ? "discs" : "relics"; }
  function setNounOf(id) { return id === "genshin" ? "Artifact set" : id === "zzz" ? "Drive Disc set" : "Relic set"; }

  function siteIndex() {
    if (searchIndexCache) return searchIndexCache;
    var out = [];
    GAMES.forEach(function (g) {
      (g.characters || []).forEach(function (c) {
        var art = artFor(g, c) || {};
        out.push({ game: g.id, kind: "char", id: c.id, name: c.name, sub: g.short + " · " + [c.element, c.role].filter(Boolean).join(" · "), hash: "#/" + g.id + "/characters", icon: art.icon || "" });
      });
      var gear = (window.GAME_WEAPONS || {})[g.id];
      if (gear) gear.groups.forEach(function (gr) {
        gr.items.forEach(function (w) {
          out.push({ game: g.id, kind: "gear", name: w.name, sub: g.short + " · " + (w.type || gr.name), hash: "#/" + g.id + "/" + gearTabOf(g.id), icon: w.icon || "", noun: gearNounOf(g.id) });
        });
      });
      var sets = (window.GAME_ARTIFACTS || {})[g.id];
      if (sets) sets.groups.forEach(function (gr) {
        gr.items.forEach(function (s) {
          out.push({ game: g.id, kind: "set", name: s.name, sub: g.short + " · " + gr.name, hash: "#/" + g.id + "/" + setTabOf(g.id), icon: s.icon || "", word: setNounOf(g.id) });
        });
      });
    });
    searchIndexCache = out;
    return out;
  }

  function searchRender(q) {
    var list = document.getElementById("searchResults");
    var count = document.getElementById("searchCount");
    if (!list) return;
    var index = siteIndex();
    var query = String(q || "").trim().toLowerCase();
    var hits = query ? index.filter(function (it) {
      return (it.name + " " + it.sub).toLowerCase().indexOf(query) > -1;
    }) : index.slice();
    if (count) count.textContent = query ? hits.length + " of " + index.length + " entries" : index.length + " entries";
    hits = hits.slice(0, 40);
    list.innerHTML = hits.length ? hits.map(function (it, i) {
      return '<button class="sresult" type="button" data-sr="' + i + '">' +
        (it.icon ? '<img src="' + esc(it.icon) + '" alt="" loading="lazy" onerror="this.remove()" />' : '<span class="sresult-ph">' + esc(it.name.charAt(0)) + "</span>") +
        "<span><b>" + esc(it.name) + "</b><small>" + esc(it.sub) + "</small></span>" +
      "</button>";
    }).join("") : '<p class="muted">Nothing matches that. Try another spelling.</p>';
    list._hits = hits;
  }

  function openSearch() {
    modalBody.innerHTML =
      '<h3 id="modalTitle">Search the hub</h3>' +
      '<p class="small muted">Find a character, a weapon, a Light Cone, a W-Engine or a set. Pick a result to open its sheet.</p>' +
      '<input class="search" id="siteSearch" type="search" placeholder="Type a name…" aria-label="Search the site" />' +
      '<p class="small muted" id="searchCount" style="margin:.5rem 0 .3rem"></p>' +
      '<div class="sresults" id="searchResults"></div>';
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var input = document.getElementById("siteSearch");
    searchRender("");
    input.addEventListener("input", function () { searchRender(this.value); });
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 30);
    var list = document.getElementById("searchResults");
    list.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-sr]");
      if (!btn) return;
      var it = (list._hits || [])[Number(btn.getAttribute("data-sr"))];
      if (!it) return;
      pendingOpen = { game: it.game, kind: it.kind, id: it.id, name: it.name, noun: it.noun, word: it.word };
      closeModal();
      if (location.hash === it.hash) route(); else location.hash = it.hash;
    });
  }

  /* ---------------- pulls (Star Rail, Zenless) ---------------- */
  function pullsData(g) {
    return g.id === "zzz" ? window.ZZZ_PULLS : window.HSR_PULLS;
  }

  function viewPulls(g) {
    var data = pullsData(g);
    var lab = data.labels || {
      total: "Warps",
      limited: "Limited warps",
      standard: "Standard passes",
      totalNote: "Limited warps plus standard passes",
      limitedNote: "Character and Light Cone banners",
      standardNote: "Standard banner only",
      avgNote: "Warps per patch"
    };
    var list = data.versions;
    var warps = 0, limited = 0, standard = 0, max = 1, released = 0;
    list.forEach(function (v) {
      if (v.warps > max) max = v.warps;
      if (v.estimated) return;
      warps += v.warps;
      limited += v.limited;
      standard += v.standard;
      released++;
    });
    var eras = [];
    list.forEach(function (v) {
      var e = v.v.split(".")[0];
      if (eras.indexOf(e) === -1) eras.push(e);
    });
    var stats = [
      [lab.total + ", released updates", Math.round(warps).toLocaleString(), lab.totalNote],
      [lab.limited, Math.round(limited).toLocaleString(), lab.limitedNote],
      [lab.standard, Math.round(standard).toLocaleString(), lab.standardNote],
      ["Average per update", Math.round(warps / released).toLocaleString(), lab.avgNote]
    ];

    return '<div class="section-head"><div><h2>' + esc(data.title || "Stellar Jade by update") + '</h2>' +
        "<p>" + esc(data.intro) + "</p></div>" +
        '<span class="count">1.0 → ' + esc(list[list.length - 1].v) + "</span></div>" +
      '<div class="pg-stats">' +
        stats.map(function (s) {
          return '<div class="pg-stat"><b>' + esc(s[1]) + "</b><span>" + esc(s[0]) + "</span><p>" + esc(s[2]) + "</p></div>";
        }).join("") +
      "</div>" +
      '<div class="filters" id="pgEras"><button class="chip active" type="button" data-era="">All updates</button>' +
        eras.map(function (e) { return '<button class="chip" type="button" data-era="' + e + '">' + e + ".x</button>"; }).join('') +
        '<span class="count" id="pgCount" style="margin-inline-start:auto"></span>' +
      "</div>" +
      '<div class="pg-chart" id="pgChart"><div class="pg-bars">' +
        list.map(function (v) {
          var h = (v.warps / max) * 100;
          return '<div class="pg-col" data-era="' + v.v.split(".")[0] + '">' +
            '<button class="pg-bar" type="button" style="--h:' + h.toFixed(1) + '" aria-label="' + esc(v.v + ": " + Math.round(v.warps) + " " + lab.total.toLowerCase()) + '" title="' + esc(v.v + " — " + Math.round(v.warps) + " " + lab.total.toLowerCase() + ", " + Math.round(v.limited) + " limited") + '"></button>' +
            '<span class="pg-x">' + esc(v.v) + "</span></div>";
        }).join("") +
      "</div></div>" +
      '<div class="tablewrap"><table><thead><tr><th>Update</th><th>' + esc(lab.limited) + '</th><th>' + esc(lab.standard) + '</th><th>All ' + esc(lab.total.toLowerCase()) + '</th><th>Notes</th></tr></thead><tbody id="pgTable">' +
        list.map(function (v) {
          return '<tr data-era="' + v.v.split(".")[0] + '"><td><strong>' + esc(v.v) + "</strong>" +
            (v.estimated ? ' <span class="tag upcoming">Estimate</span>' : "") + "</td>" +
            "<td>" + Math.round(v.limited).toLocaleString() + "</td><td>" + Math.round(v.standard).toLocaleString() + "</td>" +
            "<td>" + Math.round(v.warps).toLocaleString() + "</td>" +
            '<td class="muted">' + esc(v.note) + "</td></tr>";
        }).join("") +
      "</tbody></table></div>" +
      '<div class="note" style="margin-top:1.2rem"><strong>How to read this.</strong> ' + esc(data.method) + " " + esc(data.caveat) +
        "<br/><br/><strong>Source.</strong> " + esc(data.source) + "</div>";
  }

  function wirePulls(g) {
    var chips = document.getElementById("pgEras");
    if (!chips) return;
    var data = pullsData(g);
    var count = document.getElementById("pgCount");
    var cols = document.querySelectorAll("#pgChart .pg-col");
    var rows = document.querySelectorAll("#pgTable tr");
    function apply(era) {
      var n = 0;
      cols.forEach(function (c) {
        var hit = !era || c.getAttribute("data-era") === era;
        c.hidden = !hit;
        if (hit) n++;
      });
      rows.forEach(function (r) { r.hidden = !!era && r.getAttribute("data-era") !== era; });
      var released = data.versions.filter(function (v) { return !v.estimated; }).length;
      count.textContent = era ? n + " updates in " + era + ".x" : n + " updates · " + released + " released";
    }
    chips.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-era]");
      if (!chip) return;
      chips.querySelectorAll("[data-era]").forEach(function (b) { b.classList.toggle("active", b === chip); });
      apply(chip.getAttribute("data-era"));
    });
    apply("");
  }

  /* ---------------- map (Genshin) ---------------- */
  // Same HoYoLAB feed as the News tab, matched to the two newest regions by keyword.
  var MAP_NEWS = [
    ["Nod-Krai", /nod[-\s]?krai|nasha|hiisi|lemp[oö]|frost moon|kuuvahki|moonsign|lunar/i,
      /snezhnaya|snezhnayan|tsaritsa|zapolyarny|anastasya|danica/i],
    ["Snezhnaya", /snezhnaya|snezhnayan|tsaritsa|zapolyarny|anastasya|danica|\b7\.3\b/i, null]
  ];
  var newsFeed = null;
  function getNews() {
    if (!newsFeed) {
      newsFeed = fetch("/api/genshin-news", { headers: { accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        })
        .then(function (data) { return (data && data.items) || []; })
        .catch(function (err) { newsFeed = null; throw err; });
    }
    return newsFeed;
  }
  function mapIcon(name, cls) {
    var key = iconKey(name);
    var src = (window.MAP_ICONS && window.MAP_ICONS[key]) ||
      ((window.GAME_ICONS && window.GAME_ICONS.genshin) || {})[key];
    if (!src) return '<span class="iicon ' + (cls ? cls + " " : "") + 'iicon-ph" aria-hidden="true">' + esc(String(name || "?").charAt(0)) + "</span>";
    return '<img class="iicon' + (cls ? " " + cls : "") + '" src="' + esc(src) + '" alt="" loading="lazy" onerror="this.remove()" />';
  }

  // Farm pins: one per domain, field boss, weekly boss, local specialty and monster camp.
  // Each pin sits on a ring around its region centre, so it shows the area to search,
  // not an exact spawn point. Layers let the reader show one kind at a time.
  var FARM_KINDS = [
    ["domain", "Domains"],
    ["boss", "Field bosses"],
    ["weekly", "Weekly bosses"],
    ["specialty", "Level-up items"],
    ["mob", "Monster drops"]
  ];
  var FARM_COLOR = { domain: "#74e0b0", boss: "#ff7a55", weekly: "#b48cff", specialty: "#f2c15a", mob: "#4fc3f7" };
  var FARM_LABEL = { domain: "Domain", boss: "Field boss", weekly: "Weekly boss", specialty: "Level-up item", mob: "Monster drop" };
  var farmPins = [];

  function placesOf(r) {
    var out = [];
    (r.domains || []).forEach(function (d) { out.push({ kind: "domain", n: d.n, w: d.w }); });
    (r.bosses || []).forEach(function (b) { out.push({ kind: "boss", n: b.n, w: b.w, drop: b.drop }); });
    (r.weekly || []).forEach(function (b) { out.push({ kind: "weekly", n: b.n, w: b.w, drop: b.drop }); });
    (r.specialties || []).forEach(function (m) { out.push({ kind: "specialty", n: m.n, w: m.w }); });
    (r.mobs || []).forEach(function (m) { out.push({ kind: "mob", n: m.n, w: m.w, drop: m.drop }); });
    return out;
  }

  // Ring layout: alternate two radii so neighbours stay apart without random positions.
  function farmPinsOf(r) {
    var places = placesOf(r);
    var step = (Math.PI * 2) / Math.max(places.length, 1);
    return places.map(function (p, i) {
      var ring = i % 2 === 0 ? 1 : 0.6;
      var ang = -Math.PI / 2 + step * i;
      return {
        region: r.id,
        regionName: r.name,
        kind: p.kind,
        name: p.n,
        where: p.w,
        drop: p.drop || "",
        x: r.x + Math.cos(ang) * 3.6 * ring,
        y: r.y + Math.sin(ang) * 4.8 * ring
      };
    });
  }

  function regionCard(g, r) {
    var col = colorOf(r.element);
    var html = '<section class="region-card" id="region-' + esc(r.id) + '" style="--gc:' + col + '">' +
      '<header class="region-head"><h3>' + esc(r.name) + '</h3>' +
        '<div class="char-tags">' + statusTag(r.status) + '<span class="tag">' + esc(r.element) + "</span></div></header>" +
      '<p class="small muted" style="margin:.5rem 0 .7rem">' + esc(r.blurb) + "</p>" +
      '<div class="region-areas">' + r.areas.map(function (a) { return '<span class="tag">' + esc(a) + "</span>"; }).join("") + "</div>";

    if (r.specialties.length) {
      html += '<h4>Local specialties</h4><div class="mat-grid">' +
        r.specialties.map(function (m) {
          return '<div class="mat-row">' + mapIcon(m.n, "sm") +
            '<span><span class="mname">' + esc(m.n) + '</span><br /><span class="mwhere">' + esc(m.w) + "</span></span></div>";
        }).join("") + "</div>";
    }
    if (r.domains.length) {
      html += '<h4>Domains</h4><ul class="mat-list">' +
        r.domains.map(function (d) { return "<li><strong>" + esc(d.n) + "</strong> — " + esc(d.w) + "</li>"; }).join("") + "</ul>";
    }
    if (r.bosses.length) {
      html += '<h4>Field bosses</h4><ul class="mat-list">' +
        r.bosses.map(function (b) {
          return '<li>' + mapIcon(b.drop, "sm") + "<strong>" + esc(b.n) + "</strong> — " + esc(b.w) +
            ' <span class="muted">· ' + esc(b.drop) + "</span></li>";
        }).join("") + "</ul>";
    }
    if (r.weekly.length) {
      html += '<h4>Weekly bosses</h4><ul class="mat-list">' +
        r.weekly.map(function (b) { return '<li>' + mapIcon(b.drop, "sm") + "<strong>" + esc(b.n) + "</strong> — " + esc(b.w) + "</li>"; }).join("") + "</ul>";
    }
    if (r.mobs && r.mobs.length) {
      html += '<h4>Monster camps</h4><ul class="mat-list">' +
        r.mobs.map(function (m) {
          return "<li>" + mapIcon(m.drop, "sm") + "<strong>" + esc(m.n) + "</strong> — " + esc(m.w) +
            (m.drop ? ' <span class="muted">· ' + esc(m.drop) + "</span>" : "") + "</li>";
        }).join("") + "</ul>";
    }
    if (r.drops.length) {
      html += '<p class="small muted" style="margin:.7rem 0 0">Common drops: ' + r.drops.map(esc).join(" · ") + "</p>";
    }
    if (!r.specialties.length && !r.domains.length && !r.bosses.length) {
      html += '<p class="small muted" style="margin:.7rem 0 0">Nothing to farm here yet — the region is not open.</p>';
    }
    return html + "</section>";
  }

  function viewMap(g) {
    var map = window.GAME_MAP;
    farmPins = [];
    var counts = {};
    var pinsHtml = "";
    map.regions.forEach(function (r) {
      farmPinsOf(r).forEach(function (p) {
        var idx = farmPins.length;
        farmPins.push(p);
        counts[p.kind] = (counts[p.kind] || 0) + 1;
        pinsHtml += '<button class="farmpin" type="button" data-farm="' + idx + '" data-kind="' + p.kind +
          '" style="left:' + p.x.toFixed(2) + "%;top:" + p.y.toFixed(2) + "%;--pc:" + FARM_COLOR[p.kind] + '"' +
          ' title="' + esc(p.name + " — " + p.where) + '" aria-label="' + esc(FARM_LABEL[p.kind] + ": " + p.name + " — " + p.where) + '">' +
          '<span class="farmdot"></span><span class="farmlabel">' + esc(p.name) + "</span></button>";
      });
    });
    return '<div class="section-head"><div><h2>Map of Teyvat</h2>' +
        "<p>" + esc(map.caption) + "</p></div>" +
        '<span class="count">' + map.regions.length + " regions · " + farmPins.length + " farm pins</span></div>" +
      '<div class="map-layout">' +
        '<div class="map-stage"><div class="map-canvas" id="mapCanvas">' +
          '<img class="map-img" src="' + esc(map.image) + '" alt="Full map of Teyvat: Mondstadt, Liyue, Inazuma, Sumeru, Fontaine, Natlan, Nod-Krai and Snezhnaya" />' +
          pinsHtml +
          map.regions.map(function (r) {
            return '<button class="mappin" data-region="' + esc(r.id) + '" style="left:' + r.x + "%;top:" + r.y + "%;--gc:" + colorOf(r.element) + '">' +
              '<span class="mappin-dot"></span><span class="mappin-label">' + esc(r.name) + "</span></button>";
          }).join("") +
        "</div>" +
        '<div class="map-bar"><button class="btn btn-ghost map-reset" id="mapReset">Whole map</button>' +
          '<div class="map-layers" id="mapLayers"><button class="chip active" type="button" data-layer="all">All pins</button>' +
            FARM_KINDS.map(function (k) {
              return '<button class="chip" type="button" data-layer="' + k[0] + '">' + k[1] + " (" + (counts[k[0]] || 0) + ")";
            }).join("") +
          "</div>" +
          '<span class="small muted">Pick a region to zoom. Use the layers to show one kind of pin.</span></div>' +
        '<div class="map-info" id="mapInfo" hidden></div>' +
        "</div>" +
        '<aside class="map-legend"><h3>Regions</h3><p class="small muted">Materials by region</p><nav>' +
          map.regions.map(function (r) {
            return '<button class="map-legion" data-region="' + esc(r.id) + '" style="--gc:' + colorOf(r.element) + '"><span class="dot"></span>' + esc(r.name) + "</button>";
          }).join("") +
        "</nav></aside>" +
      "</div>" +
      '<section class="map-news"><div class="section-head"><div><h2>New in Nod-Krai and Snezhnaya</h2>' +
        "<p>Newest posts from the same HoYoLAB feed, matched to the two newest regions. The map cards below list where each item drops.</p></div>" +
        '<a class="btn btn-ghost" href="#/genshin/news">All news →</a></div>' +
        '<div class="map-news-grid" id="mapNewsGrid"><div class="news-skel"></div><div class="news-skel"></div></div></section>' +
      '<div class="region-grid">' + map.regions.map(function (r) { return regionCard(g, r); }).join("") + "</div>" +
      '<div class="note" style="margin-top:1.3rem">' + esc(map.note) + "</div>";
  }

  function wireMap() {
    var map = window.GAME_MAP;
    var canvas = document.getElementById("mapCanvas");
    var reset = document.getElementById("mapReset");
    function pick(id, scroll) {
      var r = map.regions.find(function (x) { return x.id === id; });
      document.querySelectorAll(".mappin, .map-legion").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-region") === id);
      });
      document.querySelectorAll(".region-card").forEach(function (c) {
        c.classList.toggle("active", c.id === "region-" + id);
      });
      if (!r) { canvas.classList.remove("zoomed"); return; }
      canvas.style.transformOrigin = r.x + "% " + r.y + "%";
      canvas.classList.add("zoomed");
      if (scroll === false) return;
      var card = document.getElementById("region-" + r.id);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    var info = document.getElementById("mapInfo");
    var layers = document.getElementById("mapLayers");

    function showPin(idx) {
      var p = farmPins[idx];
      if (!p) return;
      pick(p.region, false);
      document.querySelectorAll(".farmpin.active").forEach(function (n) { n.classList.remove("active"); });
      var pin = document.querySelector('.farmpin[data-farm="' + idx + '"]');
      if (pin) pin.classList.add("active");
      info.hidden = false;
      info.innerHTML = '<div class="mi-head"><span class="mi-kind" style="--pc:' + FARM_COLOR[p.kind] + '">' +
          FARM_LABEL[p.kind] + "</span><strong>" + esc(p.name) + "</strong></div>" +
        '<p class="small muted">' + esc(p.regionName) + " · " + esc(p.where) + "</p>" +
        (p.drop ? '<p class="small">' + mapIcon(p.drop, "sm") + " " + esc(p.drop) + "</p>" : "") +
        '<button class="btn btn-ghost mi-go" type="button" data-region="' + esc(p.region) + '">Open region card</button>';
    }

    document.getElementById("tabContent").addEventListener("click", function (e) {
      var pin = e.target.closest("[data-farm]");
      if (pin) { showPin(Number(pin.getAttribute("data-farm"))); return; }
      var chip = e.target.closest("[data-layer]");
      if (chip) {
        var layer = chip.getAttribute("data-layer");
        layers.querySelectorAll("[data-layer]").forEach(function (b) { b.classList.toggle("active", b === chip); });
        document.querySelectorAll(".farmpin").forEach(function (n) {
          n.hidden = layer !== "all" && n.getAttribute("data-kind") !== layer;
        });
        return;
      }
      var btn = e.target.closest("[data-region]");
      if (btn) pick(btn.getAttribute("data-region"));
    });
    reset.addEventListener("click", function () {
      canvas.classList.remove("zoomed");
      info.hidden = true;
      document.querySelectorAll(".mappin.active, .map-legion.active, .region-card.active, .farmpin.active").forEach(function (n) { n.classList.remove("active"); });
    });

    // Same feed as the News tab, filtered to the two newest regions.
    var newsHost = document.getElementById("mapNewsGrid");
    if (newsHost) {
      getNews().then(function (items) {
        if (!items.length) throw new Error("The feed returned no posts.");
        newsHost.innerHTML = MAP_NEWS.map(function (row) {
          var hits = items.filter(function (it) {
            var text = it.title + " " + it.summary;
            return row[1].test(text) && !(row[2] && row[2].test(text));
          }).slice(0, 3);
          if (!hits.length) {
            return '<div class="map-news-col"><h4>' + esc(row[0]) + "</h4>" +
              '<p class="small muted">No post in today’s feed names ' + esc(row[0]) +
              '. The region cards below still list every farm spot.</p>' +
              '<a class="btn btn-ghost mi-go" href="#/genshin/news">Read the full feed →</a></div>';
          }
          var fallback = "";
          return '<div class="map-news-col"><h4>' + esc(row[0]) + "</h4>" + fallback +
            hits.map(function (it) {
              return '<a class="map-news-item" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">' +
                '<span class="mni-title">' + esc(it.title) + "</span>" +
                '<span class="mni-foot">' + esc(NEWS_LABEL[it.kind] || "News") + (it.createdAt ? " · " + esc(newsDate(it.createdAt)) : "") + "</span></a>";
            }).join("") + "</div>";
        }).join("");
      }).catch(function (err) {
        newsHost.innerHTML = '<div class="note news-error"><strong>The feed did not load.</strong> ' +
          esc(String((err && err.message) || err)) + " The map and the farm pins still work without it.</div>";
      });
    }
  }

  /* ---------------- language (Arabic labels) ---------------- */
  // Arabic mode uses our own label list (data/ar.js) instead of a machine translator, so
  // category names use the words Arabic players use in-game. Every text piece the SPA
  // renders gets a lookup as it is inserted; guide paragraphs stay in English.
  var LANG_KEY = "hoyo-lang";
  var AR = window.AR_UI || null;
  var AR_PAT = window.AR_PATTERNS || [];

  function savedLang() {
    var stored = null;
    try { stored = localStorage.getItem(LANG_KEY); } catch (e) {}
    return stored === "ar" ? "ar" : "en";
  }

  function arLookup(raw) {
    if (!AR) return null;
    var t = raw.replace(/\s+/g, " ").trim();
    if (!t) return null;
    if (Object.prototype.hasOwnProperty.call(AR, t)) return AR[t];
    for (var i = 0; i < AR_PAT.length; i++) {
      if (AR_PAT[i][0].test(t)) return t.replace(AR_PAT[i][0], AR_PAT[i][1]);
    }
    // Compound labels such as "Anemo · Support / Healer": translate each part.
    if (/ · | \/ |, /.test(t)) {
      var changed = false;
      var parts = t.split(/( · | \/ |, )/).map(function (p) {
        if (/^[ ·/,]+$/.test(p)) return p;
        var one = arLookup(p);
        if (one != null) { changed = true; return one; }
        return p;
      });
      if (changed) return parts.join("");
    }
    return null;
  }

  function arText(node) {
    var raw = node.nodeValue;
    var ar = arLookup(raw);
    if (ar == null) return;
    var lead = raw.match(/^\s*/)[0];
    var tail = raw.match(/\s*$/)[0];
    node.nodeValue = lead + ar + tail;
  }

  function arAttrs(el) {
    ["placeholder", "aria-label", "title"].forEach(function (name) {
      var v = el.getAttribute(name);
      if (!v) return;
      var ar = arLookup(v);
      if (ar != null) el.setAttribute(name, ar);
    });
  }

  function translateTree(root) {
    if (!AR || !root) return;
    if (root.nodeType === 3) {
      if (root.parentElement) arText(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    if (root.nodeType === 1) {
      if (root.closest("script,style,.notranslate")) return;
      arAttrs(root);
    }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (!p || p.closest("script,style,.notranslate")) continue;
      arText(n);
    }
    if (root.querySelectorAll) {
      var els = root.querySelectorAll("[placeholder],[aria-label],[title]");
      for (var i = 0; i < els.length; i++) {
        if (!els[i].closest(".notranslate")) arAttrs(els[i]);
      }
      // English guide text keeps its own left-to-right direction inside the RTL page.
      var prose = root.querySelectorAll("p, li, .char-desc");
      for (var j = 0; j < prose.length; j++) {
        if (!prose[j].hasAttribute("dir")) prose[j].setAttribute("dir", "auto");
      }
    }
  }

  function watchArabic() {
    if (!AR) return;
    translateTree(document.body);
    if (!window.MutationObserver) return;
    var busy = false;
    var mo = new MutationObserver(function (muts) {
      if (busy) return;
      busy = true;
      muts.forEach(function (m) {
        if (m.type === "characterData") {
          if (m.target.parentElement) translateTree(m.target.parentElement);
          return;
        }
        m.addedNodes.forEach(function (n) {
          if (n.nodeType === 3) { if (n.parentElement) translateTree(n.parentElement); }
          else translateTree(n);
        });
      });
      busy = false;
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function applyLangState(lang) {
    var isAr = lang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.body.classList.toggle("lang-ar", isAr);
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = isAr ? "EN" : "AR";
      btn.setAttribute("aria-label", isAr ? "Switch the website back to English" : "Translate the website to Arabic");
      btn.setAttribute("title", isAr ? "English" : "العربية");
      btn.setAttribute("aria-pressed", String(isAr));
    }
  }

  var langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var next = savedLang() === "ar" ? "en" : "ar";
      try { localStorage.setItem(LANG_KEY, next); } catch (e) {}
      location.reload();
    });
  }

  /* ---------------- router ---------------- */
  function route() {
    var hash = location.hash.replace(/^#\/?/, "");
    var parts = hash.split("/").filter(Boolean);
    if (!parts.length) renderHome(); else renderGame(parts[0], parts[1]);
  }

  window.addEventListener("hashchange", route);
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest("#navSearch")) return;
    var nav = document.getElementById("mainNav");
    if (nav) nav.classList.remove("open");
    var toggle = document.getElementById("navToggle");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    openSearch();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
  document.getElementById("navToggle").addEventListener("click", function () {
    var nav = document.getElementById("mainNav");
    var open = nav.classList.toggle("open");
    this.setAttribute("aria-expanded", String(open));
  });

  // Restore the chosen language and paint the Arabic/RTL state before the first render so
  // there is no flash of LTR layout.
  var bootLang = savedLang();
  applyLangState(bootLang);
  if (bootLang === "ar") watchArabic();

  /* ---------------- install as an app (PWA) ---------------- */
  // Android (Chrome) and desktop browsers fire `beforeinstallprompt`: we keep the event
  // and open the real install dialog. iOS never fires it, so the button shows the steps
  // for the “Add to Home Screen” menu instead.
  var installBtn = document.getElementById("installBtn");
  var installEvent = null;
  var isStandalone = false;
  try {
    isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
  } catch (e) {}

  function isIos() {
    var ua = navigator.userAgent || "";
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }

  function showInstallButton() {
    if (installBtn && !isStandalone) installBtn.hidden = false;
  }

  function installHelp() {
    var steps = isIos()
      ? ["Open this page in Safari.",
         "Tap the Share button at the bottom of the screen. It is a square with an arrow.",
         "Scroll down and tap “Add to Home Screen”.",
         "Tap “Add”. The icon then sits next to your other apps."]
      : ["Open the browser menu. It is the three dots at the top right.",
         "Tap “Install app” or “Add to Home screen”.",
         "Tap “Install”. The icon then sits next to your other apps."];
    modalBody.innerHTML =
      '<h3 id="modalTitle">Put the hub on your phone</h3>' +
      '<p class="small muted">The hub then opens like a normal app: its own icon, full screen, and it keeps working when the phone has no connection.</p>' +
      '<ol class="install-help">' + steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" +
      '<p class="small muted">On a computer, use the install button in the address bar of Chrome or Edge.</p>';
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  if (installBtn) {
    installBtn.addEventListener("click", function () {
      var e = installEvent;
      if (e) {
        installEvent = null;   // the saved event works only once
        // prompt() returns a promise, and it refuses to open in some cases (no fresh
        // user gesture, app already installed, desktop browser). When that happens,
        // and when the user closes the dialog, show the steps instead of nothing.
        try {
          Promise.resolve(e.prompt()).then(function () {
            return e.userChoice;
          }).then(function (choice) {
            if (!choice || choice.outcome !== "accepted") installHelp();
          }).catch(function () { installHelp(); });
          return;
        } catch (err) {
          installHelp();
          return;
        }
      }
      installHelp();
    });
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    installEvent = e;
    showInstallButton();
  });
  window.addEventListener("appinstalled", function () {
    isStandalone = true;
    installEvent = null;
    if (installBtn) installBtn.hidden = true;
  });

  // Show the button on every device that is not already running the installed app.
  // Chrome opens its own install dialog through the saved event; every other browser
  // gets the short help sheet.
  showInstallButton();

  // The service worker is what makes the app work with no connection. It needs
  // https (or localhost), so skip it when the page is opened from a file.
  if ("serviceWorker" in navigator &&
      (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  route();
})();
