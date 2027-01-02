// Records the loops of Yuzen that phones and tablets play instead of the live scene (see KittenLoop.tsx).
// Needs Chrome and ffmpeg. Run again only if the meadow or the cat changes:
//   from cute-uzen:  $env:NODE_ENV="development"; npx vite build --mode development --base ./ --outDir <folder> --emptyOutDir
//   from here:       node scripts/record-yuzen.mjs <folder>
// The stills shown until the cat is ready come from the live copy itself, after scripts/tune-yuzen.mjs:
//   node scripts/record-yuzen.mjs public/yuzen still
// The development build lets the script direct the cat. cute-uzen itself is never changed.
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const from = resolve(process.argv[2] ?? "");
const out = fileURLToPath(new URL("../public/banner/", import.meta.url));
const chromePath = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

const FPS = 30;
const SECONDS = 14;
const FADE = 0.8; // the end dissolves into the start, so the loop has no seam
// Drawn larger than it is saved, for clean edges. Heights match the 230px banner.
const shapes = [
  { name: "phone", draw: [1152, 690], save: [768, 460], crf: 27 },
  { name: "wide", draw: [2150, 575], save: [1292, 346], crf: 27 },
];
// One sharp picture, without the blurred edges: the page adds those.
const still = { name: "still", draw: [2150, 575], save: [1720, 460] };
const skies = [
  { name: "day", hour: 13 },
  { name: "night", hour: 22 },
];

// Runs inside the scene before its own code: a clock that only moves when told to, the same "random" cat every time,
// and the same blurred edges as `blur-edges` in globals.css.
function direct({ fps, frames, hour, still }) {
  let seed = 7;
  Math.random = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = Math.imul(seed ^ (seed >>> 15), seed | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  let waiting = [];
  let now = 1000;
  window.requestAnimationFrame = (cb) => waiting.push(cb);
  const tick = () => {
    now += 1000 / fps;
    const run = waiting;
    waiting = [];
    run.forEach((cb) => cb(now));
  };

  const edges =
    " float side = clamp((abs(vUv.x - .5) - .26) / .21, 0., 1.), ends = max(clamp((vUv.y - .7) / .3, 0., 1.), clamp((.22 - vUv.y) / .22, 0., 1.)), edge = side + ends - side * ends;" +
    " if (edge > .004) { vec3 sum = vec3(0.); float all = 0.; for (int i = 0; i < 48; i++) { float r = sqrt((float(i) + .5) / 48.), a = float(i) * 2.39996, k = exp(-2. * r * r); sum += texture(uSoft, vUv + vec2(cos(a) * 900. / uWide, sin(a)) * r * .06).rgb * k; all += k; } c = mix(c, sum / all, edge); }";
  const shaderSource = WebGL2RenderingContext.prototype.shaderSource;
  WebGL2RenderingContext.prototype.shaderSource = function (shader, code) {
    shaderSource.call(this, shader, still ? code : code.replace(" c += texture(uGlow", `${edges} c += texture(uGlow`));
  };

  const say = (text) => fetch("/say", { method: "POST", body: text });
  addEventListener("error", (e) => say(`error: ${e.message}`));
  addEventListener("unhandledrejection", (e) => say(`error: ${e.reason?.stack ?? e.reason}`));
  const breathe = () => new Promise((r) => setTimeout(r, 0));
  addEventListener("load", async () => {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      say(`loaded, drawing with ${gl?.getParameter(gl.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER)}`);
      dispatchEvent(new Event("blur")); // keeps the scene from lowering its sharpness
      let ticks = 0;
      while (!document.querySelector(".scene.ready")) {
        if (document.querySelector(".fallback")) throw new Error("The scene did not start");
        tick();
        if (++ticks % 50 === 0) await say(`preparing, step ${ticks}`);
        await breathe();
      }
      say("ready");
      if (still) {
        // The cat has sat down and looks at you, just as the live one does when it appears.
        for (let i = 0; i < 5; i++) tick();
        const shot = await new Promise((r) => document.querySelector("canvas.view").toBlob(r, "image/png"));
        await fetch("/still", { method: "POST", body: shot });
        await fetch("/done", { method: "POST" });
        return;
      }
      const { yuzen } = window;
      const { brain } = yuzen;
      yuzen.hour(hour);
      // Let the sky settle and the cat walk to its place and sit.
      for (let i = 0; i < fps * 14; i++) {
        tick();
        if (i % 10 === 0) await breathe();
      }
      const act = (mood) => {
        brain.target.set(brain.pos.x, brain.pos.z);
        brain.set(mood, 99);
      };
      const tilt = (angle) => Object.assign(brain, { tilt: angle, nextTilt: 99 });
      act("stare");
      tilt(0);
      for (let i = 0; i < fps * 3; i++) tick();
      // Starts and ends looking at you from the same spot, with its head level.
      const script = { 1.5: () => act("lick"), 5.5: () => act("look"), 9: () => (act("stare"), tilt(0.25)), 10: () => yuzen.cat.do("wave"), 12: () => tilt(0) };
      const canvas = document.querySelector("canvas.view");
      for (let i = 0; i < frames; i++) {
        if (i % 60 === 0) say(`frame ${i} of ${frames}`);
        script[i / fps]?.();
        tick();
        const shot = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.97));
        await fetch("/frame", { method: "POST", body: shot });
      }
      await fetch("/done", { method: "POST" });
    } catch (e) {
      await fetch("/failed", { method: "POST", body: String(e.stack ?? e) });
    }
  });
}

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
const ffmpeg = (args) => spawn("ffmpeg", ["-y", "-loglevel", "error", ...args], { stdio: ["pipe", "inherit", "inherit"] });
const ended = (p) => new Promise((ok, no) => p.on("exit", (code) => (code ? no(new Error(`ffmpeg stopped with ${code}`)) : ok())));

