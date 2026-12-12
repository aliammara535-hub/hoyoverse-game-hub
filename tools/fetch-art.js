// Downloads character icons (+ scaled banner art) from the Fandom wikis into assets/img/chars.
// Writes data/images.js manifest. Fan use only — assets belong to HoYoverse.
import { mkdir } from "node:fs/promises";

globalThis.window = globalThis;
await import("../data/genshin.js");
await import("../data/genshin-roster.js");
await import("../data/genshin-roster2.js");
await import("../data/hsr.js");
await import("../data/zzz.js");
const GAMES = [globalThis.GAME_GENSHIN, globalThis.GAME_HSR, globalThis.GAME_ZZZ];

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const WIKI = {
  genshin: "https://genshin-impact.fandom.com",
  hsr: "https://honkai-star-rail.fandom.com",
  zzz: "https://zenless-zone-zero.fandom.com",
};

// Wiki page name overrides where the sheet name differs from the wiki title.
const ALIAS = {
  genshin: {
    kazuha: "Kazuha", ayaka: "Ayaka", "hu-tao": "Hu Tao", raiden: "Raiden Shogun",
    "anastasya": "Anastasya", "neuvillette": "Neuvillette", "arlecchino": "Arlecchino",
  },
  hsr: {
    "dan-heng-il": "Dan Heng • Imbibitor Lunae", "ruan-mei": "Ruan Mei", "the-herta": "The Herta",
    "aeon-aha": "Aeon ★ Aha", "ellen-hsr": "Ellen", "astra-yao-hsr": "Astra Yao",
    "jing-yuan": "Jing Yuan", "feixiao": "Feixiao",
  },
  zzz: {
    ellen: "Ellen Joe", "zhu-yuan": "Zhu Yuan", nekomata: "Nekomata", lycaon: "Lycaon",
    koleda: "Koleda", grace: "Grace", "soldier-11": "Soldier 11", "jane-doe": "Jane Doe",
    burnice: "Burnice", yanagi: "Yanagi", miyabi: "Miyabi", astra: "Astra Yao",
    evelyn: "Evelyn", trigger: "Trigger", vivian: "Vivian", yixuan: "Yixuan",
    sunbringer: "Sunbringer", "robin-zzz": "Robin", "kafka-zzz": "Kafka",
  },
};

const ICON_PATTERNS = {
  genshin: (n) => [`File:${n} Icon.png`],
  hsr: (n) => [`File:Character ${n} Icon.png`],
  zzz: (n) => [`File:Agent ${n} Icon.png`, `File:${n} Icon.png`],
};
const BANNER_PATTERNS = {
  genshin: (n) => [`File:Character ${n} Card.png`, `File:${n} Card.png`, `File:Character ${n} Full Wish.png`],
  hsr: (n) => [`File:Character ${n} Splash Art.png`, `File:${n} Splash Art.png`],
  zzz: (n) => [`File:Agent ${n} Portrait.png`, `File:Agent ${n} Full Art.png`, `File:${n} Portrait.png`],
};

async function imageInfo(wiki, title, thumbWidth) {
  const q = new URLSearchParams({
    action: "query", titles: title, prop: "imageinfo",
    iiprop: "url|size", format: "json",
  });
  if (thumbWidth) { q.set("iiurlwidth", String(thumbWidth)); }
  const r = await fetch(`${WIKI[wiki]}/api.php?${q}`, { headers: { "user-agent": UA } });
  if (!r.ok) return null;
  const j = await r.json();
  const page = Object.values(j.query?.pages || {})[0];
  const info = page?.imageinfo?.[0];
  if (!info) return null;
  return { url: (thumbWidth && info.thumburl) || info.url, width: info.width, height: info.height };
}

async function firstMatch(wiki, name, patterns, thumbWidth) {
  for (const title of patterns(name)) {
    const info = await imageInfo(wiki, title, thumbWidth);
    if (info) return { title, ...info };
  }
  return null;
}

// static.wikia.nocookie.net requires a referer, otherwise it answers 403.
async function download(url, destBase, wiki) {
  const r = await fetch(url, {
    headers: {
      "user-agent": UA,
      referer: `${WIKI[wiki]}/`,
      accept: "image/avif,image/webp,image/png,image/*,*/*;q=0.8",
    },
  });
  if (!r.ok) throw new Error(`download ${r.status} ${url.slice(0, 80)}`);
  const ct = r.headers.get("content-type") || "";
  const ext = ct.includes("webp") ? "webp" : ct.includes("png") ? "png" : "jpg";
  const dest = `${destBase}.${ext}`;
  const buf = new Uint8Array(await r.arrayBuffer());
  await Bun.write(dest, buf);
  return { dest, size: buf.length };
}

const manifest = {};
const missing = [];

for (const g of GAMES) {
  await mkdir(`assets/img/chars/${g.id}`, { recursive: true });
  manifest[g.id] = {};
  for (const c of g.characters) {
    const name = ALIAS[g.id]?.[c.id] || c.name;
    let icon = await firstMatch(g.id, name, ICON_PATTERNS[g.id], 0);
    if (!icon && c.name !== name) icon = await firstMatch(g.id, c.name, ICON_PATTERNS[g.id], 0);
    let banner = await firstMatch(g.id, name, BANNER_PATTERNS[g.id], 480);
    if (!banner && c.name !== name) banner = await firstMatch(g.id, c.name, BANNER_PATTERNS[g.id], 480);

    const entry = {};
    if (icon) {
      const got = await download(icon.url, `assets/img/chars/${g.id}/${c.id}`, g.id);
      entry.icon = got.dest;
      entry.iconSize = got.size;
    }
    if (banner) {
      const got = await download(banner.url, `assets/img/chars/${g.id}/${c.id}-banner`, g.id);
      entry.banner = got.dest;
      entry.bannerSize = got.size;
    }
    manifest[g.id][c.id] = entry;
    const tag = `${icon ? "icon" : "NO-ICON"}${banner ? "+banner" : ""}`;
    console.log(`${g.id}/${c.id} (${name}) → ${tag}`);
    if (!icon) missing.push(`${g.id}/${c.id} (${name})`);
  }
}

await Bun.write("data/images.js", `/* generated by tools/fetch-art.js — official art © HoYoverse, fetched from the community wikis */\nwindow.GAME_IMAGES = ${JSON.stringify(manifest, null, 2)};\n`);
console.log(`\nmissing icons: ${missing.length}`);
missing.forEach((m) => console.log("  " + m));
