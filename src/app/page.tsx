"use client";

import React, { useState } from "react";
import { ProjectCaseStudy } from "@/data/portfolio";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WorkIndex } from "@/components/WorkIndex";
import { ExperienceSection } from "@/components/ExperienceSection";
import { AboutFooter } from "@/components/AboutFooter";
import { ProjectDrawer } from "@/components/ProjectDrawer";

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(
    null
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Header />
      <main>
        <Hero />
        <WorkIndex onSelectProject={setSelectedProject} />
        <ExperienceSection />
      </main>
      <AboutFooter />

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
