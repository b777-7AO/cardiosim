/**
 * Single source of truth for everything the CardioSim product team has to
 * confirm. A value of `null` renders as "Wird ergänzt" on the site.
 * Nothing in here is invented: fill in a field only once it is verified.
 * Copy follows the client's revision deck of December 2026 (German).
 */

export const TBC = "Wird ergänzt";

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
  /** Article number for the manufacturer information. null = not yet supplied. */
  articleNumber: null as string | null,
};

export const contact = {
  /** Address the contact form writes to. null disables sending and shows the note. */
  supportEmail: null as string | null,
  companyLegalName: null as string | null,
  companyAddress: null as string | null,
  phone: null as string | null,
  legalForm: null as string | null,
  representatives: null as string | null,
  register: null as string | null,
  vatId: null as string | null,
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

/** Weight is left out until the client supplies it (their own note on the deck). */
export const specs: Spec[] = [
  { label: "Produktname", value: product.name },
  { label: "Farbe", value: "Rotes Herzmodell; weiße Aortenwurzel, Aortenklappenprothese und Koronararterienimitat" },
  { label: "Verwendungszweck", value: "Training von Bypass- und Herzklappenoperationen für Studierende oder medizinisch Interessierte" },
  { label: "Abmessungen", value: "Herzmodell ca. 13,3 × 13,5 × 13,1 cm (Breite × Tiefe × Höhe)" },
  { label: "Lieferumfang", value: "1× Herzmodell, 3× Aortenwurzel, 3× Aortenklappe, 3× Koronararterienimitat" },
  { label: "Wiederverwendbarkeit", value: "Die einzelnen Module können je nach Verschleiß durch den Nahtvorgang wiederverwendet werden." },
];

/**
 * Geometry of the red heart model, measured from its CAD file (binary STL,
 * 1,806,940 triangles, millimetres). Every figure was computed from that file
 * and is shown rounded with "ca." at the client's request:
 * envelope 132.99 x 135.41 x 130.73 mm, opening 39.3 mm, groove 78.5 mm,
 * median wall 3.04 mm, enclosed volume 1,007 cm3 (slice fill along the height,
 * 0.5 mm steps), silicone wall 149.7 cm3.
 */
export type CadFact = { value: string; unit: string; label: string; note: string; wide?: boolean };

export const cadFacts: CadFact[] = [
  {
    value: "ca. 13,3 × 13,5 × 13,1",
    unit: "cm",
    label: "Abmessungen",
    note: "Breite, Tiefe und Höhe des Herzmodells.",
    wide: true,
  },
  {
    value: "3,0",
    unit: "mm",
    label: "Wandstärke",
    note: "Das Herzmodell ist als Hohlkörper ausgeführt. Die mediane Wandstärke beträgt 3,04 mm. 80 % der gemessenen Wandstärken liegen im Bereich zwischen 2,5 und 4,1 mm.",
  },
  {
    value: "ca. 3,9",
    unit: "cm",
    label: "Aortenwurzel",
    note: "Durchmesser der Vorrichtung zur Positionierung der Aortenwurzel.",
  },
  {
    value: "ca. 7,8",
    unit: "cm",
    label: "LAD/RIVA",
    note: "Länge der Vorrichtung zur Positionierung der LAD/RIVA. Die Breite beträgt ca. 2-3 mm.",
  },
  {
    value: "ca. 1,0",
    unit: "Liter",
    label: "Volumen",
    note: "Vom Herzmodell umschlossenes Volumen, aus dem CAD-Modell berechnet. Das Silikon der Wand selbst macht davon rund 150 cm³ aus.",
  },
  {
    value: "ca. 1.800.000",
    unit: "Dreiecke",
    label: "Oberflächenstruktur",
    note: "Die Oberflächenstruktur wurde im 3D-Konstruktionsprogramm modelliert und mit einer detaillierten Textur versehen. Die resultierende Geometrie umfasst 1.806.940 Dreiecke mit einer typischen Kantenlänge von 0,37 mm.",
    wide: true,
  },
];

export const faqs: { q: string; a: string; list?: string[]; after?: string }[] = [
  {
    q: "Für wen ist CardioSim geeignet?",
    a: "CardioSim richtet sich an Medizinstudierende sowie medizinisch Interessierte, die chirurgische Naht- und Anastomosentechniken für Bypass- und Herzklappenoperationen praxisnah trainieren und ihre operativen Fähigkeiten gezielt verbessern möchten.",
  },
  {
    q: "Kann CardioSim auch zu Hause verwendet werden?",
    a: "Ja. CardioSim ermöglicht das praktische Training unabhängig vom Operationssaal, sowohl zu Hause als auch in medizinischen Ausbildungs- und Trainingsumgebungen.",
  },
  {
    q: "Ist CardioSim eine anatomische Nachbildung des Herzens?",
    a: "Nein. CardioSim ist ein vereinfachtes Trainingsmodell. Der Fokus liegt auf dem praktischen Üben chirurgischer Techniken, nicht auf einer vollständig anatomisch detailgetreuen Darstellung.",
  },
  {
    q: "Ist CardioSim wiederverwendbar?",
    a: "Die einzelnen Module können abhängig von der Beanspruchung durch den Nahtvorgang mehrfach verwendet werden. Die tatsächliche Lebensdauer hängt vom Verschleiß des jeweiligen Moduls ab. Daher sind im Lieferumfang jeweils 3× Aortenwurzel, Aortenklappenprothese und Koronararterienimitat vorhanden.",
  },
  {
    q: "Was ist im Lieferumfang enthalten?",
    a: "Der Lieferumfang umfasst:",
    list: ["1 × Herzmodell", "3 × Aortenwurzel", "3 × Aortenklappenprothese", "3 × Koronararterienimitat"],
    after: "Nicht im Lieferumfang enthalten: chirurgisches Nahtmaterial (Nahtfäden), chirurgische Nadeln und Nahtinstrumente (z. B. Nadelhalter).",
  },
  {
    q: "Wie kann ich CardioSim bestellen oder Kontakt aufnehmen?",
    a: "CardioSim kann direkt über den Kaufbereich dieser Website bestellt werden. Bei Fragen, Anfragen oder weiteren Informationen finden Sie unsere Kontaktdaten auf der Kontaktseite.",
  },
];

/**
 * The six parts the client names on the model, in their order and wording.
 * `dot` is the position on the front picture in percent; parts that cannot be
 * pointed at on that picture (they sit inside the aortic root) have none.
 */
export type ModelPart = { name: string; text: string; dot?: [number, number] };

export const modelParts: ModelPart[] = [
  {
    name: "Vorrichtung zur Positionierung der Aortenwurzel",
    text: "Das Herzmodell verfügt über eine integrierte Vorrichtung zur präzisen Positionierung der Aortenwurzel.",
    dot: [38.5, 17.5],
  },
  {
    name: "Aortenwurzel",
    text: "Die Aortenwurzel wird in die dafür vorgesehene Vorrichtung eingesetzt und dort stabil fixiert.",
    dot: [48.0, 11.5],
  },
  {
    name: "Anulus",
    text: "Die Aortenwurzel verfügt über einen integrierten Anulus (Klappenring), an dem die Aortenklappenprothese eingenäht werden kann.",
  },
  {
    name: "Aortenklappenprothese",
    text: "Die Aortenklappenprothese simuliert eine biologische Herzklappenprothese. Sie verfügt über einen äußeren Stabilisationsring, der als Grundlage für die Nahtfixierung der Klappenprothese dient.",
  },
  {
    name: "Vorrichtung zur Positionierung der LAD/RIVA",
    text: "Das Herzmodell verfügt über eine speziell vorgesehene Aussparung zur Positionierung der LAD/RIVA (Ramus interventricularis anterior, auch Left Anterior Descending Artery).",
    dot: [63.2, 43.0],
  },
  {
    name: "LAD/RIVA (Koronararterie)",
    text: "An die LAD/RIVA können Gefäßanastomosen mit den im Lieferumfang enthaltenen Gefäßimitaten chirurgisch angelegt und geübt werden.",
    dot: [66.4, 64.0],
  },
];

/** The 3D view no longer shows markers; the type stays for the viewer code. */
export type SutureMarker = {
  id: string;
  name: string;
  kind: string;
  description: string;
  from: [number, number];
  aim: [number, number, number];
  validated: boolean;
};

export const sutureMarkers: SutureMarker[] = [];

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
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: product.currency }).format(minor / 100);
}
