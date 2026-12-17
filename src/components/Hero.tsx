"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { LazyHeart } from "./heart/LazyHeart";
import { Picture } from "./Picture";

export function Hero() {
  // The heart turns a little further as the visitor scrolls away from it.
  const scrollYaw = useRef(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const p = Math.min(1, window.scrollY / window.innerHeight);
      scrollYaw.current = p * 0.9;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* studio floor: a single soft tone behind the model, nothing else */}
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 -z-10 w-full bg-[radial-gradient(60%_55%_at_70%_52%,var(--glow)_0%,var(--surface)_70%)] lg:w-[68%]"
      />
      <div className="frame grid min-h-[100svh] items-center gap-x-8 pb-10 pt-28 lg:grid-cols-12 lg:pb-16 lg:pt-24">
        <div className="lg:col-span-6">
          <h1 className="h-display rise text-balance !text-[clamp(2.5rem,4.3vw,4rem)]" style={{ "--i": 0 } as React.CSSProperties}>
            Chirurgische Präzision praxisnah trainieren.
          </h1>
          <p className="lede rise mt-6 max-w-[30rem]" style={{ "--i": 1 } as React.CSSProperties}>
            Ein Herzmodell aus Silikon für ein gezieltes Training von Bypass- und Herzklappenoperationen. Entwickelt für
            die praktische Anwendung, die Verbesserung der Nahtpräzision und die kontinuierliche Weiterentwicklung
            chirurgischer Skills für Studierende oder medizinisch Interessierte.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={{ "--i": 2 } as React.CSSProperties}>
            <Link href="#explorer" className="btn btn-ink">
              Produkt entdecken
            </Link>
            <Link href="#order" className="btn btn-line">
              Jetzt kaufen
            </Link>
          </div>
        </div>

        <div className="relative mt-6 lg:col-span-6 lg:mt-0">
          <LazyHeart
            eager
            label="Interaktives 3D-Modell des CardioSim Herzmodells. Ziehen oder die Pfeiltasten nutzen, um es zu drehen."
            scrollYaw={scrollYaw}
            className="relative aspect-square max-h-[78svh] w-full lg:aspect-auto lg:h-[min(78svh,46rem)]"
            poster={
              <Picture
                name="heart-front"
                alt="CardioSim Herzmodell: rotes Herzmodell mit weißer Aortenwurzel und weißer Koronararterie auf der Vorderseite"
                width={1200}
                height={1200}
                eager
                className="h-[86%] w-auto object-contain"
              />
            }
          />
        </div>
      </div>
    </section>
  );
}
