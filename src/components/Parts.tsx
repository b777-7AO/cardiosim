"use client";

import { useState } from "react";
import { modelParts } from "@/config/site";
import { Picture } from "./Picture";

/** The six parts, numbered as the client numbers them. Picture and list answer each other. */
export function Parts() {
  const [on, setOn] = useState<number | null>(null);

  return (
    <section id="aufbau" className="border-t border-line py-20 lg:py-32">
      <div className="frame grid items-start gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-6">
          <h2 className="h-section">Aufbau des Modells</h2>
          <figure className="relative mx-auto mt-8 w-full max-w-[32rem]">
            <Picture name="heart-front" alt="Vorderseite des CardioSim Herzmodells mit nummerierten Bauteilen" width={1200} height={1200} className="h-auto w-full" />
            {modelParts.map((p, i) =>
              p.dot ? (
                <button
                  key={p.name}
                  type="button"
                  aria-label={`${i + 1}: ${p.name}`}
                  onMouseEnter={() => setOn(i)}
                  onMouseLeave={() => setOn(null)}
                  onFocus={() => setOn(i)}
                  onBlur={() => setOn(null)}
                  style={{ left: `${p.dot[0]}%`, top: `${p.dot[1]}%` }}
                  className={`absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-[0.75rem] font-semibold tabular-nums transition-[background-color,color,transform] duration-200 ${
                    on === i ? "scale-110 border-accent bg-accent text-white" : "border-accent bg-surface text-accent"
                  }`}
                >
                  {i + 1}
                </button>
              ) : null,
            )}
          </figure>
        </div>

        <ol className="lg:col-span-5 lg:col-start-8 lg:pt-3">
          {modelParts.map((p, i) => (
            <li
              key={p.name}
              onMouseEnter={() => setOn(i)}
              onMouseLeave={() => setOn(null)}
              className={`grid grid-cols-[2.25rem_1fr] gap-x-3 border-t border-line py-6 transition-colors duration-200 last:border-b ${on === i ? "bg-paper" : ""}`}
            >
              <span
                className={`mt-0.5 grid size-7 place-items-center rounded-full border text-[0.75rem] font-semibold tabular-nums transition-colors duration-200 ${
                  on === i ? "border-accent bg-accent text-white" : "border-accent text-accent"
                }`}
              >
                {i + 1}
              </span>
              <div className="pr-3">
                <h3 className="text-[1.0625rem] font-medium tracking-[-0.01em]">{p.name}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-mute">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
