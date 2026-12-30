// Run after refreshing public/yuzen (see CLAUDE.md). Lets Kitten.tsx set how fast the sky changes
// through `window.skyPace`; the scene's own pace takes over 10 seconds from day to night.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const dir = new URL("../public/yuzen/assets/", import.meta.url);
const file = new URL(readdirSync(dir).find((f) => /^index-.*\.js$/.test(f)), dir);
let code = readFileSync(file, "utf8");

if (code.includes("window.skyPace")) {
  console.log("Already tuned.");
} else {
  const swap = (find, put, times) => {
    const found = code.match(find)?.length ?? 0;
    if (found !== times) throw new Error(`Expected ${times} of ${find}, found ${found}. main.ts in cute-uzen has changed: update this script.`);
    code = code.replace(find, put);
  };
  // dusk = damp(dusk, duskAt(hour), 0.6, dt) and the same for night
  swap(/(?<=\(\w+=\w+\(\w+,[^=]{1,60}),\.6,(\w+)\)\)<\.002/g, ",window.skyPace??.6,$1))<.002", 2);
  // if ((checked += dt) > 1 || !time): look at the hour more often, so the sky answers the switch at once
  swap(/(\(\w+\+=\w+\))>1\|\|/g, "$1>.1||", 1);
  writeFileSync(file, code);
  console.log("Tuned", file.pathname);
}
