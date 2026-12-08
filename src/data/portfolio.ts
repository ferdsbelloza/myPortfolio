export type WorkCategory =
  | "All"
  | "Web App"
  | "Design Systems"
  | "Creative Dev";

export type DemoKind =
  | "merrymeals-flow"
  | "kw-before-after"
  | "swiss-token-lab"
  | "spring-physics-tuner";

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  clientOrContext: string;
  category: Exclude<WorkCategory, "All">;
  year: string;
  role: string;
  stack: string[];
  summary: string;
  challenge: string;
  solution: string;
  craftHighlights: string[];
  previewPalette: {
    bg: string;
    fg: string;
    accent: string;
    label: string;
    wireframeTag: string;
  };
  demoKind: DemoKind;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  highlight: string;
  tags: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  metric: string;
}

export const PROFILE = {
  name: "Fernando Belloza",
  shortMark: "FB—26",
  headlineRole: "Frontend & Creative Developer",
  availability: "Open for Working Student & Internship Roles · Berlin / Potsdam / Remote",
  location: "Potsdam, Brandenburg, Germany",
  email: "ferds.belloza@gmail.com",
  phone: "+49 162 453 2163",
  linkedin: "https://linkedin.com/in/fernando-belloza19",
  github: "https://github.com/ferdsbelloza",
  cvPdfPath: "/Fernando-Belloza-CV.pdf",
  introStatement:
    "Software Engineering student in Potsdam crafting fast, grid-disciplined web interfaces where editorial typography, resilient architecture, and tactile motion meet.",
  aboutNarrative:
    "Before moving to Germany for my BSc in Software Engineering at the University of Europe for Applied Sciences, I taught Front-End Web Development and Python Data Analysis at OneCodeCamp and built conversion-focused web experiences for Keller Williams Realty. That mix of teaching, editorial communication, and engineering keeps my UI work crystal-clear for real users and maintainable for teams.",
};

