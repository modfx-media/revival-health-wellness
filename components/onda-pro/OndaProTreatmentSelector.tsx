"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import {
  TREATMENT_AREAS,
  type TreatmentView,
} from "@/components/onda-pro/content";

const FRONT_HOTSPOTS: Record<string, { x: number; y: number }> = {
  submental: { x: 140, y: 78 },
  arms: { x: 78, y: 168 },
  abdomen: { x: 140, y: 214 },
  flanks: { x: 176, y: 214 },
  thighs: { x: 124, y: 318 },
};

const BACK_HOTSPOTS: Record<string, { x: number; y: number }> = {
  braline: { x: 140, y: 168 },
  buttocks: { x: 140, y: 268 },
  "posterior-thighs": { x: 124, y: 338 },
};

function BodySilhouette({ view }: { view: TreatmentView }) {
  return (
    <svg
      viewBox="0 0 280 520"
      className="h-auto w-full max-w-[280px]"
      aria-hidden
    >
      <defs>
        <linearGradient id="onda-body-fill" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#1e1e1e" />
          <stop offset="100%" stopColor="#0f0f0f" />
        </linearGradient>
      </defs>
      <ellipse cx="140" cy="46" rx="28" ry="32" fill="url(#onda-body-fill)" stroke="#c9a96e" strokeWidth="1.4" />
      <path
        d="M112 78 C108 92 104 104 96 118 C78 128 62 150 58 186 C54 214 62 228 74 236 L86 232 C90 268 92 292 90 328 C88 368 86 404 92 456 C96 486 108 500 122 504 L132 500 C134 456 136 412 138 372 L142 372 C144 412 146 456 148 500 L158 504 C172 500 184 486 188 456 C194 404 192 368 190 328 C188 292 190 268 194 232 L206 236 C218 228 226 214 222 186 C218 150 202 128 184 118 C176 104 172 92 168 78 Z"
        fill="url(#onda-body-fill)"
        stroke="#c9a96e"
        strokeWidth="1.4"
      />
      {view === "front" ? (
        <>
          <path d="M140 92 L140 250" stroke="#c9a96e" strokeOpacity="0.28" />
          <path d="M118 168 Q140 180 162 168" stroke="#c9a96e" strokeOpacity="0.28" fill="none" />
        </>
      ) : (
        <>
          <path d="M140 92 L140 250" stroke="#c9a96e" strokeOpacity="0.28" />
          <path d="M112 168 Q140 156 168 168" stroke="#c9a96e" strokeOpacity="0.28" fill="none" />
        </>
      )}
    </svg>
  );
}

export default function OndaProTreatmentSelector() {
  const [view, setView] = useState<TreatmentView>("front");
  const areas = TREATMENT_AREAS[view];
  const [selectedId, setSelectedId] = useState<string>(areas[0].id);

  const selected = useMemo(
    () => areas.find((area) => area.id === selectedId) ?? areas[0],
    [areas, selectedId],
  );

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
      className="relative overflow-hidden bg-revival-warm-white py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-tagline text-[0.68rem] text-revival-gold">
            Treatment areas
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.12] text-revival-dark sm:text-4xl lg:text-[2.85rem]">
            Explore the areas your provider may evaluate
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-revival-charcoal/75 sm:text-lg">
            Use the front and back views to review commonly discussed zones.
            Inclusion on this diagram is not a promise that every area is
            appropriate for every patient.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Body view"
            className="inline-flex rounded-full border border-revival-gold/25 bg-white p-1 shadow-sm"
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
                  className={`rounded-full px-6 py-2.5 text-sm capitalize transition-colors ${
                    selectedView
                      ? "bg-revival-dark text-revival-gold"
                      : "text-revival-charcoal/70 hover:text-revival-dark"
                  }`}
                >
                  {option} view
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="onda-treatment-panel"
          role="tabpanel"
          aria-labelledby={`onda-view-${view}`}
          className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
        >
          <div className="relative mx-auto flex w-full max-w-sm justify-center rounded-[2rem] border border-revival-gold/20 bg-revival-dark px-6 py-8 shadow-[0_30px_80px_-40px_rgba(15,15,15,0.7)]">
            <div className="relative w-full max-w-[280px]">
              <BodySilhouette view={view} />
              {areas.map((area) => {
                const point = hotspots[area.id];
                const active = selected.id === area.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    aria-label={area.label}
                    aria-pressed={active}
                    onClick={() => setSelectedId(area.id)}
                    className={`absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all ${
                      active
                        ? "border-revival-gold bg-revival-gold shadow-[0_0_0_6px_rgba(201,169,110,0.22)]"
                        : "border-revival-gold/70 bg-revival-dark/80 hover:bg-revival-gold/40"
                    }`}
                    style={{
                      left: `${(point.x / 280) * 100}%`,
                      top: `${(point.y / 520) * 100}%`,
                    }}
                  >
                    <span className="sr-only">{area.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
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
                    className={`rounded-2xl border px-5 py-4 text-left transition-all ${
                      active
                        ? "border-revival-gold bg-revival-dark text-white shadow-lg"
                        : "border-revival-gold/15 bg-white text-revival-dark hover:border-revival-gold/40"
                    }`}
                  >
                    <span className="font-heading text-lg">{area.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-[1.6rem] border border-revival-gold/20 bg-white p-6 sm:p-8">
              <p className="text-tagline text-[0.62rem] text-revival-gold">
                Selected area
              </p>
              <h3 className="mt-3 font-heading text-2xl text-revival-dark">
                {selected.label}
              </h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-revival-charcoal/78 sm:text-base">
                {selected.summary}
              </p>
              <p className="mt-4 text-sm font-light leading-relaxed text-revival-charcoal/65">
                Providers select handpieces and parameters based on individual
                anatomy, clinical suitability, and applicable U.S. labeling.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
