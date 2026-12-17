"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/config/site";
import { IconClose } from "./Icons";

/**
 * EU notice on the legal guarantee (Regulation (EU) 2025/1960), shown with the
 * purchase as the client's deck asks: presented as a document that opens at
 * reading size, not as a picture dropped into the page.
 */
export function Guarantee() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const src = asset("/images/gesetzliche-gewaehrleistung.png");

  return (
    <div className="frame mt-16 lg:mt-20">
      <div className="grid items-center gap-x-10 gap-y-8 rounded-2xl border border-line bg-surface p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:p-11">
        <div>
          <h3 className="font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.15] tracking-[-0.02em]">Gesetzliche Gewährleistung</h3>
          <p className="mt-4 max-w-[34rem] text-[1rem] leading-[1.65] text-mute">
            Für Waren, die in der Europäischen Union verkauft werden, gilt eine gesetzliche Gewährleistung von
            mindestens zwei Jahren. Der Hinweis der EU erklärt Ihre Rechte und was zu tun ist, wenn eine Ware nicht dem
            Vertrag entspricht.
          </p>
          <button type="button" className="btn btn-line mt-7" onClick={() => setOpen(true)}>
            Hinweis der EU lesen
          </button>
        </div>

        {/* the notice as a sheet of paper: click to read it */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Hinweis der EU zur gesetzlichen Gewährleistung in voller Größe öffnen"
          className="group relative mx-auto block w-44 shrink-0 sm:w-52 lg:mx-0 lg:mr-4"
        >
          <span aria-hidden className="absolute inset-0 translate-x-2 translate-y-2 rounded-md border border-line bg-paper" />
          <img
            src={src}
            alt=""
            width={941}
            height={1297}
            loading="lazy"
            className="relative h-auto w-full rounded-md border border-line-strong bg-white shadow-[0_18px_40px_-22px_rgb(23_33_43/0.45)] transition-transform duration-300 ease-out group-hover:-translate-y-1"
          />
        </button>
      </div>

      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === ref.current && setOpen(false)}
        className="modal !max-w-[46rem] !p-0"
        aria-label="Gesetzliche Gewährleistung, Hinweis der EU"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
          <p className="text-[0.9375rem] font-medium">Gesetzliche Gewährleistung: Hinweis der EU</p>
          <button type="button" aria-label="Schließen" onClick={() => setOpen(false)} className="-mr-2 grid size-9 place-items-center rounded-lg text-mute hover:bg-paper hover:text-ink">
            <IconClose />
          </button>
        </div>
        <div className="max-h-[78svh] overflow-y-auto bg-paper p-4 sm:p-6">
          <img
            src={src}
            alt="EU-Hinweis: Gesetzliche Gewährleistung. Mindestens zwei Jahre gesetzliche Gewährleistung der Vertragsmäßigkeit für Waren, die in der Europäischen Union verkauft werden. Verkäufer haften für jede Vertragswidrigkeit, die bei Lieferung bestand; sie müssen kostenlose Nachbesserung oder Ersatzlieferung anbieten, in bestimmten Fällen Preisminderung oder Erstattung. Weitere Informationen: europa.eu/youreurope/garantien."
            width={941}
            height={1297}
            className="mx-auto h-auto w-full max-w-[40rem] rounded-md border border-line bg-white"
          />
        </div>
      </dialog>
    </div>
  );
}
