import sharp from "sharp";
const d = new URL("../", import.meta.url).pathname;
const jobs = [
  ["creative/reference/front-01.png", "public/images/heart-hero", 1024],
  ["creative/reference/back-01.png", "public/images/heart-back", 1024],
  ["creative/reference/presentation-01.png", "public/images/heart-presentation", 1168],
  ["creative/reference/macro-01.png", "public/images/heart-macro", 1168],
];
for (const [src, out, w] of jobs) {
  await sharp(d + src).resize(w).webp({ quality: 82 }).toFile(d + out + ".webp");
  await sharp(d + src).resize(w).avif({ quality: 55 }).toFile(d + out + ".avif");
}
await sharp(d + "creative/reference/front-01.png").resize(1200, 630, { fit: "contain", background: "#ffffff" }).jpeg({ quality: 85 }).toFile(d + "public/images/og.jpg");

// Transparent cutout for the dark theme. The mask comes from
// `swift scripts/cutout.swift front-01.png front-01-cutout.png` (macOS Vision).
// Vision punches holes into the white line, so every transparent area that
// does not touch the picture edge is filled back in from the original.
{
  const orig = await sharp(d + "creative/reference/front-01.png").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const mask = await sharp(d + "creative/reference/front-01-cutout.png").ensureAlpha().raw().toBuffer();
  const { width: w, height: h } = orig.info;
  const outside = new Uint8Array(w * h);
  const stack = [];
  const push = (i) => {
    if (!outside[i] && mask[i * 4 + 3] < 128) {
      outside[i] = 1;
      stack.push(i);
    }
  };
  for (let x = 0; x < w; x++) {
    push(x);
    push((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    push(y * w);
    push(y * w + w - 1);
  }
  while (stack.length) {
    const i = stack.pop();
    const x = i % w;
    if (x > 0) push(i - 1);
    if (x < w - 1) push(i + 1);
    if (i >= w) push(i - w);
    if (i < w * (h - 1)) push(i + w);
  }
  const alpha = Buffer.alloc(w * h);
  for (let i = 0; i < w * h; i++) alpha[i] = outside[i] ? 0 : Math.max(mask[i * 4 + 3], mask[i * 4 + 3] < 128 ? 255 : 0);
  // Pull the edge in slightly and soften it so no white studio fringe is left.
  const soft = await sharp(alpha, { raw: { width: w, height: h, channels: 1 } }).blur(3.2).linear(5, -255 * 3.7).toColourspace("b-w").extractChannel(0).raw().toBuffer();
  const rgba = Buffer.from(orig.data);
  if (soft.length !== w * h) throw new Error("alpha channel has the wrong size");
  for (let i = 0; i < w * h; i++) rgba[i * 4 + 3] = soft[i];
  const cut = sharp(rgba, { raw: { width: w, height: h, channels: 4 } });
  await cut.clone().webp({ quality: 84, alphaQuality: 90 }).toFile(d + "public/images/heart-hero-cutout.webp");
  await cut.clone().avif({ quality: 55 }).toFile(d + "public/images/heart-hero-cutout.avif");
}
