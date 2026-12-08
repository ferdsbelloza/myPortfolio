"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Eye, RotateCcw, SlidersHorizontal } from "lucide-react";
import { DemoKind } from "@/data/portfolio";

export function ProjectDemoSwitcher({ kind }: { kind: DemoKind }) {
  switch (kind) {
    case "merrymeals-flow":
      return <MerryMealsFlowDemo />;
    case "kw-before-after":
      return <KellerWilliamsBeforeAfterDemo />;
    case "swiss-token-lab":
      return <SwissTokenLabDemo />;
    case "spring-physics-tuner":
      return <SpringPhysicsTunerDemo />;
  }
}

/* 1. MerryMeals Interactive Flow & Accessibility Contrast Switcher */
function MerryMealsFlowDemo() {
  const [diet, setDiet] = useState<"Standard" | "Low-Sodium" | "Soft-Textured">("Standard");
  const [highContrast, setHighContrast] = useState(false);
  const [dispatched, setDispatched] = useState(false);

  const meals = {
    Standard: "Herb Roasted Chicken & Quinoa Bowl",
    "Low-Sodium": "Steamed Salmon, Sweet Potato & Greens (<250mg Na)",
    "Soft-Textured": "Puréed Pumpkin Velouté & Tender Fish Mash",
  };

  return (
    <div
      className={`border p-4 transition-colors sm:p-5 ${
        highContrast
          ? "border-[#FFD400] bg-[#000000] text-[#FFFFFF]"
          : "border-[var(--border)] bg-[var(--bg)] text-[var(--fg)]"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-current/15">
        <div>
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] opacity-70">
            Interactive Demo · Meal Request Flow
          </p>
          <p className="mt-0.5 text-sm font-semibold">
            Caregiver &amp; Member Dispatch Prototype
          </p>
        </div>

        <button
          type="button"
          onClick={() => setHighContrast((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold ${
            highContrast
              ? "border-[#FFD400] bg-[#FFD400] text-[#000000]"
              : "border-[var(--border-strong)] bg-[var(--surface)]"
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          {highContrast ? "AAA Contrast: ON" : "Test AAA Contrast"}
        </button>
      </div>

      <div className="mt-4">
        <p className="font-mono-tabular text-[11px] uppercase tracking-wider opacity-75">
          1. Select Dietary Profile
        </p>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {(["Standard", "Low-Sodium", "Soft-Textured"] as const).map((option) => {
            const active = diet === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setDiet(option);
                  setDispatched(false);
                }}
                className={`border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                  active
                    ? highContrast
                      ? "border-[#FFD400] bg-[#FFD400] text-[#000000]"
                      : "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                    : "border-current/20 hover:border-current/50"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-col justify-between gap-4 border border-current/20 p-3.5 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono-tabular text-[10px] uppercase tracking-wider opacity-70">
            Assigned Daily Menu
          </p>
          <p className="mt-1 text-sm font-medium">{meals[diet]}</p>
        </div>

        <button
          type="button"
          onClick={() => setDispatched(true)}
          className={`inline-flex shrink-0 items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider ${
            dispatched
              ? "bg-emerald-600 text-white"
              : highContrast
                ? "bg-[#FFD400] text-[#000000]"
                : "bg-[var(--accent)] text-[var(--accent-fg)]"
          }`}
        >
          {dispatched ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Scheduled 11:30
            </>
          ) : (
            "Confirm Delivery"
          )}
        </button>
      </div>
    </div>
  );
}

/* 2. Keller Williams Before/After Comparison Slider */
function KellerWilliamsBeforeAfterDemo() {
  const [split, setSplit] = useState(55);

  return (
    <div className="border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 hairline-b">
        <div>
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            Interactive Demo · Before / After Redesign
          </p>
          <p className="mt-0.5 text-sm font-semibold">
            Texas Listing Hierarchy Comparison ({split}% After)
          </p>
        </div>
        <span className="font-mono-tabular text-[11px] text-[var(--muted)]">
          DRAG SLIDER
        </span>
      </div>

      <div className="relative mt-4 h-52 overflow-hidden border border-[var(--border-strong)] select-none">
        {/* BEFORE Layer (Cluttered Legacy Card) */}
        <div className="absolute inset-0 flex flex-col justify-between bg-[#E2DDD5] p-4 text-[#3A3733]">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest opacity-70">
            <span>Legacy MLS Dump</span>
            <span>ID #882910-TX-PROP</span>
          </div>
          <div className="space-y-1.5 text-xs leading-tight opacity-85">
            <p className="font-serif text-base font-bold underline">
              GREAT HOME 4 SALE IN SAN ANTONIO TX MUST SEE!!
            </p>
            <p>
              3bd/2ba approx 1940sqft built 2018 HOA $45/mo tax rate 2.18% call agent office for disclosures &amp; financing terms...
            </p>
          </div>
          <div className="flex gap-2 text-[10px]">
            <span className="border border-current/40 px-2 py-1">INFO PDF</span>
            <span className="border border-current/40 px-2 py-1">EMAIL OFFICE</span>
          </div>
        </div>

        {/* AFTER Layer (Clean Editorial Card) */}
        <div
          className="absolute inset-0 flex flex-col justify-between bg-[var(--surface)] p-4 text-[var(--fg)]"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
              After · Editorial Hierarchy
            </span>
            <span className="font-mono-tabular text-[11px] text-[var(--muted)]">
              SAN ANTONIO, TX
            </span>
          </div>

          <div className="grid grid-cols-3 items-end gap-3 border-y border-[var(--border)] py-3">
            <div className="col-span-2">
              <p className="text-base font-semibold tracking-tight">
                Alamo Heights Modern Residence
              </p>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                3 Bed · 2 Bath · 1,940 sq ft · Buyer Guide Included
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono-tabular text-base font-semibold text-[var(--accent)]">
                $425,000
              </p>
              <p className="font-mono-tabular text-[10px] text-[var(--muted)]">
                Est. $2,210/mo
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[var(--muted)]">
              Includes Texas Closing Checklist
            </span>
            <span className="bg-[var(--accent)] px-3 py-1.5 font-mono-tabular text-[11px] font-semibold text-[var(--accent-fg)]">
              BOOK TOUR →
            </span>
          </div>
        </div>

        {/* Divider Line */}
        <div
          className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-[var(--accent)]"
          style={{ left: `${split}%` }}
        />
      </div>

      <input
        type="range"
        min={10}
        max={90}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Compare before and after listing design"
        className="mt-3 w-full accent-[var(--accent)]"
      />
    </div>
  );
}

