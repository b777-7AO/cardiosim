// Web pictures from the CAD renders in creative/reference/cad
// (made by scripts/blender/render_stills.py).
import sharp from "sharp";
const d = new URL("../", import.meta.url).pathname;
const src = (n) => `${d}creative/reference/cad/${n}.png`;
const out = (n) => `${d}public/images/${n}`;

// Free-standing front view: transparent, trimmed to the model with a small margin.
{
  const trimmed = await sharp(src("hero")).trim({ threshold: 2 }).toBuffer({ resolveWithObject: true });
  const side = Math.round(Math.max(trimmed.info.width, trimmed.info.height) * 1.12);
  const square = sharp(trimmed.data)
    .resize(side, side, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png();
  const front = sharp(await square.toBuffer()).resize(1200, 1200);
  await front.clone().webp({ quality: 86, alphaQuality: 92 }).toFile(out("heart-front.webp"));
  await front.clone().avif({ quality: 58 }).toFile(out("heart-front.avif"));
  // Offset of the trimmed square inside the render, for mapping the practice-area points.
  console.log(JSON.stringify({ trimLeft: -trimmed.info.trimOffsetLeft, trimTop: -trimmed.info.trimOffsetTop, w: trimmed.info.width, h: trimmed.info.height, side }));
  await sharp(await square.toBuffer())
    .resize(560, 560)
    .extend({ top: 35, bottom: 35, left: 320, right: 320, background: "#ffffff" })
    .flatten({ background: "#ffffff" })
    .jpeg({ quality: 88 })
    .toFile(out("og.jpg"));
}
// The floor shadow in a still runs out of the frame. Fade everything that is
// not the model itself (alpha below 1) to nothing towards the picture edges,
// so the shadow ends softly instead of being cut by the frame.
async function fadeShadow(file, margin = 0.2) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const ramp = (t) => {
    const x = Math.min(1, Math.max(0, t / margin));
    return x * x * (3 - 2 * x);
  };
  for (let y = 0; y < h; y++) {
    const fy = Math.min(ramp(y / h), ramp((h - 1 - y) / h));
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4 + 3;
      if (data[i] >= 250) continue;
      const f = fy * Math.min(ramp(x / w), ramp((w - 1 - x) / w));
      data[i] = Math.round(data[i] * f);
    }
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

for (const n of ["presentation", "macro"]) {
  const input = n === "presentation" ? await fadeShadow(src(n)) : src(n);
  const img = sharp(input).flatten({ background: "#ffffff" }).resize(1400);
  await img.clone().webp({ quality: 84 }).toFile(out(`heart-${n}.webp`));
  await img.clone().avif({ quality: 56 }).toFile(out(`heart-${n}.avif`));
}
