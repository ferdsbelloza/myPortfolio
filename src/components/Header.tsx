"use client";

import React from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

export function Header() {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <header className="sticky top-0 z-40 hairline-b bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 text-sm font-medium tracking-tight"
        >
          <span className="font-mono-tabular inline-flex items-center border border-[var(--border-strong)] px-2 py-0.5 text-xs tracking-wider transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
            {PROFILE.shortMark}
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        <nav
          aria-label="Primary"
          className="flex items-center gap-5 text-xs uppercase tracking-[0.12em] text-[var(--muted)] sm:gap-7"
        >
          <a href="#work" className="transition-colors hover:text-[var(--fg)]">
            Work
          </a>
          <a href="#experience" className="transition-colors hover:text-[var(--fg)]">
            CV
          </a>
          <a href="#contact" className="transition-colors hover:text-[var(--fg)]">
            Contact
          </a>
          <a
            href={PROFILE.cvPdfPath}
            download="Fernando-Belloza-CV.pdf"
            className="hidden items-center gap-1 font-medium text-[var(--accent)] transition-opacity hover:opacity-80 md:inline-flex"
          >
            PDF
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={mounted && theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="inline-flex h-9 items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium tracking-wide transition-colors hover:border-[var(--accent)]"
        >
          {mounted && theme === "dark" ? (
            <>
              <Sun className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span className="font-mono-tabular hidden sm:inline">LIGHT</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span className="font-mono-tabular hidden sm:inline">DARK</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