export const WORK_CATEGORIES: WorkCategory[] = [
  "All",
  "Web App",
  "Design Systems",
  "Creative Dev",
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "merrymeals",
    index: "01",
    title: "MerryMeals",
    clientOrContext: "Community Meal Delivery · Web Concept",
    category: "Web App",
    year: "2023",
    role: "Frontend Architect & UI Designer",
    stack: ["React", "React Router", "Responsive CSS", "Component Architecture"],
    summary:
      "A community meal-delivery web application structured around clear multi-role flows for members, caregivers, and volunteer drivers.",
    challenge:
      "Caregivers and elderly recipients often struggle with cluttered ordering flows and low-contrast buttons when requesting daily nutrition support.",
    solution:
      "Designed a component-driven React Router interface prioritizing unmistakable navigation, generous touch targets, and step-by-step dietary confirmation.",
    craftHighlights: [
      "Modular React Router navigation and reusable UI primitives",
      "High-contrast typographic hierarchy tuned for readability",
      "Reduced cognitive load across meal selection and scheduling",
    ],
    previewPalette: {
      bg: "#0E172A",
      fg: "#F7F6F2",
      accent: "#0047FF",
      label: "MEAL DISPATCH · WCAG AA+",
      wireframeTag: "01 / WEB APP",
    },
    demoKind: "merrymeals-flow",
  },
  {
    id: "keller-williams",
    index: "02",
    title: "Keller Williams Realty",
    clientOrContext: "San Antonio, TX · Client Web Presence",
    category: "Web App",
    year: "2023–24",
    role: "Website Developer & Content Strategist",
    stack: ["HTML5", "CSS3", "JavaScript", "Editorial SEO"],
    summary:
      "Conversion-driven real estate website and educational editorial blog built to showcase Texas property listings and capture qualified buyer leads.",
    challenge:
      "First-time homebuyers in Texas were bouncing from dense, template-heavy listing pages without understanding transaction steps or reaching out.",
    solution:
      "Built a clean editorial listing showcase paired with plain-language transaction guides, clear visual hierarchy, and frictionless inquiry touchpoints.",
    craftHighlights: [
      "Structured property cards highlighting key decision metrics first",
      "Educational Texas property transaction blog integrated with lead CTAs",
      "Responsive layout engineered for mobile home-tour browsing",
    ],
    previewPalette: {
      bg: "#F4F3EE",
      fg: "#0B0C0E",
      accent: "#0047FF",
      label: "EDITORIAL LISTINGS · LEAD GEN",
      wireframeTag: "02 / CLIENT WORK",
    },
    demoKind: "kw-before-after",
  },
  {
    id: "swiss-token-lab",
    index: "03",
    title: "Swiss Token & Grid Lab",
    clientOrContext: "UI/UX Craft Showcase · Design Engineering",
    category: "Design Systems",
    year: "2026",
    role: "Design Engineer",
    stack: ["TypeScript", "Tailwind CSS", "CSS Variables", "WCAG Contrast"],
    summary:
      "An interactive design-system workbench exploring modular Swiss typographic ratios, hairline border grids, and dual light/dark semantic tokens.",
    challenge:
      "Many portfolios look sharp in a single theme yet break spacing rhythm or contrast ratios when switching modes or resizing viewports.",
    solution:
      "Engineered a strict token architecture pairing an 8px baseline rhythm with Electric Cobalt semantic accents and instant theme switching.",
    craftHighlights: [
      "Semantic surface, hairline, and ink tokens for zero-flash theme toggles",
      "Modular type-scale ratio tester with live baseline grid overlay",
      "Strict tabular-nums alignment across index tables and metadata",
    ],
    previewPalette: {
      bg: "#0047FF",
      fg: "#FFFFFF",
      accent: "#0B0C0E",
      label: "TOKENS · 8PX BASELINE · DUAL THEME",
      wireframeTag: "03 / CRAFT LAB",
    },
    demoKind: "swiss-token-lab",
  },
  {
    id: "kinetic-motion-study",
    index: "04",
    title: "Kinetic Drawer & Motion Study",
    clientOrContext: "UI/UX Craft Showcase · Interactive Motion",
    category: "Creative Dev",
    year: "2026",
    role: "Creative Frontend Developer",
    stack: ["Next.js", "Framer Motion", "Spring Physics", "A11y Motion"],
    summary:
      "A tactile motion study investigating spring-driven slide-over drawers, masked kinetic typography, and keyboard-accessible micro-interactions.",
    challenge:
      "Over-animated sites feel sluggish to busy hiring managers, while static pages fail to demonstrate modern frontend motion craft.",
    solution:
      "Calibrated critically damped spring curves and short viewport-triggered text masks that feel instantaneous, crisp, and respectful of reduced motion.",
    craftHighlights: [
      "Critically damped spring drawer physics with Escape & backdrop dismissal",
      "Masked baseline typography reveals with zero layout shift (CLS = 0)",
      "Interactive spring-parameter playground built directly into the case study",
    ],
    previewPalette: {
      bg: "#13151A",
      fg: "#F5F4F0",
      accent: "#3B82F6",
      label: "SPRING(340, 34) · 60FPS",
      wireframeTag: "04 / MOTION STUDY",
    },
    demoKind: "spring-physics-tuner",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "Mar 2026 – Present",
    role: "Peer Leader",
    organization: "University of Europe for Applied Sciences",
    location: "Potsdam, Germany",
    highlight:
      "Mentor incoming students through academic and social onboarding at UE Campus Potsdam, coordinating orientation initiatives and peer support.",
    tags: ["Mentorship", "Community", "Communication"],
  },
  {
    period: "Mar 2024 – Aug 2024",
    role: "Coding Instructor",
    organization: "OneCodeCamp",
    location: "Sydney, Australia (Remote)",
    highlight:
      "Taught Front-End Web Development and Python/Jupyter Data Analysis to beginner cohorts; authored hands-on exercises and live-coding labs.",
    tags: ["HTML/CSS/JS", "Python", "Curriculum"],
  },
  {
    period: "Feb 2023 – Sep 2024",
    role: "Website Developer / Virtual Assistant",
    organization: "Keller Williams Realty, Inc",
    location: "San Antonio, TX (Remote)",
    highlight:
      "Built the client's real estate website and wrote educational Texas property blogs to showcase listings and drive qualified inbound leads.",
    tags: ["Web Dev", "UI Clarity", "Lead Gen"],
  },
  {
    period: "Feb 2021 – Jan 2023",
    role: "Academic Coordinator",
    organization: "The Study by Enderun Colleges",
    location: "Metro Manila, Philippines",
    highlight:
      "Digitalized student evaluations into Matrix LMS, streamlined assessment turnaround, and coordinated schedules across instructors.",
    tags: ["LMS Ops", "Process Design", "Coordination"],
  },
  {
    period: "Apr 2019 – Sep 2020",
    role: "Business English Coach",
    organization: "Alue Philippines Inc.",
    location: "Metro Manila, Philippines",
    highlight:
      "Coached adult professionals in business communication with structured, interactive feedback loops.",
    tags: ["Coaching", "Presentation", "Feedback"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: "Sep 2024 – Feb 2028",
    degree: "BSc Software Engineering (with Foundation Diploma)",
    institution: "University of Europe for Applied Sciences · Potsdam",
    metric: "GPA 89.06 / 100",
  },
  {
    period: "Aug 2015 – Dec 2018",
    degree: "Bachelor of Secondary Education, Major in English",
    institution: "De La Salle University",
    metric: "CGPA 3.740 / 4.0",
  },
];

export const SKILLS_MATRIX = [
  {
    group: "Frontend & UI",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    group: "Backend & Data",
    items: ["Node.js", "PHP", "MySQL", "Python", "Jupyter Notebook"],
  },
  {
    group: "Systems & Foundations",
    items: ["Java", "C++", "Software Architecture", "Quality Assurance"],
  },
  {
    group: "Credentials & Languages",
    items: [
      "CPA: Programming Essentials in C++ (2023)",
      "Google Certified Trainer L1 (2017)",
      "English (Fluent)",
      "Filipino (Fluent)",
      "German (B1 · Studying)",
    ],
  },
];
