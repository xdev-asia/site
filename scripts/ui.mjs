// Puts the built xDev UI site into dist/ui/, so it is served at xdev.asia/ui/. Run after `npm run build`:
//   node scripts/ui.mjs <its dist-demo, built with DEMO_BASE=/ui/> [commit]
// The commit goes in ui/version.txt: pages.yml compares it with the main of xdev-asia/xdev-ui to know when to build
// again, and ui.xdev.asia forwards here only once the file is there.
import { cpSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const [from, commit = "local"] = process.argv.slice(2);
const to = join(dirname(fileURLToPath(import.meta.url)), "..", "dist", "ui");
if (!from || !existsSync(join(from, "index.html"))) {
  console.error("usage: node scripts/ui.mjs <dist-demo of xdev-ui> [commit]");
  process.exit(1);
}
rmSync(to, { recursive: true, force: true });
cpSync(from, to, { recursive: true });
writeFileSync(join(to, "version.txt"), `${commit}\n`);
console.log(`ui: ${from} (${commit}) in dist/ui`);
