export type ProjectKind = "Mobile Application" | "Web Application";

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  context: "Professional" | "Personal Project";
  summary: string;
  stack: string[];
  /** PLACEHOLDER: set when a public demo exists. */
  liveUrl?: string;
  /** Professional work is shown with illustrative, fictional data only. */
  illustrative: boolean;
};

export const projects: Project[] = [
  {
    slug: "ambassador-banking-app",
    title: "Ambassador Banking Application",
    kind: "Mobile Application",
    context: "Professional",
    summary:
      "A banking application designed to simplify financial operations and provide efficient digital workflows for banking users.",
    stack: ["React Native", "Expo", "TypeScript"],
    illustrative: true,
  },
  {
    slug: "ibackoffice",
    title: "IBackOffice",
    kind: "Web Application",
    context: "Professional",
    summary:
      "A centralized banking operations portal designed to streamline internal workflows and manage operational activities.",
    stack: ["Next.js", "React.js", "TypeScript"],
    illustrative: true,
  },
  {
    slug: "doccraft",
    title: "DocCraft",
    kind: "Web Application",
    context: "Personal Project",
    summary: "Your PDFs. Your privacy. Your control.",
    stack: ["Next.js", "React.js", "TypeScript"],
    liveUrl: undefined, // PLACEHOLDER
    illustrative: false,
  },
];
