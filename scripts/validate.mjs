import { readdirSync, readFileSync, existsSync } from "node:fs";
let fail = 0;
for (const dir of readdirSync(".", { withFileTypes: true })) {
  if (!dir.isDirectory() || dir.name.startsWith(".")) continue;
  const p = `${dir.name}/plugin.json`;
  if (!existsSync(p)) continue;
  const m = JSON.parse(readFileSync(p, "utf8"));
  if (m.id !== dir.name) { console.error(`${p}: id != dir`); fail++; }
}
if (fail) process.exit(1);
console.log("examples ok");
