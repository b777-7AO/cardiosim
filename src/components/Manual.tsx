"use client";

import { useState } from "react";
import { TBC, contact, product } from "@/config/site";

/**
 * "Pflege, Wartung und Produktsicherheit" as a manual the visitor can leaf
 * through: eight chapters in the client's own order and wording, one open at
 * a time, instead of one long column of text.
 */

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-[0.2rem] shrink-0 text-accent">
      <circle cx="9" cy="9" r="7.25" />
      <path d="M5.8 9.3 8 11.4l4.3-4.6" />
    </svg>
  );
}
function Avoid() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden className="mt-[0.2rem] shrink-0 text-mute">
      <circle cx="9" cy="9" r="7.25" />
      <path d="M3.9 3.9 14.1 14.1" />
    </svg>
  );
}

const P = ({ children }: { children: React.ReactNode }) => <p className="max-w-[40rem] text-[1rem] leading-[1.65] text-mute">{children}</p>;

function Marked({ items, icon }: { items: React.ReactNode[]; icon: React.ReactNode }) {
  return (
    <ul className="mt-5 max-w-[40rem] divide-y divide-line border-y border-line">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3.5 py-3.5 text-[0.9375rem] leading-[1.6] text-ink">
          {icon}
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** A list whose entries open with a short lead phrase ("Keine klinische Anwendung: ..."). */
function Lead({ items }: { items: [string, string][] }) {
  return (
    <dl className="mt-5 max-w-[40rem] divide-y divide-line border-y border-line">
      {items.map(([k, v]) => (
        <div key={k} className="py-4">
          <dt className="text-[0.9375rem] font-medium tracking-[-0.01em]">{k}</dt>
          <dd className="mt-1 text-[0.9375rem] leading-[1.6] text-mute">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Facts({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="mt-5 grid max-w-[40rem] grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
      {rows.map(([k, v]) => (
        <div key={k} className="bg-surface px-4 py-3.5">
          <dt className="text-[0.8125rem] text-mute">{k}</dt>
          <dd className="mt-1 text-[1.0625rem] font-medium tracking-[-0.015em] tabular-nums">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

const pending = (v: string | null) => v ?? <span className="tag">{TBC}</span>;

const chapters: { title: string; body: React.ReactNode }[] = [
  {
    title: "Materialzusammensetzung",
    body: (
      <>
        <P>
          Das {product.name} wird aus additionsvernetzendem Silikon-Kautschuk hergestellt. Das verwendete Material weist
          folgende technische Eigenschaften auf:
        </P>
        <Facts
          rows={[
            ["Härtegrad", "Shore A 30"],
            ["Erscheinungsbild", "rot bzw. weiß"],
            ["Bruchdehnung", "500 %"],
            ["Reißfestigkeit", "23,0 N/mm²"],
          ]}
        />
      </>
    ),
  },
  {
    title: "Reinigung nach der Verwendung",
    body: (
      <>
        <P>
          Um den Zustand und die Funktionalität des CardioSim-Trainingsmodells möglichst lange zu erhalten, empfehlen
          wir folgende Vorgehensweise:
        </P>
        <Marked
          icon={<Check />}
          items={[
            "Entfernen Sie nach jeder Trainingseinheit verwendete Nahtfäden und sonstige Trainingsmaterialien.",
            "Reinigen Sie das Modell vorsichtig mit einem weichen, fusselfreien Tuch, das mit lauwarmem Wasser angefeuchtet wurde.",
            "Lassen Sie das Modell bei Raumtemperatur vollständig trocknen, bevor Sie es wieder verstauen.",
          ]}
        />
      </>
    ),
  },
  {
    title: "Pflegehinweise",
    body: (
      <>
        <P>
          Um die Silikonoberfläche zu schützen und die Materialeigenschaften möglichst lange zu erhalten, beachten Sie
          bitte folgende Hinweise:
        </P>
        <Marked
          icon={<Avoid />}
          items={[
            "Verwenden Sie keine Seifen, scheuernden Reinigungsmittel, rauen Schwämme oder harten Bürsten.",
            "Vermeiden Sie aggressive chemische Reinigungsmittel und Lösungsmittel.",
            "Verwenden Sie keine alkoholhaltigen oder sonstigen chemischen Desinfektionsmittel, solange deren Verträglichkeit mit dem verwendeten Silikonmaterial nicht bestätigt wurde.",
            "Setzen Sie das Modell ohne vorherige Prüfung der Materialverträglichkeit keiner Dampfsterilisation, Autoklavierung oder Reinigung bei hohen Temperaturen aus.",
            "Vermeiden Sie längere direkte Sonneneinstrahlung sowie übermäßige Hitzeeinwirkung.",
          ]}
        />
      </>
    ),
  },
  {
    title: "Lagerung",
    body: (
      <div className="space-y-4">
        <P>
          Lagern Sie das CardioSim-Modell an einem sauberen und trockenen Ort, geschützt vor direkter
          Sonneneinstrahlung, übermäßiger Hitze und mechanischer Belastung.
        </P>
        <P>
          Vermeiden Sie es, schwere Gegenstände auf dem Modell abzulegen oder das Modell so zu lagern, dass dauerhafte
          Verformungen entstehen können.
        </P>
      </div>
    ),
  },
  {
    title: "Herstellerinformationen",
    body: (
      <dl className="max-w-[40rem] divide-y divide-line border-y border-line text-[0.9375rem]">
        {(
          [
            ["Produkt", product.name],
            ["Modell", "Chirurgisches Herzmodell für Trainings- und Simulationszwecke"],
            ["Produktidentifikation / Artikelnummer", pending(product.articleNumber)],
            ["Hersteller des fertigen Produkts", pending(contact.companyLegalName)],
            ["Geschäftsanschrift", pending(contact.companyAddress)],
            ["Kontakt", pending(contact.supportEmail)],
          ] as [string, React.ReactNode][]
        ).map(([k, v]) => (
          <div key={k} className="grid grid-cols-1 gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[15rem_1fr]">
            <dt className="text-mute">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    title: "Bestimmungsgemäße Verwendung",
    body: (
      <>
        <div className="space-y-4">
          <P>
            Das {product.name} wurde ausschließlich für Ausbildungs-, Simulations- und Trainingszwecke im Bereich der
            Herzchirurgie entwickelt.
          </P>
          <P>
            Das Modell ermöglicht das praktische Üben chirurgischer Naht- und Anastomosentechniken in zwei wesentlichen
            Bereichen:
          </P>
        </div>
        <Lead
          items={[
            ["Koronare Bypasschirurgie (CABG)", "Insbesondere das Annähen von Bypassgefäßen an ein anatomisch nachempfundenes Koronargefäß."],
            ["Aortenklappenchirurgie", "Insbesondere das praktische Training der chirurgischen Implantation einer Aortenklappe mithilfe des separaten Aortenwurzelmoduls."],
          ]}
        />
        <div className="mt-5">
          <P>
            Es dient der Entwicklung und Verbesserung chirurgischer Fertigkeiten unter simulierten Trainingsbedingungen
            und ist nicht für operative Eingriffe an Menschen oder Tieren, zur Diagnose oder zur medizinischen
            Behandlung vorgesehen. {product.shortName} fällt nicht unter das Medizinproduktgesetz.
          </P>
        </div>
      </>
    ),
  },
  {
    title: "Sicherheitshinweise",
    body: (
      <>
        <P>Bitte beachten Sie vor und während der Verwendung folgende Hinweise:</P>
        <Lead
          items={[
            ["Keine klinische Anwendung", "Das Modell ist kein steriles Medizinprodukt und nicht für die Anwendung am Patienten vorgesehen. Es darf nicht in den menschlichen oder tierischen Körper eingebracht oder implantiert werden."],
            ["Umgang mit chirurgischen Instrumenten", "Bei der Verwendung von chirurgischen Nadeln, Nadelhaltern oder anderen spitzen bzw. scharfen Instrumenten besteht Verletzungsgefahr. Verwenden Sie diese Instrumente ausschließlich sachgerecht und mit der erforderlichen Vorsicht."],
            ["Prüfung vor der Verwendung", "Überprüfen Sie das Modell und die dazugehörigen Silikonkomponenten vor jeder Trainingseinheit auf sichtbare Beschädigungen, Risse oder Materialablösungen. Beschädigte Komponenten sollten nicht weiterverwendet werden."],
            ["Umgang mit Zubehör", "Einzelne Trainingskomponenten können kleinere Teile enthalten. Bewahren Sie diese außerhalb der Reichweite von kleinen Kindern auf. Das Produkt ist kein Spielzeug. Das Produkt ist nicht zum Verzehr geeignet und sollte nicht mit Schleimhäuten in Kontakt kommen."],
          ]}
        />
      </>
    ),
  },
  {
    title: "Material- und Produkthinweis",
    body: (
      <div className="space-y-4">
        <P>
          Die angegebenen Materialeigenschaften beziehen sich auf den verwendeten Silikon-Kautschuk. Sie stellen keine
          Zertifizierung hinsichtlich Biokompatibilität, Sterilität oder Eignung für medizinische Anwendungen dar.
        </P>
        <P>
          CardioSim ist ein Trainingsmodell zur Simulation ausgewählter chirurgischer Techniken und keine vollständige
          anatomische Nachbildung eines menschlichen Herzens.
        </P>
        <P>
          Bei Fragen zur Produktsicherheit, Verwendung oder Pflege wenden Sie sich bitte an den Hersteller unter der
          oben angegebenen Kontaktadresse.
        </P>
      </div>
    ),
  },
];

export function Manual() {
  const [open, setOpen] = useState(0);
  const ch = chapters[open];

  return (
    <section id="pflege" className="border-t border-line bg-paper py-20 lg:py-28">
      <div className="frame">
        <h2 className="h-section max-w-[18ch]">Pflege, Wartung und Produktsicherheit</h2>

        <div className="mt-12 overflow-hidden rounded-2xl border border-line bg-surface lg:mt-14 lg:grid lg:grid-cols-[21rem_1fr]">
          {/* chapters: a column on wide screens, a row to swipe on phones */}
          <div role="tablist" aria-label="Kapitel" aria-orientation="vertical" className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line p-2 lg:block lg:border-b-0 lg:border-r lg:p-3">
            {chapters.map((c, i) => {
              const on = i === open;
              return (
                <button
                  key={c.title}
                  type="button"
                  role="tab"
                  id={`ch-tab-${i}`}
                  aria-selected={on}
                  aria-controls="ch-panel"
                  onClick={() => setOpen(i)}
                  className={`flex shrink-0 items-baseline gap-3 rounded-lg px-3.5 py-2.5 text-left text-[0.9375rem] transition-colors lg:w-full lg:py-3 ${
                    on ? "bg-paper font-medium text-ink" : "text-mute hover:text-ink"
                  }`}
                >
                  <span className={`w-4 shrink-0 text-[0.8125rem] tabular-nums ${on ? "text-accent" : "text-dash"}`}>{i + 1}</span>
                  <span className="whitespace-nowrap lg:whitespace-normal">{c.title}</span>
                </button>
              );
            })}
          </div>

          <div id="ch-panel" role="tabpanel" aria-labelledby={`ch-tab-${open}`} key={open} className="panel-in p-6 sm:p-9 lg:min-h-[31rem] lg:p-12">
            <p className="text-[0.875rem] tabular-nums text-accent">
              Kapitel {open + 1} von {chapters.length}
            </p>
            <h3 className="font-display mt-2 text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.15] tracking-[-0.02em]">{ch.title}</h3>
            <div className="mt-6">{ch.body}</div>

            <div className="mt-10 flex items-center gap-3">
              <button type="button" className="btn btn-line btn-sm" disabled={open === 0} onClick={() => setOpen(open - 1)}>
                Zurück
              </button>
              <button type="button" className="btn btn-ink btn-sm" disabled={open === chapters.length - 1} onClick={() => setOpen(open + 1)}>
                Nächstes Kapitel
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
