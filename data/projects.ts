import { caseStudies, type CaseStudy } from "./caseStudies";

/**
 * Centralised project content. Order matters: the first three are the
 * "featured" projects shown before "View All Projects" is used.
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
  description: string;
  stack: string[];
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
      "A cross-platform banking application designed to simplify financial operations and provide efficient digital workflows for banking users.",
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
      "A centralized banking operations portal designed to streamline internal workflows, loan management, member applications and transactions.",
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
      "A privacy-focused PDF utility platform supporting PDF operations directly within the browser, including offline functionality.",
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "pdf-lib", "PDF.js", "WebAssembly", "Service Worker"],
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
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Recharts", "Local Storage"],
    visual: "expense-dashboard",
    caseStudy: caseStudies["expense-tracker"],
  },
];

export const FEATURED_COUNT = 3;

type FilterTarget = Pick<Project, "kind" | "context">;

export const projectFilters: readonly {
  id: "all" | "mobile" | "web" | "personal";
  label: string;
  test: (p: FilterTarget) => boolean;
}[] = [
  { id: "all", label: "All Projects", test: () => true },
  { id: "mobile", label: "Mobile Applications", test: (p) => p.kind === "Mobile Application" },
  { id: "web", label: "Web Applications", test: (p) => p.kind === "Web Application" },
  { id: "personal", label: "Personal Projects", test: (p) => p.context === "Personal" },
];

export type ProjectFilterId = (typeof projectFilters)[number]["id"];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** The project after `slug`, wrapping around to the first. */
export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
