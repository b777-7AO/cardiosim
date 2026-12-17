"use client";

import { useEffect, useRef, useState } from "react";
import type { HeartHandle } from "./heart/HeartCanvas";
import { LazyHeart } from "./heart/LazyHeart";
import { IconCollapse, IconExpand, IconMinus, IconPlus, IconReset, IconRotateLeft, IconRotateRight } from "./Icons";

function ToolButton({
  label,
  onClick,
  pressed,
  children,
}: {
  label: string;
  onClick: () => void;
  pressed?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      className={`grid size-10 shrink-0 place-items-center rounded-lg transition-colors ${
        pressed ? "bg-blue text-white" : "text-ink hover:bg-paper"
      }`}
    >
      {children}
    </button>
  );
}

export function Explorer() {
  const heart = useRef<HeartHandle>(null);
  const [full, setFull] = useState(false);

  // Fullscreen is a fixed overlay: it works on phones where the Fullscreen
  // API does not, and Escape closes it.
  useEffect(() => {
    if (!full) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFull(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [full]);

  return (
    <section id="explorer" className="border-y border-line bg-paper py-20 lg:py-28">
      <div className="frame">
        <h2 className="h-section">Erlebe es aus jeder Perspektive.</h2>

        <div
          className={
            full
              ? "fixed inset-0 z-50 flex flex-col bg-surface"
              : "relative mt-10 flex flex-col overflow-hidden rounded-2xl border border-line bg-surface lg:mt-14"
          }
        >
          <div className={`relative ${full ? "min-h-0 flex-1" : "h-[62svh] min-h-[22rem] lg:h-[min(84svh,50rem)]"}`}>
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_50%,var(--glow)_0%,var(--surface)_75%)]"
            />
            <LazyHeart
              handle={heart}
              intro={false}
              distance={1.34}
              lift={0.16}
              autoRotate
              captureZoom={full}
              label="3D-Ansicht des CardioSim Herzmodells. Ziehen oder die Pfeiltasten nutzen, um es zu drehen, Plus und Minus zum Zoomen."
              className="absolute inset-0"
            />

            {full && (
              <button type="button" onClick={() => setFull(false)} className="btn btn-line btn-sm absolute right-4 top-4">
                <IconCollapse /> Vollbild beenden
              </button>
            )}

            {/* Controls */}
            <div className="absolute inset-x-0 bottom-3 flex justify-center px-3">
              <div
                role="toolbar"
                aria-label="Steuerung der 3D-Ansicht"
                className="no-scrollbar flex max-w-full items-center gap-0.5 overflow-x-auto rounded-xl border border-line bg-surface/90 p-1 backdrop-blur-sm"
              >
                <ToolButton label="Nach links drehen" onClick={() => heart.current?.rotateBy(-45)}>
                  <IconRotateLeft />
                </ToolButton>
                <ToolButton label="Nach rechts drehen" onClick={() => heart.current?.rotateBy(45)}>
                  <IconRotateRight />
                </ToolButton>
                <span aria-hidden className="mx-1 h-5 w-px shrink-0 bg-line" />
                <ToolButton label="Vergrößern" onClick={() => heart.current?.zoomBy(0.8)}>
                  <IconPlus />
                </ToolButton>
                <ToolButton label="Verkleinern" onClick={() => heart.current?.zoomBy(1.25)}>
                  <IconMinus />
                </ToolButton>
                <ToolButton label="Ansicht zurücksetzen" onClick={() => heart.current?.reset()}>
                  <IconReset />
                </ToolButton>
                {!full && (
                  <>
                    <span aria-hidden className="mx-1 h-5 w-px shrink-0 bg-line" />
                    <ToolButton label="Vollbild" onClick={() => setFull(true)}>
                      <IconExpand />
                    </ToolButton>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
