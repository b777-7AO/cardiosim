import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { TBC, checkout, contact } from "@/config/site";

/**
 * Pages reached from the footer (German). They state only what is true of the
 * site today; everything the company still has to supply is marked.
 */

type Block = { heading: string; body: React.ReactNode };
type Policy = { title: string; intro: string; blocks: Block[]; form?: boolean };

const pending = (what: string) => (
  <>
    <span className="tag mr-2">{TBC}</span>
    {what}
  </>
);
const given = (value: string | null, what: string) => value ?? pending(what);

const policies: Record<string, Policy> = {
  kontakt: {
    title: "Kontakt",
    intro: "Schreiben Sie uns zu CardioSim, zu einer Bestellung oder zu dieser Website.",
    form: true,
    blocks: [],
  },
  impressum: {
    title: "Impressum",
    intro: "Angaben zum Anbieter dieser Website.",
    blocks: [
      { heading: "Name", body: given(contact.companyLegalName, "Name des Anbieters.") },
      { heading: "Anschrift", body: given(contact.companyAddress, "Vollständige Geschäftsanschrift.") },
      { heading: "E-Mail", body: given(contact.supportEmail, "E-Mail-Adresse.") },
      { heading: "Telefon", body: given(contact.phone, "Telefonnummer.") },
      { heading: "Rechtsform", body: given(contact.legalForm, "Rechtsform des Unternehmens.") },
      { heading: "Vertretungsberechtigte", body: given(contact.representatives, "Vertretungsberechtigte Personen.") },
      { heading: "Register", body: given(contact.register, "Registergericht und Registernummer.") },
      { heading: "USt-IdNr.", body: given(contact.vatId, "Umsatzsteuer-Identifikationsnummer.") },
    ],
  },
  datenschutz: {
    title: "Datenschutz",
    intro: "Was diese Website mit Daten macht, beschrieben nach ihrem heutigen Stand.",
    blocks: [
      {
        heading: "Warenkorb",
        body: "Der Inhalt Ihres Warenkorbs wird in Ihrem eigenen Browser gespeichert (Local Storage), damit er ein Neuladen der Seite übersteht. Er wird nicht an CardioSim übertragen.",
      },
      {
        heading: "Tracking",
        body: "Diese Website setzt keine Tracking-Cookies und lädt keine Analyse- oder Werbeskripte. Schriften, Bilder und das 3D-Modell kommen vom selben Server wie die Seite.",
      },
      {
        heading: "Hosting",
        body: "Die Website wird bei GitHub Pages gehostet. Wie jeder Webhoster verarbeitet GitHub technische Zugriffsdaten wie Ihre IP-Adresse, um die Seiten auszuliefern.",
      },
      {
        heading: "Kontaktformular",
        body: "Das Kontaktformular überträgt nichts an einen Server. Beim Senden öffnet sich Ihr eigenes E-Mail-Programm; die Nachricht geht erst mit dem Absenden dort an CardioSim.",
      },
      {
        heading: "Zahlung",
        body: checkout.stripePaymentLink
          ? "Die Zahlung wird von Stripe auf einer eigenen Seite von Stripe abgewickelt. CardioSim erhält Ihre Kartendaten nicht."
          : "Die Online-Zahlung ist noch nicht freigeschaltet. Sobald sie es ist, wird die Zahlung von Stripe auf einer eigenen Seite von Stripe abgewickelt.",
      },
      { heading: "Verantwortliche Stelle und Ihre Rechte", body: pending("Name und Anschrift der verantwortlichen Stelle sowie die vollständige Datenschutzerklärung.") },
    ],
  },
  "versand-zahlung": {
    title: "Versand & Zahlung",
    intro: "Liefer- und Zahlungsbedingungen für das CardioSim Heart Suturing Practice Model.",
    blocks: [
      { heading: "Liefergebiete und Lieferzeiten", body: pending("Liefergebiete und Lieferzeiten.") },
      { heading: "Versandkosten", body: pending("Versandkosten je Zielgebiet.") },
      {
        heading: "Zahlung",
        body: checkout.stripePaymentLink
          ? "Die Zahlung wird von Stripe abgewickelt."
          : "Die Online-Zahlung ist noch nicht freigeschaltet. Vorgesehen ist die Zahlung über Stripe.",
      },
      {
        heading: "Gesetzliche Gewährleistung",
        body: "Für Waren, die in der Europäischen Union verkauft werden, gilt eine gesetzliche Gewährleistung von mindestens zwei Jahren. Der Hinweis der EU dazu steht im Kaufbereich dieser Website.",
      },
    ],
  },
  widerruf: {
    title: "Widerruf",
    intro: "Informationen zum Widerrufsrecht bei Bestellungen über diese Website.",
    blocks: [
      { heading: "Widerrufsbelehrung", body: pending("Die Widerrufsbelehrung des Anbieters.") },
      { heading: "Muster-Widerrufsformular", body: pending("Das Muster-Widerrufsformular.") },
    ],
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: policies[slug]?.title };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = policies[slug];
  if (!policy) notFound();

  return (
    <article className="frame pb-24 pt-36 lg:pb-32 lg:pt-44">
      <div className="max-w-[44rem]">
        <Link href="/" className="text-sm text-accent underline-offset-4 hover:underline">
          Zurück zu CardioSim
        </Link>
        <h1 className="h-section mt-6">{policy.title}</h1>
        <p className="lede mt-5">{policy.intro}</p>
        {policy.form && <ContactForm />}
        <dl className={policy.blocks.length ? "mt-12" : "hidden"}>
          {policy.blocks.map((b) => (
            <div key={b.heading} className="border-t border-line py-6 last:border-b">
              <dt className="font-medium tracking-[-0.01em]">{b.heading}</dt>
              <dd className="mt-2 text-[0.9375rem] leading-relaxed text-mute">{b.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
