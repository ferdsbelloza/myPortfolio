"use client";

import React from "react";
import { Download } from "lucide-react";
import { EDUCATION, EXPERIENCE, PROFILE, SKILLS_MATRIX } from "@/data/portfolio";
import { KineticReveal } from "@/components/KineticText";

export function ExperienceSection() {
  return (
    <section id="experience" className="hairline-b">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky Summary Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <KineticReveal>
                <p className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                  02 / Curriculum Vitae
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                  Experience &amp; Academic Track
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                  Combining hands-on web development, beginner-friendly coding instruction, and software engineering fundamentals in Potsdam.
                </p>

                <a
                  href={PROFILE.cvPdfPath}
                  download="Fernando-Belloza-CV.pdf"
                  className="mt-6 inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-fg)] transition-transform hover:-translate-y-0.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Full CV (PDF)
                </a>
              </KineticReveal>

              {/* Education */}
              <div className="mt-10 border border-[var(--border)] bg-[var(--surface)]">
                <div className="px-5 py-3 hairline-b">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    Education
                  </p>
                </div>
                <div className="divide-y divide-[var(--border)]">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="p-5">
                      <p className="font-mono-tabular text-[11px] text-[var(--accent)]">
                        {edu.period}
                      </p>
                      <p className="mt-1 text-sm font-semibold">{edu.degree}</p>
                      <p className="mt-1 text-xs text-[var(--muted)]">{edu.institution}</p>
                      <p className="mt-2 font-mono-tabular text-xs font-medium">
                        {edu.metric}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Chronological Experience & Skills Matrix */}
          <div className="lg:col-span-8">
            <KineticReveal>
              <div className="pb-3 hairline-b">
                <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  Work &amp; Leadership History
                </p>
              </div>
            </KineticReveal>

            <div className="divide-y divide-[var(--border)]">
              {EXPERIENCE.map((item, idx) => (
                <KineticReveal key={item.role + item.period} delay={idx * 0.04}>
                  <article className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <p className="font-mono-tabular text-xs text-[var(--accent)]">
                        {item.period}
                      </p>
                      <p className="mt-1 text-xs text-[var(--muted)]">{item.location}</p>
                    </div>

                    <div className="sm:col-span-8">
                      <h3 className="text-lg font-semibold tracking-tight">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-[var(--muted)]">
                        {item.organization}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                        {item.highlight}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono-tabular text-[11px] text-[var(--fg)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </KineticReveal>
              ))}
            </div>

            {/* Technical Stack & Certifications */}
            <div className="mt-12">
              <p className="pb-3 font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--muted)] hairline-b">
                Technical Stack &amp; Credentials
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SKILLS_MATRIX.map((group) => (
                  <div
                    key={group.group}
                    className="border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                      {group.group}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
