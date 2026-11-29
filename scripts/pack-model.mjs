// Packs the Blender export for the web: adds the occlusion/roughness texture,
// converts textures to WebP and compresses the geometry with meshopt.
//   node scripts/pack-model.mjs [normalSize=4096]
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dedup, meshopt, prune, reorder, textureCompress, weld } from "@gltf-transform/functions";
import { MeshoptDecoder, MeshoptEncoder } from "meshoptimizer";
import { readFileSync, statSync } from "node:fs";
import sharp from "sharp";

const d = new URL("../creative/models/build/", import.meta.url).pathname;
const out = new URL("../public/models/cardiosim-heart.glb", import.meta.url).pathname;
const normalSize = Number(process.argv[2] ?? 4096);
await MeshoptDecoder.ready;
await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.decoder": MeshoptDecoder, "meshopt.encoder": MeshoptEncoder });
const doc = await io.read(d + "heart-raw.glb");
const mat = doc.getRoot().listMaterials()[0];
const orm = doc.createTexture("orm").setImage(readFileSync(d + "orm.png")).setMimeType("image/png");
mat.setOcclusionTexture(orm).setMetallicRoughnessTexture(orm).setRoughnessFactor(1).setMetallicFactor(0).setOcclusionStrength(1);
mat.getBaseColorTexture()?.setName("base");
mat.getNormalTexture()?.setName("normal");
await doc.transform(
  dedup(),
  prune(),
  weld(),
  reorder({ encoder: MeshoptEncoder }),
  textureCompress({ encoder: sharp, targetFormat: "webp", slots: /normal/i, resize: [normalSize, normalSize], quality: 90 }),
  textureCompress({ encoder: sharp, targetFormat: "webp", slots: /^(?!normal)/i, quality: 86 }),
  meshopt({ encoder: MeshoptEncoder, level: "medium" }),
);
await io.write(out, doc);
const prim = doc.getRoot().listMeshes()[0].listPrimitives()[0];
console.log("triangles", prim.getIndices().getCount() / 3, "vertices", prim.getAttribute("POSITION").getCount(), "size MB", (statSync(out).size / 1e6).toFixed(2));
for (const t of doc.getRoot().listTextures()) console.log(" texture", t.getName(), t.getMimeType(), t.getSize(), (t.getImage().byteLength / 1e6).toFixed(2) + " MB");
