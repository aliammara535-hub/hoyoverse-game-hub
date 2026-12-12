/* Rebuilds assets/img/ui/genshin-paimon-cursor.png: Paimon's head and crown as a 40x40 PNG,
   used as the mouse cursor on Genshin pages. Browsers accept PNG cursors but not WebP.
   Step 1 decodes the WebP icon to a temp PNG, step 2 crops it with tools/crop-cursor.ps1. */
import { unlink } from "node:fs/promises";

const tmp = `${process.env.TEMP || "/tmp"}/paimon-full.png`;
const src = "assets/img/ui/genshin-paimon-icon.webp";

const png = await new Bun.Image(src).png().bytes();
await Bun.write(tmp, png);
console.log("decoded", src, "->", tmp, png.length, "bytes");

const proc = Bun.spawn(
  ["powershell.exe", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "tools/crop-cursor.ps1"],
  { stdout: "inherit", stderr: "inherit" }
);
const code = await proc.exited;
await unlink(tmp).catch(() => {});
if (code !== 0) throw new Error("crop-cursor.ps1 failed with exit " + code);
console.log("done");
