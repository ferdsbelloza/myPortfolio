"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECTS,
  ProjectCaseStudy,
  WORK_CATEGORIES,
  WorkCategory,
} from "@/data/portfolio";
import { KineticReveal } from "@/components/KineticText";

interface WorkIndexProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function WorkIndex({ onSelectProject }: WorkIndexProps) {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [hoveredProject, setHoveredProject] = useState<ProjectCaseStudy | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.5 });
  const smoothY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.5 });

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    rawX.set(e.clientX + 24);
    rawY.set(e.clientY - 90);
  };

  return (
    <section
      id="work"
      className="relative hairline-b"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHoveredProject(null)}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <KineticReveal>
          <div className="flex flex-col justify-between gap-6 pb-8 hairline-b md:flex-row md:items-end">
            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                01 / Selected Work Index
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Case Studies &amp; Craft Labs
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5 border border-[var(--border)] bg-[var(--surface)] p-1"
            >
              {WORK_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                      isActive ? "text-[var(--accent-fg)]" : "text-[var(--muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-[var(--accent)]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </KineticReveal>

        {/* Table Header */}
        <div className="hidden grid-cols-12 gap-4 py-3 text-[11px] font-mono-tabular uppercase tracking-[0.14em] text-[var(--muted)] hairline-b md:grid">
          <div className="col-span-1">No.</div>
          <div className="col-span-4">Project</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-3">Core Stack</div>
          <div className="col-span-1">Year</div>
          <div className="col-span-1 text-right">Inspect</div>
        </div>

        {/* Project Rows */}
        <div className="divide-y divide-[var(--border)]">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.button
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                type="button"
                onClick={() => onSelectProject(project)}
                onMouseEnter={() => setHoveredProject(project)}
                onFocus={() => setHoveredProject(project)}
                onBlur={() => setHoveredProject(null)}
                className="group grid w-full grid-cols-1 gap-3 py-6 text-left transition-colors hover:bg-[var(--surface)]/75 md:grid-cols-12 md:items-center md:gap-4 md:px-2"
              >
                <div className="font-mono-tabular text-xs text-[var(--muted)] transition-colors group-hover:text-[var(--accent)] md:col-span-1">
                  {project.index}
                </div>

                <div className="md:col-span-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-semibold tracking-tight transition-transform duration-200 group-hover:translate-x-1 sm:text-2xl">
                      {project.title}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {project.clientOrContext}
                  </p>
                </div>

                <div className="md:col-span-2">
                  <span className="inline-flex border border-[var(--border)] px-2.5 py-1 font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--fg)]">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 md:col-span-3">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] text-[var(--muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="font-mono-tabular text-xs text-[var(--muted)] md:col-span-1">
                  {project.year}
                </div>

                <div className="flex items-center justify-end gap-1 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] md:col-span-1">
                  <span className="md:hidden">Open Case Study</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-6 font-mono-tabular text-xs text-[var(--muted)]">
          TIP — Select any row to slide open its case study drawer and test the live interactive mini-demo.
        </p>
      </div>

      {/* Floating Swiss Hover Preview (Desktop Pointer Only) */}
      <AnimatePresence>
        {hoveredProject && (
          <motion.div
            key={hoveredProject.id}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            style={{
              left: smoothX,
              top: smoothY,
              backgroundColor: hoveredProject.previewPalette.bg,
              color: hoveredProject.previewPalette.fg,
            }}
            className="pointer-events-none fixed z-30 hidden w-72 border border-[var(--border-strong)] p-4 shadow-2xl lg:block"
          >
            <div className="flex items-center justify-between border-b border-current/20 pb-2">
              <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] opacity-80">
                {hoveredProject.previewPalette.wireframeTag}
              </span>
              <span
                className="h-2.5 w-2.5"
                style={{ backgroundColor: hoveredProject.previewPalette.accent }}
              />
            </div>

            {/* Minimal Swiss Wireframe Artwork */}
            <div className="my-4 space-y-2 border border-current/20 p-3">
              <div className="flex items-center justify-between">
                <div className="h-2 w-16 bg-current opacity-80" />
                <div
                  className="h-2 w-8"
                  style={{ backgroundColor: hoveredProject.previewPalette.accent }}
                />
              </div>
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                <div className="col-span-2 h-10 border border-current/25 bg-current/10" />
                <div
                  className="col-span-1 h-10"
                  style={{ backgroundColor: hoveredProject.previewPalette.accent }}
                />
              </div>
              <div className="h-2 w-3/4 bg-current opacity-35" />
            </div>

            <div className="flex items-center justify-between font-mono-tabular text-[10px] tracking-[0.12em]">
              <span className="opacity-85">{hoveredProject.previewPalette.label}</span>
              <span>OPEN →</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