/* 3. Swiss Token & Grid Lab Demo */
function SwissTokenLabDemo() {
  const [ratio, setRatio] = useState<1.2 | 1.25 | 1.333>(1.25);
  const [showGrid, setShowGrid] = useState(true);

  const basePx = 14;
  const h3 = Math.round(basePx * ratio * ratio);
  const h2 = Math.round(basePx * ratio * ratio * ratio);

  return (
    <div className="border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 hairline-b">
        <div>
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            Interactive Demo · Token &amp; Scale Lab
          </p>
          <p className="mt-0.5 text-sm font-semibold">
            Modular Type Ratio &amp; 8px Baseline Grid
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            className="border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 font-mono-tabular text-[11px] hover:border-[var(--accent)]"
          >
            GRID: {showGrid ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {([
          { label: "1.20 Minor 3rd", val: 1.2 },
          { label: "1.25 Major 3rd", val: 1.25 },
          { label: "1.333 Perfect 4th", val: 1.333 },
        ] as const).map((item) => (
          <button
            key={item.val}
            type="button"
            onClick={() => setRatio(item.val)}
            className={`border px-3 py-1.5 font-mono-tabular text-xs transition-colors ${
              ratio === item.val
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        className={`relative mt-4 border border-[var(--border)] bg-[var(--surface)] p-4 ${
          showGrid ? "swiss-grid-bg" : ""
        }`}
      >
        <p className="font-mono-tabular text-[11px] text-[var(--accent)]">
          SCALE {ratio} · H2={h2}px · H3={h3}px · BODY={basePx}px
        </p>
        <p
          style={{ fontSize: `${h2}px`, lineHeight: 1.08 }}
          className="mt-2 font-semibold tracking-tight"
        >
          Clarity through grid discipline.
        </p>
        <p
          style={{ fontSize: `${h3}px`, lineHeight: 1.25 }}
          className="mt-1 font-medium text-[var(--muted)]"
        >
          Electric Cobalt contrast ratio: 7.2:1 (AA+ / AAA Large)
        </p>
      </div>
    </div>
  );
}

/* 4. Spring Physics Tuner Demo */
function SpringPhysicsTunerDemo() {
  const [stiffness, setStiffness] = useState(340);
  const [damping, setDamping] = useState(30);
  const [mass, setMass] = useState(0.9);
  const [toggled, setToggled] = useState(false);

  return (
    <div className="border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 hairline-b">
        <div>
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            Interactive Demo · Spring Physics Tuner
          </p>
          <p className="mt-0.5 text-sm font-semibold">
            Calibrate Framer Motion Drawer Feel
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setStiffness(340);
            setDamping(30);
            setMass(0.9);
          }}
          className="inline-flex items-center gap-1 border border-[var(--border)] px-2.5 py-1 font-mono-tabular text-[11px] text-[var(--muted)] hover:text-[var(--fg)]"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="block text-xs">
          <span className="font-mono-tabular flex justify-between text-[var(--muted)]">
            <span>STIFFNESS</span>
            <span className="text-[var(--fg)]">{stiffness}</span>
          </span>
          <input
            type="range"
            min={120}
            max={500}
            value={stiffness}
            onChange={(e) => setStiffness(Number(e.target.value))}
            className="mt-1.5 w-full accent-[var(--accent)]"
          />
        </label>

        <label className="block text-xs">
          <span className="font-mono-tabular flex justify-between text-[var(--muted)]">
            <span>DAMPING</span>
            <span className="text-[var(--fg)]">{damping}</span>
          </span>
          <input
            type="range"
            min={10}
            max={48}
            value={damping}
            onChange={(e) => setDamping(Number(e.target.value))}
            className="mt-1.5 w-full accent-[var(--accent)]"
          />
        </label>

        <label className="block text-xs">
          <span className="font-mono-tabular flex justify-between text-[var(--muted)]">
            <span>MASS</span>
            <span className="text-[var(--fg)]">{mass.toFixed(1)}</span>
          </span>
          <input
            type="range"
            min={0.5}
            max={2.0}
            step={0.1}
            value={mass}
            onChange={(e) => setMass(Number(e.target.value))}
            className="mt-1.5 w-full accent-[var(--accent)]"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-col gap-3 border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative h-12 flex-1 overflow-hidden border border-[var(--border)] bg-[var(--bg)] p-1.5">
          <motion.div
            animate={{ x: toggled ? "calc(100% - 110px)" : "0%" }}
            transition={{ type: "spring", stiffness, damping, mass }}
            style={{ width: 110 }}
            className="flex h-full items-center justify-center bg-[var(--accent)] font-mono-tabular text-[11px] font-semibold text-[var(--accent-fg)]"
          >
            SPRING CARD
          </motion.div>
        </div>

        <button
          type="button"
          onClick={() => setToggled((prev) => !prev)}
          className="inline-flex shrink-0 items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Trigger Spring
        </button>
      </div>
    </div>
  );
}
