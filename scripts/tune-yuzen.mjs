// Run after refreshing public/yuzen (see CLAUDE.md). Changes the built copy, never cute-uzen itself:
// - Kitten.tsx can set how fast the sky changes through `window.skyPace` (the scene's own pace takes over 10 seconds)
// - the cat is already sitting in its place when the scene appears, as in the still shown until then
// - shaders compile in the background, so the page does not freeze while the scene loads
// Phones and tablets do not load it: they play a recording (see record-yuzen.mjs).
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const dir = new URL("../public/yuzen/assets/", import.meta.url);
const file = new URL(readdirSync(dir).find((f) => /^index-.*\.js$/.test(f)), dir);
let code = readFileSync(file, "utf8");
const before = code;

// `mark` is text only the changed code has, so running this twice is safe.
const swap = (mark, find, put, times = 1) => {
  if (code.includes(mark)) return;
  const found = code.match(find)?.length ?? 0;
  if (found !== times) throw new Error(`Expected ${times} of ${find}, found ${found}. cute-uzen has changed: update this script.`);
  code = code.replace(find, put);
};

// dusk = damp(dusk, duskAt(hour), 0.6, dt) and the same for night
swap("window.skyPace", /(?<=\(\w+=\w+\(\w+,[^=]{1,60}),\.6,(\w+)\)\)<\.002/g, ",window.skyPace??.6,$1))<.002", 2);
// if ((checked += dt) > 1 || !time): look at the hour more often, so the sky answers the switch at once
swap(">.1||", /(\(\w+\+=\w+\))>1\|\|/g, "$1>.1||");

// CatBrain: start where it would otherwise walk to, facing you.
swap("pos=new c(.15,0,.9)", /pos=new c\(-3\.4,0,-1\.6\);heading=\.9;/g, "pos=new c(.15,0,.9);heading=0;");

// frame(): once the cat has sat down, time stands still until the scene can be seen, so it always opens on the same pose.
swap(">1.2&&!n.ready", /G\(Math\.min\(t\/1e3,\.05\)\)/g, "G(d>1.2&&!n.ready?0:Math.min(t/1e3,.05))");

// Program: do not wait for each shader. `compiled` waits for all of them instead, before the first is used.
swap("programs.push", /!(\w+)\.getShaderParameter\(\w+,\w+\.COMPILE_STATUS\)&&/g, "!1&&");
swap("programs.push", /!(\w+)\.getProgramParameter\((\w+),\w+\.LINK_STATUS\)&&!\w+\.isContextLost\(\)\)throw Error\(`\$\{(\w+)\}/g, "programs.push([$1,$2,$3])&&!1)throw Error(`${$3}");
swap("await compiled()", /async\(\)=>\{(?=let \w+=\w+\(\w+,1536,1056)/g, "async()=>{await compiled();");

// createMeadow: let the page breathe between growing the grass, the tree, the coat and so on, instead of all in one go.
swap("await rest(),O", /new O\(n,/g, "new(await rest(),O)(n,", 11);
swap("await rest(),rr", /new rr\(n\)/g, "new(await rest(),rr)(n)");
swap("await rest(),ae", /=ae\(21,/g, "=await(await rest(),ae)(21,");
swap("async function ae(", /function ae\(/g, "async function ae(");
swap("%5e3||await", /(for\(let (\w)=0;\w<\w;\w\+\+\)\{)(?=let \w=\w\[Math\.floor\(\w\.next\(\)\*\w\.length\)\],)/g, "$1$2%5e3||await rest();");
swap("%6e4||await", /(?<=for\(let \w of \w\))F\((\w),(?=\w\.p,)/g, "$1.length%6e4||await rest(),F($1,");
swap("=await async", /=function\((\w+)\)\{(?=let \w+=document\.createElement\(`canvas`\))/g, "=await async function($1){");
swap("async function ni(", /function ni\(/g, "async function ni(");
swap("await ni(", /try\{ni\(/g, "try{await ni(");

if (!code.includes("var programs=")) {
  code =
    "var programs=[]," +
    "rest=()=>new Promise(e=>setTimeout(e,0)),compiled=async()=>{for(let[e,t,n]of programs){let r=e.getExtension(`KHR_parallel_shader_compile`);do await new Promise(e=>setTimeout(e,16));while(r&&!e.isContextLost()&&!e.getProgramParameter(t,r.COMPLETION_STATUS_KHR));if(!e.getProgramParameter(t,e.LINK_STATUS)&&!e.isContextLost())throw Error(`${n}: ${e.getProgramInfoLog(t)}`)}};" +
    code;
}

if (code === before) console.log("Already tuned.");
else {
  writeFileSync(file, code);
  console.log("Tuned", file.pathname);
}
