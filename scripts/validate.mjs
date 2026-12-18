import { readdirSync, readFileSync, existsSync } from "node:fs";
const TOKENS = ["background","foreground","card","cardForeground","popover","popoverForeground","primary","primaryForeground","secondary","secondaryForeground","muted","mutedForeground","panel","accent","accentForeground","destructive","destructiveForeground","border","input","inputBarBg","ring","chart1","chart2","chart3","chart4","chart5"];
let fail = 0, count = 0;
for (const dir of readdirSync(".", { withFileTypes: true })) {
  if (!dir.isDirectory() || dir.name.startsWith(".") || dir.name === "scripts") continue;
  const p = `${dir.name}/plugin.json`;
  if (!existsSync(p)) { console.error(`${dir.name}: missing plugin.json`); fail++; continue; }
  if (!existsSync(`${dir.name}/README.md`)) { console.error(`${dir.name}: missing README.md`); fail++; }
  const m = JSON.parse(readFileSync(p, "utf8")); count++;
  if (m.id !== dir.name) { console.error(`${p}: id != dir`); fail++; }
  for (const f of ["name", "description", "author", "pluginApiVersion"]) if (!m[f]) { console.error(`${p}: missing ${f}`); fail++; }
  if (!/^\d+\.\d+\.\d+$/.test(m.version ?? "")) { console.error(`${p}: version not semver`); fail++; }
  if (Boolean(m.entry) !== Boolean(m.moduleFederation)) { console.error(`${p}: entry and moduleFederation must appear together or not at all`); fail++; }
  for (const t of m.themes ?? []) {
    const theme = JSON.parse(readFileSync(`${dir.name}/${t.path}`, "utf8"));
    for (const side of ["light", "dark"]) if (theme[side])
      for (const k of TOKENS) if (!(k in theme[side])) { console.error(`${dir.name}/${t.id} ${side}: missing token ${k}`); fail++; }
  }
  for (const b of m.backgrounds ?? []) for (const side of ["light", "dark"])
    if (b.image?.[side] && !existsSync(`${dir.name}/${b.image[side]}`)) { console.error(`${dir.name}: missing background ${b.image[side]}`); fail++; }
  for (const s of m.agent?.skillPaths ?? []) {
    const skill = `${dir.name}/${s}/SKILL.md`;
    if (!existsSync(skill)) { console.error(`${dir.name}: missing ${skill}`); fail++; continue; }
    const name = readFileSync(skill, "utf8").match(/^---\nname: (.+)\n/)?.[1]?.trim();
    if (name !== s.split("/").pop()) { console.error(`${skill}: name != dir`); fail++; }
  }
}
if (fail) process.exit(1);
console.log(`examples ok (${count})`);
