// Run after refreshing public/yuzen (see CLAUDE.md). Changes the built copy, never cute-uzen itself:
// - Kitten.tsx can set how fast the sky changes through `window.skyPace` (the scene's own pace takes over 10 seconds)
// - shaders compile in the background, so the page does not freeze while the scene loads
// - with `lite` in its address (phones and tablets) it grows less, and blurs its own edges, which is far cheaper than CSS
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

// Grass is spread over the width of the picture, so a narrow one needs less for the same thickness.
swap("grassy(52e3)", /\((52e3|46e3)(?=,)/g, "(grassy($1)", 2);
swap("lite?6e4", /(?<=\w\)?\(21,)15e4/g, "lite?6e4:15e4"); // leaves on a tree, larger to fill it as well
swap("lite?1.5:1", /(?<=uBig:)Math\.min\(2,(\w+)\*\*-\.45\)/g, "Math.min(2,$1**-.45)*(lite?1.5:1)");
swap("lite?2600", /(?<=\w\()5200(?=\)\))/g, "lite?2600:5200"); // clover
// add(part, k, len, wide, kind): keep 2 hairs in 5, but every whisker, lash and claw (kind above 0)
swap("combed++", /(?<=\w=\(\w,\w,\w,\w,(\w)=0\)=>)(?=\w+\.push\(\[)/g, "lite&&!$1&&combed++%5>1||");
swap("${lite?edges", / c \+= texture\(uGlow/g, '${lite?edges:""} c += texture(uGlow');

if (!code.includes("var lite=")) {
  // The same shape as `blur-edges` in globals.css.
  const edges =
    " float side = clamp((abs(vUv.x - .5) - .26) / .21, 0., 1.), ends = max(clamp((vUv.y - .7) / .3, 0., 1.), clamp((.22 - vUv.y) / .22, 0., 1.)), edge = side + ends - side * ends;" +
    " if (edge > .004) { vec3 sum = vec3(0.); float all = 0.; for (int i = 0; i < 24; i++) { float r = sqrt((float(i) + .5) / 24.), a = float(i) * 2.39996, k = exp(-2. * r * r); sum += texture(uSoft, vUv + vec2(cos(a) * 900. / uWide, sin(a)) * r * .06).rgb * k; all += k; } c = mix(c, sum / all, edge); }";
  code =
    `var lite=/[?&]lite\\b/.test(location.search),combed=0,programs=[],grassy=e=>lite?Math.round(e*Math.min(1,innerWidth/860)):e,edges=${JSON.stringify(edges)},` +
    "rest=()=>new Promise(e=>setTimeout(e,0)),compiled=async()=>{for(let[e,t,n]of programs){let r=e.getExtension(`KHR_parallel_shader_compile`);do await new Promise(e=>setTimeout(e,16));while(r&&!e.isContextLost()&&!e.getProgramParameter(t,r.COMPLETION_STATUS_KHR));if(!e.getProgramParameter(t,e.LINK_STATUS)&&!e.isContextLost())throw Error(`${n}: ${e.getProgramInfoLog(t)}`)}};" +
    code;
}

if (code === before) console.log("Already tuned.");
else {
  writeFileSync(file, code);
  console.log("Tuned", file.pathname);
}
