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
    .extend({ top: 35, bottom: 35, left: 320, right: 320, background: "#000000" })
    .flatten({ background: "#000000" })
    .jpeg({ quality: 88 })
    .toFile(out("og.jpg"));
}
for (const n of ["presentation", "macro"]) {
  const img = sharp(src(n)).flatten({ background: "#000000" }).resize(1400);
  await img.clone().webp({ quality: 84 }).toFile(out(`heart-${n}.webp`));
  await img.clone().avif({ quality: 56 }).toFile(out(`heart-${n}.avif`));
}
