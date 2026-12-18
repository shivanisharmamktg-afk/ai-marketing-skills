// Reel maker: scenes (photo + on-screen text) -> 1080x1920 MP4 with slow zoom, fades and a cover image.
// No audio on purpose: add trending audio inside Instagram, where it's licensed.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { loadBrand, esc, emphasise, baseCss, screenshotAll } from "../lib/render-html.mjs";

const W = 1080, H = 1920, FPS = 30, XF = 0.4; // crossfade seconds

function overlayHtml(scene, brand, i, total) {
  const c = brand.colors;
  const end = scene.type === "end";
  return `<!doctype html><html><head><meta charset="utf-8"><style>${baseCss(brand, W, H)}
html,body{background:transparent!important}
.mark{position:absolute;top:150px;left:80px;font-family:'${brand.fonts.head}',serif;font-size:44px;font-weight:700;color:${c.paper};letter-spacing:-0.03em;text-shadow:0 2px 18px rgba(0,0,0,.35)}
.mark i{font-style:normal;color:#F2A58F}
.shade{position:absolute;left:0;right:0;bottom:0;height:${end ? 1920 : 1100}px;background:linear-gradient(180deg,rgba(20,13,9,0) 0%,rgba(20,13,9,.72) 55%,rgba(20,13,9,.85) 100%)}
.cap{position:absolute;left:80px;right:80px;${end ? "top:0;bottom:0;display:flex;flex-direction:column;justify-content:center" : "bottom:420px"};color:#fff}
.cap .h{font-size:${scene.size || (end ? 112 : 92)}px;text-shadow:0 2px 24px rgba(0,0,0,.35)}
.cap em{color:#F2A58F}
.sub{font-size:40px;margin-top:28px;opacity:.9;line-height:1.35}
.dots{position:absolute;bottom:340px;left:80px;display:flex;gap:10px}
.dots b{width:34px;height:6px;border-radius:3px;background:rgba(255,255,255,.35)}
.dots b.on{background:${c.accent}}
</style></head><body>
<div class="shade"></div>${end ? "" : `<div style="position:absolute;left:0;right:0;top:0;height:420px;background:linear-gradient(180deg,rgba(20,13,9,.55),rgba(20,13,9,0))"></div>`}
<div class="mark">${esc(brand.wordmark).replace(/(lane)$/, "<i>$1</i>")}</div>
<div class="cap"><div class="h">${emphasise(scene.text, scene.em)}</div>${scene.sub ? `<div class="sub">${esc(scene.sub)}</div>` : ""}</div>
${end ? "" : `<div class="dots">${Array.from({ length: total }, (_, k) => `<b class="${k === i ? "on" : ""}"></b>`).join("")}</div>`}
</body></html>`;
}

const ff = (args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });

/** spec: { brand, name, scenes: [{ photo, pos?, text, em?, sub?, seconds, type? }] } */
export async function renderReel(spec, outDir, root = process.cwd()) {
  const brand = loadBrand(path.resolve(root, spec.brand || "brand/brewlane.json"));
  const work = path.join(outDir, ".frames");
  fs.mkdirSync(work, { recursive: true });
  const scenes = spec.scenes;
  const story = scenes.filter((s) => s.type !== "end").length;

  // 1. Text overlays as transparent PNGs.
  await screenshotAll(
    scenes.map((s, i) => ({ html: overlayHtml(s, brand, i, story), out: path.join(work, `ov-${i}.png`) })),
    { width: W, height: H, transparent: true }
  );

  // 2. One clip per scene: photo with a slow push-in, text fading up.
  const clips = scenes.map((s, i) => {
    const secs = s.seconds || 3;
    const frames = Math.round(secs * FPS);
    const out = path.join(work, `clip-${i}.mp4`);
    const bg = s.photo
      ? ["-i", path.resolve(root, s.photo)]
      : ["-f", "lavfi", "-i", `color=c=${brand.colors.ink.replace("#", "0x")}:s=${W}x${H}`];
    const zoom = s.photo
      ? `[0:v]scale=${W * 2}:${H * 2}:force_original_aspect_ratio=increase,crop=${W * 2}:${H * 2},zoompan=z='1+0.07*on/${frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=${W}x${H}:fps=${FPS}[bg]`
      : `[0:v]fps=${FPS},trim=duration=${secs}[bg]`;
    ff([
      ...bg,
      "-loop", "1", "-t", String(secs), "-i", path.join(work, `ov-${i}.png`),
      "-filter_complex",
      `${zoom};[1:v]format=rgba,fade=in:st=0.15:d=0.45:alpha=1[ov];[bg][ov]overlay=0:0:shortest=1,format=yuv420p[v]`,
      "-map", "[v]", "-t", String(secs), "-r", String(FPS), "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", out,
    ]);
    return { out, secs };
  });

  // 3. Join with crossfades.
  const final = path.join(outDir, `${spec.name || "reel"}.mp4`);
  if (clips.length === 1) {
    fs.copyFileSync(clips[0].out, final);
  } else {
    const inputs = clips.flatMap((c) => ["-i", c.out]);
    let chain = "", last = "[0:v]", t = clips[0].secs;
    for (let k = 1; k < clips.length; k++) {
      const tag = k === clips.length - 1 ? "[v]" : `[x${k}]`;
      chain += `${last}[${k}:v]xfade=transition=fade:duration=${XF}:offset=${(t - XF).toFixed(2)}${tag};`;
      last = tag;
      t += clips[k].secs - XF;
    }
    ff([...inputs, "-filter_complex", chain.replace(/;$/, ""), "-map", "[v]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", final]);
  }

  // 4. Cover image from the first scene (text fully in).
  const cover = path.join(outDir, "cover.jpg");
  ff(["-ss", String(Math.min(1.2, clips[0].secs - 0.1)), "-i", final, "-frames:v", "1", "-q:v", "3", cover]);
  fs.rmSync(work, { recursive: true, force: true });
  console.log("wrote", final, "and", cover);
  return { video: final, cover };
}
