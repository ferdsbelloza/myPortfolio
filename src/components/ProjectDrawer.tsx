"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { PROJECTS, ProjectCaseStudy } from "@/data/portfolio";
import { ProjectDemoSwitcher } from "@/components/demos/ProjectDemos";

interface ProjectDrawerProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function ProjectDrawer({
  project,
  onClose,
  onSelectProject,
}: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx > 0 ? PROJECTS[currentIdx - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    currentIdx >= 0 && currentIdx < PROJECTS.length - 1
      ? PROJECTS[currentIdx + 1]
      : PROJECTS[0];

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          {/* Spring Slide-Over Panel */}
          <motion.aside
            key={project.id}
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36, mass: 0.85 }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            {/* Top Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 hairline-b sm:px-8">
              <div className="flex items-center gap-3 font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                <span className="text-[var(--accent)]">{project.index}</span>
                <span>/</span>
                <span>{project.category}</span>
                <span>/</span>
                <span>{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex items-center gap-1.5 border border-[var(--border)] px-3 py-1.5 font-mono-tabular text-xs uppercase tracking-wider transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>ESC</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-8 sm:px-8">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                {project.clientOrContext}
              </p>

              <h3
                id="drawer-project-title"
                className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
              >
                {project.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
                {project.summary}
              </p>

              {/* Metadata Grid */}
              <div className="mt-6 grid grid-cols-1 gap-4 border border-[var(--border)] bg-[var(--bg)] p-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    Role
                  </p>
                  <p className="mt-1 text-sm font-medium">{project.role}</p>
                </div>
                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    Stack
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Mini-Demo */}
              <div className="mt-8">
                <ProjectDemoSwitcher kind={project.demoKind} />
              </div>

              {/* Challenge & Solution */}
              <div className="mt-8 grid grid-cols-1 gap-6 hairline-t pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                    01 / Challenge
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                    02 / Solution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Craft Highlights */}
              <div className="mt-8 hairline-t pt-6">
                <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  Craft Highlights
                </p>
                <ul className="mt-3 space-y-2.5">
                  {project.craftHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Prev / Next Switcher */}
            <div className="flex items-center justify-between px-5 py-4 hairline-t bg-[var(--bg)] sm:px-8">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{prevProject.title}</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] transition-opacity hover:opacity-80"
              >
                <span>{nextProject.title}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