async function record(shape, sky) {
  const [w, h] = shape.draw;
  const [sw, sh] = shape.save;
  const fade = Math.round(FADE * FPS);
  const body = SECONDS * FPS;
  const file = join(out, `yuzen-${shape.name}-${sky.name}`);
  const video = shape !== still && ffmpeg([
    ..."-f image2pipe -c:v mjpeg -framerate".split(" "), String(FPS), "-i", "-",
    "-filter_complex",
    `[0]scale=${sw}:${sh}:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p,split[a][b];` +
      `[a]trim=start_frame=${fade},setpts=PTS-STARTPTS,fps=${FPS}[main];[b]trim=end_frame=${fade},setpts=PTS-STARTPTS,fps=${FPS}[head];` +
      `[main][head]xfade=duration=${FADE}:offset=${(body - fade) / FPS}`,
    ..."-c:v libx264 -preset slow -profile:v high -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart -an -crf".split(" "),
    String(shape.crf), `${file}.mp4`,
  ]);
  const saved = video && ended(video);

  let timer;
  const alive = () => {
    clearTimeout(timer);
    timer = setTimeout(() => finish.no(new Error(`Nothing heard from the scene for 30 seconds\n${notes}`)), 30_000);
  };
  let finish;
  const finished = new Promise((ok, no) => (finish = { ok, no }));
  const server = createServer(async (req, res) => {
    const path = new URL(req.url, "http://x").pathname;
    if (req.method === "POST") {
      const parts = [];
      for await (const part of req) parts.push(part);
      const data = Buffer.concat(parts);
      alive();
      if (path === "/say") console.log(`${shape.name}-${sky.name}: ${data}`);
      if (path === "/frame" && !video.stdin.write(data)) await new Promise((r) => video.stdin.once("drain", r));
      if (path === "/still") {
        const picture = ffmpeg(["-f", "png_pipe", "-i", "-", "-vf", `scale=${sw}:${sh}:flags=lanczos`, "-c:v", "libwebp", "-quality", "88", `${file}.webp`]);
        picture.stdin.end(data);
        await ended(picture);
      }
      if (path === "/done") finish.ok();
      if (path === "/failed") finish.no(new Error(data.toString()));
      return res.end();
    }
    if (path === "/") {
      res.setHeader("content-type", "text/html");
      return res.end(`<body style="margin:0"><iframe src="/index.html?hour=${sky.hour}" style="border:0;width:${w}px;height:${h}px"></iframe>`);
    }
    try {
      let data = readFileSync(join(from, path.replace(/^\/yuzen\//, "/")));
      if (path === "/index.html") {
        const settings = JSON.stringify({ fps: FPS, frames: body + fade, hour: sky.hour, still: shape === still });
        data = data.toString().replace("<head>", () => `<head><script>(${direct})(${settings})</script>`);
      }
      res.setHeader("content-type", types[extname(path)] ?? "application/octet-stream");
      res.end(data);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));

  const profile = mkdtempSync(join(tmpdir(), "yuzen-"));
  const chrome = spawn(chromePath, [
    "--headless=new", `--user-data-dir=${profile}`, `--window-size=${w + 40},${h + 200}`, "--force-device-scale-factor=1", "--no-first-run",
    "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--use-angle=d3d11", `http://127.0.0.1:${server.address().port}/`,
  ], { stdio: ["ignore", "ignore", "pipe"] });
  let notes = "";
  chrome.stderr.on("data", (d) => (notes = (notes + d).slice(-2000)));
  chrome.on("exit", (code) => finish.no(new Error(`Chrome closed early with ${code}\n${notes}`)));
  alive();
  try {
    await finished;
    if (!video) return console.log("Saved", file);
    video.stdin.end();
    await saved;
    // The still shown until the video plays is its own first frame, so nothing jumps.
    await ended(ffmpeg(["-i", `${file}.mp4`, "-frames:v", "1", "-c:v", "libwebp", "-quality", "80", `${file}.webp`]));
    console.log("Saved", file);
  } finally {
    clearTimeout(timer);
    chrome.kill();
    server.close();
    server.closeAllConnections();
    await new Promise((r) => setTimeout(r, 1500));
    try {
      rmSync(profile, { recursive: true, force: true });
    } catch {
      // Chrome may still hold a file; it is only a temporary folder.
    }
  }
}

// Add a name such as `phone-day` to record only that one.
const only = process.argv[3];
for (const shape of only === "still" ? [still] : shapes) for (const sky of skies) if (!only || only === shape.name || only === `${shape.name}-${sky.name}`) await record(shape, sky);
