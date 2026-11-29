import Link from "next/link";
import { TBC, cadFacts, contact, faqs, specs } from "@/config/site";
import { Logo } from "./Logo";
import { Picture } from "./Picture";

const points = [
  {
    title: "A training object",
    text: "CardioSim is a simplified, heart-shaped model with a moulded surface. It is made for practising technique, not as an anatomical replica.",
  },
  {
    title: "Hands-on practice",
    text: "A physical model to hold, turn and stitch, so technique is rehearsed by hand rather than on a screen.",
  },
  {
    title: "Outside the operating room",
    text: "For doctors, medical students and healthcare professionals, at home or in a training setting.",
  },
];

export function Intro() {
  return (
    <section id="product" className="py-20 lg:py-32">
      <div className="frame grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <figure className="overflow-hidden rounded-2xl bg-paper">
            <Picture
              name="heart-presentation"
              alt="CardioSim practice model on a white surface: red heart-shaped core with a white central vessel and a white line"
              width={1400}
              height={1055}
              className="h-auto w-full"
            />
          </figure>
          <div className="mt-4 grid grid-cols-[1fr_auto] items-start gap-6">
            <p className="max-w-[24rem] text-[0.8125rem] leading-relaxed text-mute">
              Rendered from the CAD model of the red core, with the white vessel and white line added.
            </p>
            <figure className="-mt-10 w-32 overflow-hidden rounded-xl border-4 border-surface sm:-mt-12 sm:w-48">
              <Picture
                name="heart-macro"
                alt="Close-up of the red silicone surface with the white line on the front"
                width={1400}
                height={1055}
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </figure>
          </div>
        </div>

        <div className="lg:col-span-4 lg:col-start-9 lg:pt-4">
          <h2 className="h-section">Made for practice.</h2>
          <p className="lede mt-6">
            CardioSim is a silicone heart model for practising suturing and stitching technique: a red body, one large
            white vessel opening at the top and a white line down the front.
          </p>
          <dl className="mt-10">
            {points.map((b) => (
              <div key={b.title} className="border-t border-line py-5 last:border-b">
                <dt className="font-medium tracking-[-0.01em]">{b.title}</dt>
                <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-mute">{b.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Specs() {
  return (
    <section id="details" className="border-t border-line py-20 lg:py-32">
      <div className="frame grid gap-x-8 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="h-section">Product details</h2>
          <p className="lede mt-6 max-w-[22rem]">
            Entries marked “{TBC}” are being finalised by the product team and will be published here.
          </p>
        </div>
        <dl className="lg:col-span-7 lg:col-start-6">
          {specs.map((s) => (
            <div
              key={s.label}
              className="grid grid-cols-1 gap-1 border-t border-line py-4.5 last:border-b sm:grid-cols-[13rem_1fr] sm:gap-6"
            >
              <dt className="text-[0.9375rem] text-mute">{s.label}</dt>
              <dd className="text-[0.9375rem]">{s.value ?? <span className="tag">{TBC}</span>}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Geometry() {
  return (
    <section id="geometry" className="border-t border-line py-20 lg:py-32">
      <div className="frame">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <h2 className="h-section lg:col-span-6">Measured from the CAD model.</h2>
          <p className="lede lg:col-span-5 lg:col-start-8">
            The 3D view on this page is built from the CAD file of the red core, not from a drawing of it. These figures
            come from the same file.
          </p>
        </div>
        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {cadFacts.map((f, i) => (
            <div key={f.label} className={`bg-surface p-6 lg:p-7 ${i === 0 ? "sm:col-span-2" : ""}`}>
              <dt className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-accent">{f.label}</dt>
              <dd className="mt-5">
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-[clamp(1.75rem,2.6vw,2.5rem)] font-medium leading-none tracking-[-0.035em] tabular-nums">
                    {f.value}
                  </span>
                  <span className="text-[0.9375rem] text-mute">{f.unit}</span>
                </p>
                <p className="mt-4 text-[0.8125rem] leading-relaxed text-mute">{f.note}</p>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 max-w-[44rem] text-[0.8125rem] leading-relaxed text-mute">
          Figures describe the red core as modelled. The white vessel and the white line are separate parts and are not
          included. The core is open at the base: the 3D view and the pictures show it closed with a plate. Weight is not
          listed because it depends on the silicone used.
        </p>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="border-t border-line py-20 lg:py-32">
      <div className="frame grid gap-x-8 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="h-section">Questions</h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {faqs.map((f) => (
            <details key={f.q} className="group border-t border-line last:border-b">
              <summary className="flex items-center justify-between gap-6 py-5 text-[1.0625rem] font-medium tracking-[-0.01em]">
                {f.q}
                <svg className="chev shrink-0 text-mute" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden>
                  <path d="M8 2.500v11M2.500 8h11" />
                </svg>
              </summary>
              <p className="max-w-[38rem] pb-6 text-[0.9375rem] leading-relaxed text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const policies = [
  { href: "/contact/", label: "Contact" },
  { href: "/shipping-returns/", label: "Shipping & Returns" },
  { href: "/privacy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms & Conditions" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="frame flex flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo />
          <p className="mt-4 max-w-[20rem] text-sm leading-relaxed text-mute">
            Silicone heart model for suturing practice outside the operating room.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm sm:flex sm:flex-wrap">
          {policies.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="text-ink underline-offset-4 hover:underline">
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="frame border-t border-line py-5 text-[0.8125rem] text-mute">
        © 2026 {contact.companyLegalName ?? "CardioSim"}
      </div>
    </footer>
  );
}
