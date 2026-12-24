"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  TREATMENT_AREAS,
  type TreatmentView,
} from "@/components/onda-pro/content";
import { GoldItalic, OndaEyebrow, OndaHeading } from "@/components/onda-pro/editorial";
import OndaProBodySilhouette from "@/components/onda-pro/OndaProBodySilhouette";
import { ZENOTI } from "@/lib/content/home";

const FRONT_HOTSPOTS: Record<
  string,
  { x: number; y: number; labelSide: "left" | "right" }
> = {
  submental: { x: 50, y: 16.8, labelSide: "right" },
  arms: { x: 28.6, y: 30.4, labelSide: "left" },
  abdomen: { x: 50, y: 36.4, labelSide: "right" },
  flanks: { x: 64.8, y: 33.8, labelSide: "right" },
  thighs: { x: 42.6, y: 56.5, labelSide: "left" },
};

const BACK_HOTSPOTS: Record<
  string,
  { x: number; y: number; labelSide: "left" | "right" }
> = {
  braline: { x: 50, y: 27.2, labelSide: "right" },
  buttocks: { x: 55.2, y: 45.8, labelSide: "right" },
  "posterior-thighs": { x: 43.2, y: 57.2, labelSide: "left" },
};

export default function OndaProTreatmentSelector() {
  const [view, setView] = useState<TreatmentView>("front");
  const areas = TREATMENT_AREAS[view];
  const [selectedId, setSelectedId] = useState<string>(areas[0].id);

  const selected = useMemo(
    () => areas.find((area) => area.id === selectedId) ?? areas[0],
    [areas, selectedId],
  );

  const selectedIndex = areas.findIndex((area) => area.id === selected.id);
  const hotspots = view === "front" ? FRONT_HOTSPOTS : BACK_HOTSPOTS;

  const switchView = (next: TreatmentView) => {
    setView(next);
    setSelectedId(TREATMENT_AREAS[next][0].id);
  };

  const moveSelection = (direction: 1 | -1) => {
    const index = areas.findIndex((area) => area.id === selected.id);
    const next = (index + direction + areas.length) % areas.length;
    setSelectedId(areas[next].id);
  };

  const onAreaKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      moveSelection(1);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      moveSelection(-1);
    }
  };

  return (
    <section
      id="treatment-areas"
      className="relative overflow-clip bg-revival-cream py-14 sm:py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span
          aria-hidden
          className="absolute -left-24 top-8 h-[26rem] w-[26rem] rounded-full bg-revival-gold/15 blur-[140px]"
        />
        <span
          aria-hidden
          className="absolute -right-20 bottom-10 h-[22rem] w-[22rem] rounded-full bg-revival-gold/10 blur-[140px]"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6">
            <OndaEyebrow>Treatment areas</OndaEyebrow>
          </div>
          <OndaHeading className="text-center">
            Explore the areas that can be treated with{" "}
            <GoldItalic>ONDA Pro</GoldItalic>
          </OndaHeading>
          <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-revival-charcoal/80 sm:text-lg">
            Switch between front and back views to explore commonly treated
            areas.
          </p>
        </div>

        <div
          id="onda-treatment-panel"
          role="tabpanel"
          aria-labelledby={`onda-view-${view}`}
          className="mt-12 grid items-stretch gap-8 lg:grid-cols-[minmax(340px,420px)_minmax(0,1fr)] lg:gap-10"
        >
          <div className="relative mx-auto flex w-full max-w-[420px] flex-col overflow-hidden rounded-[1.75rem] border border-revival-gold/30 bg-revival-dark shadow-[0_30px_70px_-20px_rgba(0,0,0,0.35)] lg:max-w-none">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_28%,rgba(201,169,110,0.24),transparent_58%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-3 rounded-[1.4rem] border border-revival-gold/15"
            />

            <div className="relative z-10 flex justify-center px-4 pb-1 pt-6 sm:px-6">
              <div
                role="tablist"
                aria-label="Body view"
                className="inline-flex rounded-full border border-revival-gold/30 bg-white/[0.06] p-1 backdrop-blur"
              >
                {(["front", "back"] as const).map((option) => {
                  const selectedView = view === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      id={`onda-view-${option}`}
                      aria-selected={selectedView}
                      aria-controls="onda-treatment-panel"
                      tabIndex={selectedView ? 0 : -1}
                      onClick={() => switchView(option)}
                      onKeyDown={(event) => {
                        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                          event.preventDefault();
                          switchView(option === "front" ? "back" : "front");
                        }
                      }}
                      className={`rounded-full px-5 py-2 text-sm capitalize transition-colors ${
                        selectedView
                          ? "bg-revival-gold text-revival-dark"
                          : "text-revival-cream/70 hover:text-revival-gold"
                      }`}
                    >
                      {option === "front" ? "Front View" : "Back View"}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative mx-auto flex w-full flex-1 items-center justify-center px-5 pb-7 pt-2 sm:px-7">
              <div className="relative w-full max-w-[250px]">
                <OndaProBodySilhouette view={view} />
                {areas.map((area, index) => {
                  const point = hotspots[area.id];
                  const active = selected.id === area.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      aria-label={area.label}
                      aria-pressed={active}
                      onClick={() => setSelectedId(area.id)}
                      className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        left: `${point.x}%`,
                        top: `${point.y}%`,
                      }}
                    >
                      <span
                        className={`pointer-events-none absolute top-1/2 z-20 -translate-y-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold shadow-lg backdrop-blur transition-all ${
                          point.labelSide === "left"
                            ? "right-[calc(100%+8px)]"
                            : "left-[calc(100%+8px)]"
                        } ${
                          active
                            ? "bg-revival-gold text-revival-dark opacity-100"
                            : "bg-white/95 text-revival-dark opacity-0"
                        }`}
                      >
                        {area.label}
                      </span>
                      <span className="relative flex h-7 w-7 items-center justify-center">
                        <motion.span
                          className="absolute inset-0 rounded-full bg-revival-gold/55 motion-reduce:hidden"
                          animate={{ scale: [1, 1.9, 1], opacity: [0.7, 0, 0.7] }}
                          transition={{
                            duration: 2.1,
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: index * 0.28,
                          }}
                        />
                        <span
                          className={`relative rounded-full border-2 border-white shadow-[0_0_14px_3px_rgba(201,169,110,0.8)] transition-all duration-300 ${
                            active
                              ? "h-5 w-5 bg-revival-gold"
                              : "h-3.5 w-3.5 bg-revival-gold"
                          }`}
                        >
                          <span className="absolute inset-[3px] rounded-full bg-white/90" />
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex h-full flex-col">
            <div
              role="listbox"
              aria-label={`${view} treatment areas`}
              className="grid gap-3 sm:grid-cols-2"
            >
              {areas.map((area) => {
                const active = selected.id === area.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => setSelectedId(area.id)}
                    onKeyDown={onAreaKeyDown}
                    className={`rounded-full border px-5 py-3.5 text-left transition-all duration-300 ${
                      active
                        ? "border-revival-gold bg-revival-dark text-revival-gold shadow-[0_12px_30px_-16px_rgba(15,15,15,0.55)]"
                        : "border-revival-gold/20 bg-white text-revival-dark hover:border-revival-gold/50"
                    }`}
                  >
                    <span className="font-heading text-base sm:text-lg">
                      {area.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-1 flex-col rounded-[1.75rem] border border-revival-gold/15 bg-white p-7 shadow-sm sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-revival-gold">
                  Selected area
                </p>
                <span
                  aria-hidden
                  className="font-heading text-3xl italic leading-none text-revival-gold/50"
                >
                  {String(selectedIndex + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-3 font-heading text-2xl text-revival-dark sm:text-3xl">
                {selected.label}
              </h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-revival-charcoal/80 sm:text-base sm:leading-[1.75]">
                {selected.summary}
              </p>
              <p className="mt-4 text-sm font-light leading-relaxed text-revival-charcoal/65">
                Providers select handpieces and parameters based on individual
                anatomy, comfort, and clinical suitability.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Contour and tissue quality in this zone",
                  "Skin quality and cellulite appearance",
                  "Handpiece fit for this area",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-light leading-relaxed text-revival-charcoal/80"
                  >
                    <span
                      aria-hidden
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-revival-gold"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-revival-gold/80">
                  {view} view
                </p>
                <a
                  href={ZENOTI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-revival-gold px-5 py-2.5 text-sm font-medium text-revival-dark transition-transform duration-200 hover:scale-[1.03] hover:bg-revival-gold-light"
                >
                  Discuss this area
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-xs font-light leading-relaxed text-revival-charcoal/50">
          Treatment suitability varies by patient and is confirmed during your
          consultation.
        </p>
      </div>
    </section>
  );
}
