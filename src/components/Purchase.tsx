"use client";

import Link from "next/link";
import { useState } from "react";
import { TBC, asset, checkout, formatPrice, product } from "@/config/site";
import { useCart } from "@/lib/cart";
import { IconMinus, IconPlus } from "./Icons";
import { Picture } from "./Picture";

const availabilityLabel = {
  in_stock: "Auf Lager",
  preorder: "Vorbestellbar",
  unavailable: "Derzeit nicht verfügbar",
} as const;

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  label = "Menge",
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  label?: string;
}) {
  return (
    <div className="inline-flex h-11.5 items-center rounded-[0.625rem] border border-line-strong" role="group" aria-label={label}>
      <button
        type="button"
        aria-label="Menge verringern"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className="grid h-full w-11 place-items-center text-ink disabled:text-line"
      >
        <IconMinus width={16} height={16} />
      </button>
      <output className="w-8 text-center text-[0.9375rem] font-medium tabular-nums" aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        aria-label="Menge erhöhen"
        disabled={value >= product.maxQuantity}
        onClick={() => onChange(value + 1)}
        className="grid h-full w-11 place-items-center text-ink disabled:text-line"
      >
        <IconPlus width={16} height={16} />
      </button>
    </div>
  );
}

export function Purchase() {
  const { add, quantity: inCart, setCheckoutOpen, setQuantity } = useCart();
  const [qty, setQty] = useState(1);
  const live = !!checkout.stripePaymentLink && product.unitPrice !== null;
  const purchasable = product.availability !== "unavailable";

  const buyNow = () => {
    if (inCart === 0) setQuantity(qty);
    setCheckoutOpen(true);
  };

  return (
    <section id="order" className="border-t border-line bg-paper py-20 lg:py-28">
      <div className="frame grid items-center gap-x-8 gap-y-10 lg:grid-cols-12">
        <figure className="grid place-items-center rounded-2xl border border-line bg-surface p-6 lg:col-span-6">
          <Picture
            name="heart-front"
            alt="CardioSim Heart Suturing Practice Model, Vorderansicht"
            width={1200}
            height={1200}
            className="h-auto w-full max-w-[30rem]"
          />
        </figure>

        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.028em] text-balance">
            CardioSim Heart Suturing Practice Model
          </h2>

          <div className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            {product.unitPrice !== null ? (
              <p className="text-3xl font-medium tracking-[-0.02em] tabular-nums">{formatPrice(product.unitPrice)}</p>
            ) : (
              <p className="text-2xl font-medium tracking-[-0.02em]">Preis wird ergänzt</p>
            )}
            <p className="flex items-center gap-2 text-sm text-mute">
              <span
                aria-hidden
                className={`size-1.5 rounded-full ${product.availability === "in_stock" ? "bg-blue" : "bg-dash"}`}
              />
              {product.availability ? availabilityLabel[product.availability] : `Verfügbarkeit: ${TBC.toLowerCase()}`}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <QuantityStepper value={qty} onChange={setQty} />
            <button type="button" className="btn btn-red min-w-40 flex-1 sm:flex-none" disabled={!purchasable} onClick={() => add(qty)}>
              In den Warenkorb
            </button>
            <button type="button" className="btn btn-line flex-1 sm:flex-none" disabled={!purchasable} onClick={buyNow}>
              Zur Kasse
            </button>
          </div>

          {!live && (
            <p className="mt-4 text-[0.8125rem] leading-relaxed text-mute">
              Die Online-Zahlung ist noch nicht freigeschaltet. Der Warenkorb ist eine Vorschau: Es wird keine
              Bestellung ausgelöst und keine Zahlung abgebucht.
            </p>
          )}

          <dl className="mt-9 text-[0.9375rem]">
            <div className="grid grid-cols-[8.5rem_1fr] gap-4 border-t border-line py-4">
              <dt className="text-mute">Versand</dt>
              <dd>
                {product.shippingNote ?? <span className="tag">{TBC}</span>}{" "}
                <Link href="/versand-zahlung/" className="ml-1 text-accent underline-offset-4 hover:underline">
                  Versand & Zahlung
                </Link>
              </dd>
            </div>
            <div className="grid grid-cols-[8.5rem_1fr] gap-4 border-y border-line py-4">
              <dt className="text-mute">Fragen</dt>
              <dd>
                <Link href="/kontakt/" className="text-accent underline-offset-4 hover:underline">
                  Kontaktseite
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* EU notice on the legal guarantee, shown with the purchase as the client's deck asks (Regulation (EU) 2025/1960). */}
      <div className="frame mt-14 grid items-start gap-x-8 gap-y-6 border-t border-line pt-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="text-[1.25rem] font-medium tracking-[-0.02em]">Gesetzliche Gewährleistung</h3>
          <p className="mt-3 max-w-[26rem] text-[0.9375rem] leading-relaxed text-mute">
            Für Waren, die in der Europäischen Union verkauft werden, gilt eine gesetzliche Gewährleistung von
            mindestens zwei Jahren. Die Hinweise der EU dazu finden Sie nebenstehend.
          </p>
        </div>
        <figure className="lg:col-span-5 lg:col-start-7">
          <img
            src={asset("/images/gesetzliche-gewaehrleistung.png")}
            alt="EU-Hinweis: Gesetzliche Gewährleistung. Mindestens zwei Jahre gesetzliche Gewährleistung der Vertragsmäßigkeit für Waren, die in der Europäischen Union verkauft werden."
            width={941}
            height={1297}
            loading="lazy"
            className="h-auto w-full max-w-[26rem] rounded-xl border border-line"
          />
        </figure>
      </div>
    </section>
  );
}
