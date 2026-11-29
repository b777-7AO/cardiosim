# CardioSim

Single-product website for the CardioSim heart suturing practice model: interactive 3D viewer, practice areas, product details, cart and checkout-ready architecture.

The real product is the source of truth. The 3D model and every picture on the site are built from the CAD file of the red core (`creative/models/stl/JulianTestHerz.stl`, kept local, not committed). The white vessel and the white line are not in that file: they are added in `scripts/blender/parts.py`, sized to the measured opening and groove and shaped after the product photographs in `creative/product-photos/` (also local).

## Rebuilding the model and pictures

Needs Blender 5.2 and the STL in place.

```bash
B=/Applications/Blender.app/Contents/MacOS/Blender
$B -b -P scripts/blender/build_model.py -- --tris 180000 --size 4096   # assembly + baked normal, colour, occlusion
python3 scripts/compose-textures.py                                   # base.png and orm.png
$B -b creative/models/build/heart-lo.blend -P scripts/blender/export_glb.py
node scripts/pack-model.mjs                                           # public/models/cardiosim-heart.glb (bump ?v= in site.ts)
$B -b creative/models/build/heart-hi.blend -P scripts/blender/render_stills.py
node scripts/build-images.mjs                                         # public/images
```

The figures in the "Measured from the CAD model" section (`cadFacts` in `site.ts`) were computed from the same STL, read as millimetres.

Next.js (App Router, static export), TypeScript, Tailwind CSS, Three.js with React Three Fiber and Drei.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in ./out
npm run deploy       # build for GitHub Pages and publish ./out to the gh-pages branch
```

## What still needs real data

Everything unconfirmed lives in **`src/config/site.ts`** and renders as "To be confirmed" until filled in. Nothing on the site is invented.

| What | Where in `site.ts` |
|---|---|
| Price, currency, availability, shipping note | `product` |
| Support email, legal name, address | `contact` |
| Live payment | `checkout.stripePaymentLink` |
| Material grade, included items, care, weight | `specs` |
| Practice areas (all marked illustrative until `validated: true`) | `sutureMarkers` |
| Views in the 3D explorer | `detailViews` |
| Dot positions on the practice-areas picture | `dots` in `src/components/PracticeAreas.tsx` |

Legal text (shipping, privacy controller, terms) is in `src/app/[slug]/page.tsx`.

## Going live with payment

The site is static, so checkout uses a **Stripe Payment Link**:

1. In Stripe, create a product and a Payment Link. Enable "let customers adjust quantity" and shipping address collection.
2. Set `checkout.stripePaymentLink` to the link URL and `product.unitPrice` to the same price (in cents).
3. Deploy.

Until both values are set the checkout is in demo mode: the cart works, and the checkout step says that no order is placed and no payment is taken. There is no fake success screen.

## Replacing the 3D model

The viewer loads `public/models/cardiosim-heart.glb`. To swap it:

1. Export the new model as GLB.
2. Compress it:
   ```bash
   npx @gltf-transform/cli optimize new.glb public/models/cardiosim-heart.glb \
     --compress meshopt --texture-compress webp --texture-size 2048 --simplify false
   ```
3. If the heart does not face the viewer, change `MODEL_YAW_DEG` in `src/config/site.ts`.

Nothing else changes. The viewer centres and scales any model, applies the silicone material to its textures, and places the suture markers by raycasting onto the new surface (see the comment on `sutureMarkers`).

4. If the GLB is a colour-accurate scan, set `MODEL_RECOLOR` to `null` so its own colours are shown.

**About the current model:** `creative/models/cardiosim-hunyuan3d.glb` was generated with Higgsfield (Hunyuan3D v3) from studio versions of the front and back product photographs. It follows the real shape (white cylinder, white line, top stubs, banded back, open top) but it is a reconstruction, not a scan: the underside and small details are approximated, and the open hole at the back of the top is not fully cut through. `MODEL_RECOLOR` snaps its texture to the product's two real colours. Replace it with a photogrammetry scan or the print/mould CAD file when available.

## Replacing images

Source images are in `creative/reference/`. Put the new file there under the same name and run `node scripts/build-images.mjs`. It writes the WebP/AVIF files the site uses to `public/images`.

The current pictures are Higgsfield studio versions of the real product photographs (same object, white studio setting), captioned on the site as studio visualisation. The first concept round, made before the real photographs existed, is archived in `creative/reference/v1-concept/` and `creative/models/v1-concept/` and is not used. Prompts for the full campaign, including video, are in `creative/higgsfield-prompts.md`.

## Brand

- Logo: `public/brand/cardiosim-logo.svg` (horizontal), `public/brand/cardiosim-icon.svg` (icon), `src/app/icon.svg` (favicon). The wordmark SVG uses live text in Geist: convert it to outlines before sending it to print.
- Colours and type scale: `src/app/globals.css`.

## Structure

```
src/config/site.ts            product data, specs, FAQ, markers, views
src/components/heart/         3D viewer (HeartCanvas) and lazy loader
src/components/Explorer.tsx   3D explorer section with controls and markers
src/components/PracticeAreas.tsx  annotated picture and list of practice areas
src/components/Purchase.tsx   order section
src/components/Cart.tsx       cart drawer and checkout step
src/lib/cart.tsx              cart state (saved in the browser)
creative/                     reference renders, source model, Higgsfield prompts
```
