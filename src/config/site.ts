/**
 * Single source of truth for everything the CardioSim product team has to
 * confirm. A value of `null` renders as "To be confirmed" on the site.
 * Nothing in here is invented: fill in a field only once it is verified.
 */

export const TBC = "To be confirmed";

export const product = {
  name: "CardioSim Heart Suturing Practice Model",
  shortName: "CardioSim",
  /** Unit price in the smallest currency unit (e.g. cents). null = not yet set. */
  unitPrice: null as number | null,
  currency: "EUR",
  /** "in_stock" | "preorder" | "unavailable" | null (not yet confirmed) */
  availability: null as "in_stock" | "preorder" | "unavailable" | null,
  maxQuantity: 10,
  /** Shown under the buy box. null = not yet confirmed. */
  shippingNote: null as string | null,
};

export const contact = {
  /** Product support address. null hides the mail link and shows TBC. */
  supportEmail: null as string | null,
  companyLegalName: null as string | null,
  companyAddress: null as string | null,
};

/**
 * Checkout.
 *
 * The site is a static export, so live payment runs through a Stripe Payment
 * Link (created in the Stripe dashboard, quantity adjustable on Stripe's page).
 * While `stripePaymentLink` is null the checkout is in DEMO mode: the cart
 * works, but the checkout step states plainly that no order is placed and no
 * payment is taken.
 */
export const checkout = {
  stripePaymentLink: null as string | null,
};

export type Spec = { label: string; value: string | null };

export const specs: Spec[] = [
  { label: "Product name", value: product.name },
  { label: "Material", value: "Silicone (grade to be confirmed)" },
  { label: "Color", value: "Red body, white central vessel, white line on the front" },
  { label: "Intended use", value: "Practising heart suturing and stitching technique" },
  { label: "Training context", value: "Outside the operating room: at home or in training settings" },
  { label: "Included items", value: null },
  { label: "Care / cleaning", value: null },
  { label: "Dimensions", value: "Red core: 133 × 135 × 131 mm (width × depth × height, from the CAD model)" },
  { label: "Weight", value: null },
];

/**
 * Geometry of the red core, measured from its CAD file (binary STL, 1,806,940
 * triangles, taken as millimetres). Every figure here was computed from that
 * file: do not round differently or add figures that were not measured.
 * The white vessel and the white line are separate parts and are not included.
 */
export type CadFact = { value: string; unit: string; label: string; note: string };

export const cadFacts: CadFact[] = [
  {
    value: "133 × 135 × 131",
    unit: "mm",
    label: "Outer envelope",
    note: "Width, depth and height of the red core: 132.99 × 135.41 × 130.73 mm.",
  },
  {
    value: "3.0",
    unit: "mm",
    label: "Typical wall",
    note: "The core is a hollow shell. Median wall thickness 3.04 mm; four fifths of the wall lies between 2.5 and 4.1 mm.",
  },
  {
    value: "39.3",
    unit: "mm",
    label: "Top opening",
    note: "Diameter of the round opening that holds the white vessel, with a raised lip all the way round.",
  },
  {
    value: "78.5",
    unit: "mm",
    label: "Front groove",
    note: "Length of the groove that carries the white line. It is about 2.5 mm wide.",
  },
  {
    value: "≈ 30",
    unit: "mm",
    label: "Top vessel forms",
    note: "The two closed red cylinders beside the opening measure about 29 and 31 mm across their top faces.",
  },
  {
    value: "150",
    unit: "cm³",
    label: "Material volume",
    note: "Volume of the red shell itself: 149.7 cm³.",
  },
  {
    value: "1.8",
    unit: "million",
    label: "Surface triangles",
    note: "The surface texture is modelled, not printed on: 1,806,940 triangles with a typical edge of 0.37 mm.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "Who is CardioSim designed for?",
    a: "Doctors, medical students and healthcare professionals who want to practise heart suturing and stitching technique on a physical model.",
  },
  {
    q: "Can it be used at home?",
    a: "Yes. CardioSim is made for practice outside the operating room, at home or in a training setting.",
  },
  {
    q: "What kind of stitching practice is it intended for?",
    a: "Hands-on suturing and stitching practice on a silicone heart model. The areas shown on this site are illustrative: a list of specific techniques will be published once it is confirmed.",
  },
  {
    q: "Is it an anatomical replica?",
    a: "No. CardioSim is a simplified, heart-shaped training model. It is built for practising technique, not as a museum-grade anatomical reproduction.",
  },
  {
    q: "Is it reusable?",
    a: "How many practice sessions one model withstands has not been confirmed yet. The answer will be published with the final product details.",
  },
  {
    q: "What is included?",
    a: "The CardioSim heart suturing practice model. Any further items are still to be confirmed and will be listed under product details.",
  },
  {
    q: "How can I order or contact CardioSim?",
    a: contact.supportEmail
      ? `Order in the purchase section of this page. For questions, write to ${contact.supportEmail}.`
      : "Ordering opens in the purchase section of this page once the price is confirmed. The contact address will be published on the contact page.",
  },
];

