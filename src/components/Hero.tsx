"use client";

import React, { useState } from "react";
import { ArrowDown, Check, Copy, Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { KineticLine } from "@/components/KineticText";

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mailto if clipboard access is blocked
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="relative hairline-b">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span className="font-mono-tabular tracking-wide text-[var(--fg)]">
              {PROFILE.availability}
            </span>
          </div>

          <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
            GRID 12 · SWISS EDITION
          </span>
        </div>

        <h1 className="max-w-5xl text-[clamp(2.75rem,7.2vw,6.25rem)] font-semibold leading-[0.94] tracking-[-0.04em]">
          <KineticLine delay={0.04}>Frontend &amp;</KineticLine>
          <KineticLine delay={0.14} className="text-[var(--accent)]">
            Creative Developer
          </KineticLine>
        </h1>

        <div className="mt-12 grid grid-cols-1 gap-10 hairline-t pt-8 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {PROFILE.introStatement}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-fg)] transition-transform hover:-translate-y-0.5"
              >
                Selected Work
                <ArrowDown className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.cvPdfPath}
                download="Fernando-Belloza-CV.pdf"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 border border-[var(--border)] px-4 py-3 text-xs font-medium uppercase tracking-[0.1em] text-[var(--muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span className="text-[var(--accent)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 border border-[var(--border)] bg-[var(--surface)] lg:col-span-7">
            <div className="hairline-b border-r border-[var(--border)] p-5 sm:p-6">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                01 / Location
              </p>
              <p className="mt-2 text-sm font-medium sm:text-base">
                Potsdam &amp; Berlin, DE
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">Remote-ready across EU</p>
            </div>

            <div className="hairline-b p-5 sm:p-6">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                02 / Education
              </p>
              <p className="mt-2 text-sm font-medium sm:text-base">
                BSc Software Engineering
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                UE Potsdam · GPA 89.06/100
              </p>
            </div>

            <div className="border-r border-[var(--border)] p-5 sm:p-6">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                03 / Craft Focus
              </p>
              <p className="mt-2 text-sm font-medium sm:text-base">
                UI Architecture &amp; Motion
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                React, Next.js, Design Systems
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                04 / Languages
              </p>
              <p className="mt-2 text-sm font-medium sm:text-base">
                EN · FIL · DE (B1)
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Teaching &amp; stakeholder comms
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
