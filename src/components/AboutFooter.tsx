"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { KineticReveal } from "@/components/KineticText";

export function AboutFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="bg-[var(--bg)]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <KineticReveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                03 / About &amp; Contact
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
                Let&apos;s build clear, reliable interfaces together.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)]">
                {PROFILE.aboutNarrative}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-5">
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Direct Contact
                </p>
                <p className="mt-2 text-lg font-semibold tracking-tight break-all">
                  {PROFILE.email}
                </p>
                <p className="mt-1 font-mono-tabular text-xs text-[var(--muted)]">
                  {PROFILE.phone} · {PROFILE.location}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-fg)] transition-opacity hover:opacity-90"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Email Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Email
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.cvPdfPath}
                  download="Fernando-Belloza-CV.pdf"
                  className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  CV PDF
                </a>
              </div>

              <div className="flex flex-wrap gap-5 pt-4 hairline-t text-xs font-medium uppercase tracking-[0.12em]">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1 text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  Mailto
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </KineticReveal>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 pt-6 hairline-t font-mono-tabular text-xs text-[var(--muted)]">
          <span>© 2026 {PROFILE.name}</span>
          <span>NEXT.JS · TYPESCRIPT · TAILWIND · FRAMER MOTION</span>
        </div>
      </div>
    </footer>
  );
}