/**
 * Practice-area markers.
 *
 * Each marker is placed by casting a ray at the loaded model, so the points
 * stay on the surface even after the GLB is replaced:
 *   - `from`: direction the ray comes from, as [azimuth, elevation] in degrees
 *     (azimuth 0 = front, 90 = the viewer's right; elevation 90 = top)
 *   - `aim`: point the ray is aimed at, in units of the model's bounding box
 *     half-size, relative to its centre ([0,0,0] = centre, [0,1,0] = top)
 *
 * `validated: false` labels the marker "Illustrative practice area". Set it
 * to true only when the area and its use have been confirmed.
 */
export type SutureMarker = {
  id: string;
  name: string;
  kind: string;
  description: string;
  from: [number, number];
  aim: [number, number, number];
  validated: boolean;
};

export const sutureMarkers: SutureMarker[] = [
  {
    id: "central-vessel",
    name: "Central white vessel",
    kind: "Potential suturing zone",
    description: "The open white cylinder at the top centre of the model, with a free rim all the way round.",
    from: [-4, 12],
    aim: [-0.03, 0.74, 0],
    validated: false,
  },
  {
    id: "front-line",
    name: "White line on the front",
    kind: "Potential suturing zone",
    description: "A narrow white line set into the red silicone, running down the front right side.",
    from: [8, 0],
    aim: [0.27, -0.25, 0],
    validated: false,
  },
  {
    id: "front-surface",
    name: "Front surface",
    kind: "Training surface",
    description: "The broad, textured front wall of the model below the diagonal ridge.",
    from: [-10, -5],
    aim: [-0.15, -0.3, 0],
    validated: false,
  },
  {
    id: "top-vessel",
    name: "Top vessel form",
    kind: "Illustrative practice area",
    description: "One of the rounded red cylinders that rise from the top of the model beside the white vessel.",
    from: [-20, 30],
    aim: [-0.55, 0.7, 0],
    validated: false,
  },
];

/**
 * Views for the 3D explorer.
 * yaw / pitch in degrees, zoom as a fraction of the default camera distance,
 * focus in bounding-box half-size units (same convention as marker `aim`).
 */
export type DetailView = {
  id: string;
  label: string;
  caption: string;
  yaw: number;
  pitch: number;
  zoom: number;
  focus: [number, number, number];
  showMarkers?: boolean;
  showBounds?: boolean;
};

export const detailViews: DetailView[] = [
  {
    id: "full",
    label: "Full model",
    caption: "The complete model. Drag to turn it in any direction.",
    yaw: 8,
    pitch: 8,
    zoom: 1,
    focus: [0, 0, 0],
  },
  {
    id: "front",
    label: "Front",
    caption: "The front, with the diagonal ridge and the white line on the right.",
    yaw: 0,
    pitch: 4,
    zoom: 0.9,
    focus: [0, 0, 0],
  },
  {
    id: "back",
    label: "Back",
    caption: "The back is different from the front: flatter, with raised bands.",
    yaw: 180,
    pitch: 6,
    zoom: 0.9,
    focus: [0, 0, 0],
  },
  {
    id: "top",
    label: "Top opening",
    caption: "Seen from above: the open white vessel between the two red vessel forms.",
    yaw: -10,
    pitch: 58,
    zoom: 0.8,
    focus: [0, 0.45, 0],
  },
  {
    id: "surface",
    label: "Surface",
    caption: "The moulded surface texture of the red silicone, close up.",
    yaw: 14,
    pitch: 4,
    zoom: 0.5,
    focus: [0.25, -0.2, 0.5],
  },
  {
    id: "areas",
    label: "Practice areas",
    caption: "Illustrative practice areas. Select a blue marker to read about it.",
    yaw: 0,
    pitch: 14,
    zoom: 0.95,
    focus: [0, 0.1, 0],
    showMarkers: true,
  },
];

/**
 * Procedural surface grain for the silicone. `density` is grain cells per
 * world unit (the model is about 2 units across), `depth` the bump strength.
 * Set to null when the GLB already carries the real surface in its normal map.
 */
export const MODEL_GRAIN: { density: number; depth: number } | null = null;

/** Path of the 3D model inside /public. Replace the file to swap the model. */
export const MODEL_PATH = "/models/cardiosim-heart.glb?v=7"; // bump ?v= when the file changes, so browsers drop the cached copy

/** Degrees to turn the raw model about its vertical axis so the front faces the viewer. */
export const MODEL_YAW_DEG = 18;

/**
 * Snaps the model texture to the product's two real colours. Set to null when
 * the GLB comes from a colour-accurate scan and should be shown as it is.
 */
export const MODEL_RECOLOR: { red: string; white: string } | null = null;

/** Strength of the model's baked normal map. 1 is the CAD surface as baked; a little more keeps the fine texture readable at page size. */
export const MODEL_NORMAL_SCALE = 0.85;

/** How much light the silicone gives back from inside (0 = opaque plastic). */
export const MODEL_TRANSLUCENCY = 0.2;

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (p: string) => `${basePath}${p}`;

export function formatPrice(minor: number) {
  return new Intl.NumberFormat("en-IE", { style: "currency", currency: product.currency }).format(minor / 100);
}
