import { caseStudies, type CaseStudy } from "./caseStudies";

/**
 * Centralised project content. Order matters: the first FEATURED_COUNT projects are shown on
 * the homepage; every project is listed on /projects.
 */

export type ProjectKind = "Mobile Application" | "Web Application";
export type ProjectContext = "Professional" | "Personal";

/** Which illustrative React interface (or screenshot) represents the project. */
export type ProjectVisualId =
  | "ambassador-phones"
  | "ibackoffice-dashboard"
  | "idocx-documents"
  | "doccraft-tools"
  | "expense-dashboard";

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  context: ProjectContext;
  tagline?: string;
  /** Short summary used on cards, metadata and the case-study header. */
  description: string;
  /** Three compact points shown on the project card. */
  highlights: [string, string, string];
  /** Full stack, shown on the case-study page. */
  stack: string[];
  /** Up to five tags for cards. Defaults to the first five of `stack`. */
  cardStack?: string[];
  visual: ProjectVisualId;
  /**
   * Optional static screenshot (path under /public). When set it replaces the
   * illustrative React interface. Professional work must stay confidential,
   * so only add sanitised images here.
   */
  screenshot?: { src: string; alt: string };
  liveUrl?: string;
  /** Public source repository. Leave unset until the repository is public and verified. */
  sourceUrl?: string;
  /** Long-form content for /projects/[slug]. */
  caseStudy: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "ambassador",
    title: "Ambassador Banking Application",
    kind: "Mobile Application",
    context: "Professional",
    tagline: "Simplifying banking operations through reliable cross-platform mobile experiences.",
    description:
      "Cross-platform banking application supporting digital banking operations, reusable mobile workflows and reliable API-driven experiences.",
    highlights: [
      "Cross-platform mobile feature development.",
      "State management and REST API integration.",
      "S3-based over-the-air update workflows.",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "TanStack Query", "Axios", "AWS S3"],
    visual: "ambassador-phones",
    caseStudy: caseStudies["ambassador"],
  },
  {
    slug: "ibackoffice",
    title: "IBackOffice",
    kind: "Web Application",
    context: "Professional",
    tagline: "Transforming complex banking operations into intuitive digital workflows.",
    description:
      "Enterprise banking operations portal designed to streamline loan management, member applications and internal operational workflows.",
    highlights: [
      "Developed data-driven banking dashboards.",
      "Built reusable tables, filters and form components.",
      "Integrated backend services for operational workflows.",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Axios", "REST APIs"],
    visual: "ibackoffice-dashboard",
    caseStudy: caseStudies["ibackoffice"],
  },
  {
    slug: "doccraft",
    title: "DocCraft",
    kind: "Web Application",
    context: "Personal",
    tagline: "Your PDFs. Your privacy. Your control.",
    description:
      "Privacy-focused PDF toolkit that allows users to edit, merge and split documents directly in the browser, with offline support.",
    highlights: [
      "Client-side PDF processing.",
      "Offline functionality.",
      "Privacy-focused document handling.",
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "pdf-lib", "PDF.js", "WebAssembly", "Service Worker"],
    cardStack: ["Next.js", "TypeScript", "pdf-lib", "PDF.js", "Service Workers"],
    visual: "doccraft-tools",
    caseStudy: caseStudies["doccraft"],
    liveUrl: "https://doc-craft-delta.vercel.app/",
  },
  {
    slug: "idocx",
    title: "iDocx",
    kind: "Web Application",
    context: "Professional",
    tagline: "Making document organization and retrieval simpler.",
    description:
      "A document management system designed to simplify the organization, storage and retrieval of banking-related documents.",
    highlights: [
      "Member-based document organization.",
      "Centralized document management.",
      "API-driven document workflows.",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "REST APIs"],
    visual: "idocx-documents",
    caseStudy: caseStudies["idocx"],
  },
  {
    slug: "expense-tracker",
    title: "Smart Expense Tracker",
    kind: "Web Application",
    context: "Personal",
    tagline: "Turning everyday spending into meaningful financial insights.",
    sourceUrl: "https://github.com/DeepaliGowda/Smart-Expense-Tracker",
    description:
      "A personal finance dashboard for tracking expenses, managing budgets and understanding spending patterns through interactive visualizations.",
    highlights: [
      "Spending insights with interactive charts.",
      "Budget progress and savings goals.",
      "Category and month filtering with CSV export.",
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Recharts", "Local Storage"],
    visual: "expense-dashboard",
    caseStudy: caseStudies["expense-tracker"],
  },
];

export const FEATURED_COUNT = 3;

export const featuredProjects = () => projects.slice(0, FEATURED_COUNT);

/** At most five tags for a project card. */
export const cardTags = (p: Project) => (p.cardStack ?? p.stack).slice(0, 5);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** The project after `slug`, wrapping around to the first. */
export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
