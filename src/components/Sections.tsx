import Link from "next/link";
import { TBC, cadFacts, contact, faqs, modelParts, product, specs } from "@/config/site";
import { Logo } from "./Logo";
import { Picture } from "./Picture";

/** Product text as supplied by the client (revision deck, December 2026). */
export function Intro() {
  return (
    <section id="product" className="border-t border-line py-20 lg:py-32">
      <div className="frame grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <figure className="overflow-hidden rounded-2xl bg-paper lg:sticky lg:top-28">
            <Picture
              name="heart-presentation"
              alt="CardioSim Herzmodell auf weißer Fläche: rotes Herzmodell mit weißer Aortenwurzel und weißer Koronararterie"
              width={1400}
              height={1055}
              className="h-auto w-full"
            />
          </figure>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="h-section">Entwickelt für anspruchsvolles chirurgisches Training.</h2>
          <div className="mt-7 space-y-5 text-[1rem] leading-relaxed text-mute">
            <p>
              {product.shortName} ist ein hochwertiges Herzmodell aus Silikon zur praktischen Simulation und zum Training
              chirurgischer Techniken in der koronaren Bypasschirurgie und der Aortenklappenchirurgie.
            </p>
            <p>
              Das Modell verfügt über eine Öffnung im Bereich des linksventrikulären Ausflusstrakts (LVOT), in die ein
              separates Silikonmodul als anatomisch nachempfundene Aortenwurzel eingesetzt werden kann. Dieses ist mit
              einem Anulus (Klappenring) ausgestattet und ermöglicht das praktische Üben der chirurgischen Implantation
              einer Aortenklappe. Zusätzliche Aortenklappenprothesen aus Silikon sind im Lieferumfang enthalten.
            </p>
            <p>
              Für das Training der Bypasschirurgie ist das Herzmodell mit einem Gefäß ausgestattet, das den Ramus
              interventricularis anterior (RIVA), auch Left Anterior Descending Artery (LAD) genannt, nachbildet. An
              diesem Gefäß können im Lieferumfang enthaltene zusätzliche Bypassgefäße angenäht werden. Mit einem
              realitätsnahen Gefäßdurchmesser von 2-3 mm ermöglicht das Modell das gezielte Üben filigraner
              chirurgischer Anastomosentechniken.
            </p>
          </div>

          <div className="mt-10 border-t border-line pt-8">
            <h3 className="text-[1.25rem] font-medium tracking-[-0.02em]">Vielseitiges chirurgisches Training</h3>
            <p className="mt-3 text-[1rem] leading-relaxed text-mute">
              Das Modell vereint zwei wesentliche Bereiche der Herzchirurgie in einem Trainingssystem: die
              Aortenklappenchirurgie und die koronare Bypasschirurgie. Es bietet eine praktische Trainingsmöglichkeit,
              um die eigene Präzision weiterzuentwickeln.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Handmade() {
  return (
    <section id="handgefertigt" className="py-20 lg:py-28">
      <div className="frame grid gap-x-8 gap-y-6 lg:grid-cols-12">
        <h2 className="h-section lg:col-span-5">Handgefertigt in Deutschland</h2>
        <p className="lede lg:col-span-6 lg:col-start-7">
          Jedes Herzmodell ist ein handgefertigtes Unikat. Es wird in Hamburg von Hand gegossen, eingefärbt, sorgfältig
          nachbearbeitet und einer individuellen Qualitätskontrolle unterzogen. So stellen wir sicher, dass jedes Modell
          unseren hohen Qualitätsansprüchen entspricht.
        </p>
      </div>
    </section>
  );
}

/** The six parts of the training system, numbered as on the client's deck. */
export function Parts() {
  return (
    <section id="aufbau" className="border-t border-line py-20 lg:py-32">
      <div className="frame grid items-start gap-x-8 gap-y-12 lg:grid-cols-12">
        <figure className="relative mx-auto w-full max-w-[34rem] lg:sticky lg:top-28 lg:col-span-6">
          <Picture
            name="heart-front"
            alt="Vorderseite des CardioSim Herzmodells mit nummerierten Bauteilen"
            width={1200}
            height={1200}
            className="h-auto w-full"
          />
          {modelParts.map((p, i) =>
            p.dot ? (
              <span
                key={p.name}
                aria-hidden
                style={{ left: `${p.dot[0]}%`, top: `${p.dot[1]}%` }}
                className="absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent bg-surface text-[0.75rem] font-semibold tabular-nums text-accent"
              >
                {i + 1}
              </span>
            ) : null,
          )}
        </figure>

        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="h-section">Aufbau des Modells</h2>
          <ol className="mt-10">
            {modelParts.map((p, i) => (
              <li key={p.name} className="grid grid-cols-[2rem_1fr] gap-x-3 border-t border-line py-5 last:border-b">
                <span className="mt-0.5 grid size-6 place-items-center rounded-full border border-accent text-[0.6875rem] font-semibold tabular-nums text-accent">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-medium tracking-[-0.01em]">{p.name}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-mute">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const pendingText = (v: string | null) => v ?? TBC;

/** Care, maintenance and product safety: the client's text, section by section. */
function Care() {
  const h = "mt-10 text-[1.0625rem] font-medium tracking-[-0.01em] first:mt-0";
  const p = "mt-3 text-[0.9375rem] leading-relaxed text-mute";
  const ul = "mt-3 list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-relaxed text-mute";
  return (
    <div className="frame mt-20 grid gap-x-8 gap-y-10 border-t border-line pt-16 lg:mt-28 lg:grid-cols-12 lg:pt-20">
      <div className="lg:col-span-4">
        <h2 className="h-section">Pflege, Wartung und Produktsicherheit</h2>
      </div>
      <div className="lg:col-span-7 lg:col-start-6">
        <h3 className={h}>1. Materialzusammensetzung</h3>
        <p className={p}>
          Das {product.name} wird aus additionsvernetzendem Silikon-Kautschuk hergestellt. Das verwendete Material weist
          folgende technische Eigenschaften auf:
        </p>
        <ul className={ul}>
          <li>Härtegrad: Shore A 30</li>
          <li>Erscheinungsbild: rot bzw. weiß</li>
          <li>Bruchdehnung: 500 %</li>
          <li>Reißfestigkeit: 23,0 N/mm²</li>
        </ul>

        <h3 className={h}>2. Reinigung nach der Verwendung</h3>
        <p className={p}>
          Um den Zustand und die Funktionalität des CardioSim-Trainingsmodells möglichst lange zu erhalten, empfehlen
          wir folgende Vorgehensweise:
        </p>
        <ul className={ul}>
          <li>Entfernen Sie nach jeder Trainingseinheit verwendete Nahtfäden und sonstige Trainingsmaterialien.</li>
          <li>
            Reinigen Sie das Modell vorsichtig mit einem weichen, fusselfreien Tuch, das mit lauwarmem Wasser
            angefeuchtet wurde.
          </li>
          <li>Lassen Sie das Modell bei Raumtemperatur vollständig trocknen, bevor Sie es wieder verstauen.</li>
        </ul>

        <h3 className={h}>3. Pflegehinweise</h3>
        <p className={p}>
          Um die Silikonoberfläche zu schützen und die Materialeigenschaften möglichst lange zu erhalten, beachten Sie
          bitte folgende Hinweise:
        </p>
        <ul className={ul}>
          <li>Verwenden Sie keine Seifen, scheuernden Reinigungsmittel, rauen Schwämme oder harten Bürsten.</li>
          <li>Vermeiden Sie aggressive chemische Reinigungsmittel und Lösungsmittel.</li>
          <li>
            Verwenden Sie keine alkoholhaltigen oder sonstigen chemischen Desinfektionsmittel, solange deren
            Verträglichkeit mit dem verwendeten Silikonmaterial nicht bestätigt wurde.
          </li>
          <li>
            Setzen Sie das Modell ohne vorherige Prüfung der Materialverträglichkeit keiner Dampfsterilisation,
            Autoklavierung oder Reinigung bei hohen Temperaturen aus.
          </li>
          <li>Vermeiden Sie längere direkte Sonneneinstrahlung sowie übermäßige Hitzeeinwirkung.</li>
        </ul>

        <h3 className={h}>4. Lagerung</h3>
        <p className={p}>
          Lagern Sie das CardioSim-Modell an einem sauberen und trockenen Ort, geschützt vor direkter
          Sonneneinstrahlung, übermäßiger Hitze und mechanischer Belastung.
        </p>
        <p className={p}>
          Vermeiden Sie es, schwere Gegenstände auf dem Modell abzulegen oder das Modell so zu lagern, dass dauerhafte
          Verformungen entstehen können.
        </p>

        <h3 className={h}>5. Herstellerinformationen</h3>
        <dl className="mt-3 text-[0.9375rem] leading-relaxed">
          {[
            ["Produkt", product.name],
            ["Modell", "Chirurgisches Herzmodell für Trainings- und Simulationszwecke"],
            ["Produktidentifikation / Artikelnummer", pendingText(product.articleNumber)],
            ["Hersteller des fertigen Produkts", pendingText(contact.companyLegalName)],
            ["Geschäftsanschrift", pendingText(contact.companyAddress)],
            ["Kontakt", pendingText(contact.supportEmail)],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-1 gap-x-6 border-t border-line py-3 last:border-b sm:grid-cols-[15rem_1fr]">
              <dt className="text-mute">{k}</dt>
              <dd>{v === TBC ? <span className="tag">{TBC}</span> : v}</dd>
            </div>
          ))}
        </dl>

        <h3 className={h}>6. Bestimmungsgemäße Verwendung</h3>
        <p className={p}>
          Das {product.name} wurde ausschließlich für Ausbildungs-, Simulations- und Trainingszwecke im Bereich der
          Herzchirurgie entwickelt.
        </p>
        <p className={p}>
          Das Modell ermöglicht das praktische Üben chirurgischer Naht- und Anastomosentechniken in zwei wesentlichen
          Bereichen:
        </p>
        <ul className={ul}>
          <li>
            Koronare Bypasschirurgie (CABG): insbesondere das Annähen von Bypassgefäßen an ein anatomisch
            nachempfundenes Koronargefäß.
          </li>
          <li>
            Aortenklappenchirurgie: insbesondere das praktische Training der chirurgischen Implantation einer
            Aortenklappe mithilfe des separaten Aortenwurzelmoduls.
          </li>
        </ul>
        <p className={p}>
          Es dient der Entwicklung und Verbesserung chirurgischer Fertigkeiten unter simulierten Trainingsbedingungen
          und ist nicht für operative Eingriffe an Menschen oder Tieren, zur Diagnose oder zur medizinischen Behandlung
          vorgesehen. {product.shortName} fällt nicht unter das Medizinproduktgesetz.
        </p>

        <h3 className={h}>7. Sicherheitshinweise</h3>
        <p className={p}>Bitte beachten Sie vor und während der Verwendung folgende Hinweise:</p>
        <ul className={ul}>
          <li>
            Keine klinische Anwendung: Das Modell ist kein steriles Medizinprodukt und nicht für die Anwendung am
            Patienten vorgesehen. Es darf nicht in den menschlichen oder tierischen Körper eingebracht oder implantiert
            werden.
          </li>
          <li>
            Umgang mit chirurgischen Instrumenten: Bei der Verwendung von chirurgischen Nadeln, Nadelhaltern oder
            anderen spitzen bzw. scharfen Instrumenten besteht Verletzungsgefahr. Verwenden Sie diese Instrumente
            ausschließlich sachgerecht und mit der erforderlichen Vorsicht.
          </li>
          <li>
            Prüfung vor der Verwendung: Überprüfen Sie das Modell und die dazugehörigen Silikonkomponenten vor jeder
            Trainingseinheit auf sichtbare Beschädigungen, Risse oder Materialablösungen. Beschädigte Komponenten
            sollten nicht weiterverwendet werden.
          </li>
          <li>
            Umgang mit Zubehör: Einzelne Trainingskomponenten können kleinere Teile enthalten. Bewahren Sie diese
            außerhalb der Reichweite von kleinen Kindern auf. Das Produkt ist kein Spielzeug. Das Produkt ist nicht zum
            Verzehr geeignet und sollte nicht mit Schleimhäuten in Kontakt kommen.
          </li>
        </ul>

        <h3 className={h}>8. Material- und Produkthinweis</h3>
        <p className={p}>
          Die angegebenen Materialeigenschaften beziehen sich auf den verwendeten Silikon-Kautschuk. Sie stellen keine
          Zertifizierung hinsichtlich Biokompatibilität, Sterilität oder Eignung für medizinische Anwendungen dar.
        </p>
        <p className={p}>
          CardioSim ist ein Trainingsmodell zur Simulation ausgewählter chirurgischer Techniken und keine vollständige
          anatomische Nachbildung eines menschlichen Herzens.
        </p>
        <p className={p}>
          Bei Fragen zur Produktsicherheit, Verwendung oder Pflege wenden Sie sich bitte an den Hersteller unter der
          oben angegebenen Kontaktadresse.
        </p>
      </div>
    </div>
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
      <Care />
    </section>
  );
}

export function Geometry() {
  return (
    <section id="geometry" className="border-t border-line py-20 lg:py-32">
      <div className="frame">
        <h2 className="h-section">Technische Spezifikationen</h2>
        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {cadFacts.map((f) => (
            <div key={f.label} className={`bg-surface p-6 lg:p-7 ${f.wide ? "sm:col-span-2" : ""}`}>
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
