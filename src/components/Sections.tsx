import Link from "next/link";
import { TBC, cadFacts, contact, faqs, product, specs } from "@/config/site";
import { Logo } from "./Logo";
import { Picture } from "./Picture";

/** Product text as supplied by the client (revision deck, December 2026), set so the two disciplines can be told apart at a glance. */
export function Intro() {
  return (
    <section id="product" className="border-t border-line py-20 lg:py-32">
      <div className="frame">
        <div className="grid items-center gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="h-section max-w-[16ch]">Entwickelt für anspruchsvolles chirurgisches Training.</h2>
            <p className="lede mt-7 max-w-[34rem]">
              {product.shortName} ist ein hochwertiges Herzmodell aus Silikon zur praktischen Simulation und zum Training
              chirurgischer Techniken in der koronaren Bypasschirurgie und der Aortenklappenchirurgie.
            </p>
          </div>
          <figure className="overflow-hidden rounded-2xl bg-paper lg:col-span-5 lg:col-start-8">
            <Picture
              name="heart-presentation"
              alt="CardioSim Herzmodell auf weißer Fläche: rotes Herzmodell mit weißer Aortenwurzel und weißer Koronararterie"
              width={1400}
              height={1055}
              className="h-auto w-full"
            />
          </figure>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:mt-20 lg:grid-cols-2">
          <article className="bg-surface p-7 sm:p-10">
            <h3 className="font-display text-[1.625rem] leading-[1.15] tracking-[-0.02em]">Aortenklappenchirurgie</h3>
            <p className="mt-4 text-[1rem] leading-[1.65] text-mute">
              Das Modell verfügt über eine Öffnung im Bereich des linksventrikulären Ausflusstrakts (LVOT), in die ein
              separates Silikonmodul als anatomisch nachempfundene Aortenwurzel eingesetzt werden kann. Dieses ist mit
              einem Anulus (Klappenring) ausgestattet und ermöglicht das praktische Üben der chirurgischen Implantation
              einer Aortenklappe. Zusätzliche Aortenklappenprothesen aus Silikon sind im Lieferumfang enthalten.
            </p>
          </article>
          <article className="bg-surface p-7 sm:p-10">
            <h3 className="font-display text-[1.625rem] leading-[1.15] tracking-[-0.02em]">Koronare Bypasschirurgie</h3>
            <p className="mt-4 text-[1rem] leading-[1.65] text-mute">
              Für das Training der Bypasschirurgie ist das Herzmodell mit einem Gefäß ausgestattet, das den Ramus
              interventricularis anterior (RIVA), auch Left Anterior Descending Artery (LAD) genannt, nachbildet. An
              diesem Gefäß können im Lieferumfang enthaltene zusätzliche Bypassgefäße angenäht werden. Mit einem
              realitätsnahen Gefäßdurchmesser von 2-3 mm ermöglicht das Modell das gezielte Üben filigraner
              chirurgischer Anastomosentechniken.
            </p>
          </article>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-3 lg:mt-16 lg:grid-cols-12">
          <h3 className="font-display text-[1.625rem] leading-[1.15] tracking-[-0.02em] lg:col-span-5">Vielseitiges chirurgisches Training</h3>
          <p className="lede lg:col-span-6 lg:col-start-7">
            Das Modell vereint zwei wesentliche Bereiche der Herzchirurgie in einem Trainingssystem: die
            Aortenklappenchirurgie und die koronare Bypasschirurgie. Es bietet eine praktische Trainingsmöglichkeit, um
            die eigene Präzision weiterzuentwickeln.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Handmade() {
  return (
    <section id="handgefertigt" className="py-20 lg:py-28">
      <div className="frame">
        <div className="grid gap-x-8 gap-y-6 border-l-2 border-red pl-6 sm:pl-10 lg:grid-cols-12">
          <h2 className="h-section lg:col-span-5">Handgefertigt in Deutschland</h2>
          <p className="lede lg:col-span-6 lg:col-start-7">
            Jedes Herzmodell ist ein handgefertigtes Unikat. Es wird in Hamburg von Hand gegossen, eingefärbt,
            sorgfältig nachbearbeitet und einer individuellen Qualitätskontrolle unterzogen. So stellen wir sicher, dass
            jedes Modell unseren hohen Qualitätsansprüchen entspricht.
          </p>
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
          <h2 className="h-section">Produktdetails</h2>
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
    <section id="geometry" className="border-t border-line bg-paper py-20 lg:py-28">
      <div className="frame">
        <h2 className="h-section">Technische Spezifikationen</h2>
        <dl className="mt-12 overflow-hidden rounded-2xl border border-line bg-surface lg:mt-14">
          {cadFacts.map((f) => (
            <div key={f.label} className="grid items-baseline gap-x-8 gap-y-2 border-t border-line px-6 py-6 first:border-t-0 sm:px-9 lg:grid-cols-[13rem_19rem_1fr] lg:py-7">
              <dt className="text-[0.9375rem] font-medium tracking-[-0.01em]">{f.label}</dt>
              <dd className="contents">
                <span className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-display text-[clamp(1.625rem,2.2vw,2.125rem)] leading-none tracking-[-0.02em] tabular-nums">{f.value}</span>
                  <span className="text-[0.9375rem] text-mute">{f.unit}</span>
                </span>
                <span className="max-w-[34rem] text-[0.9375rem] leading-[1.6] text-mute">{f.note}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 max-w-[44rem] text-[0.8125rem] leading-relaxed text-mute">
          Die Angaben beziehen sich auf das rote Herzmodell. Aortenwurzel und Koronararterie sind separate Teile und
          nicht eingerechnet.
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
          <h2 className="h-section">Fragen</h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {faqs.map((f) => (
            <details key={f.q} className="group border-t border-line last:border-b">
              <summary className="flex items-center justify-between gap-6 py-5 text-[1.0625rem] font-medium tracking-[-0.01em]">
                {f.q}
                <svg className="chev shrink-0 text-mute" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden>
                  <path d="M8 2.5v11M2.5 8h11" />
                </svg>
              </summary>
              <div className="max-w-[38rem] pb-6 text-[0.9375rem] leading-relaxed text-mute">
                <p>{f.a}</p>
                {f.list && (
                  <ul className="mt-2 space-y-0.5">
                    {f.list.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                )}
                {f.after && <p className="mt-3">{f.after}</p>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const policies = [
  { href: "/kontakt/", label: "Kontakt" },
  { href: "/impressum/", label: "Impressum" },
  { href: "/datenschutz/", label: "Datenschutz" },
  { href: "/versand-zahlung/", label: "Versand & Zahlung" },
  { href: "/widerruf/", label: "Widerruf" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="frame flex flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo />
          <p className="mt-4 max-w-[24rem] text-sm leading-relaxed text-mute">
            Handgefertigtes Silikon-Herzmodell für realitätsnahes chirurgisches Training – außerhalb des
            Operationssaals, jederzeit und überall.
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
