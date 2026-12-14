/* Downloads the Zenless Zone Zero UI icons used as tab examples (Polychrome, tapes) from the
   ZZZ wiki. Fan use only — assets © HoYoverse. */
import { mkdir } from "node:fs/promises";

const WIKI = "https://zenless-zone-zero.fandom.com";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const WANT = {
  poly: ["Item Polychrome.png", "Polychrome.png"],
  emt: ["Item Encrypted Master Tape.png", "Encrypted Master Tape.png"],
  mt: ["Item Master Tape.png", "Master Tape.png"]
};

async function api(params) {
  const r = await fetch(`${WIKI}/api.php?${new URLSearchParams({ format: "json", ...params })}`, { headers: { "user-agent": UA } });
  if (!r.ok) return null;
  return r.json();
}

async function imageInfo(title) {
  const j = await api({ action: "query", titles: "File:" + title, prop: "imageinfo", iiprop: "url" });
  return Object.values(j?.query?.pages || {})[0]?.imageinfo?.[0] || null;
}

await mkdir("assets/img/ui", { recursive: true });
const got = {};
for (const [key, titles] of Object.entries(WANT)) {
  for (const title of titles) {
    const info = await imageInfo(title);
    if (!info) continue;
    const r = await fetch(info.url, { headers: { "user-agent": UA, referer: WIKI + "/" } });
    const ct = r.headers.get("content-type") || "";
    if (!r.ok || !ct.startsWith("image/")) continue;
    const ext = ct.includes("webp") ? "webp" : ct.includes("png") ? "png" : "jpg";
    const dest = `assets/img/ui/zzz-${key}.${ext}`;
    await Bun.write(dest, new Uint8Array(await r.arrayBuffer()));
    got[key] = dest;
    break;
  }
}
console.log("downloaded", got);
