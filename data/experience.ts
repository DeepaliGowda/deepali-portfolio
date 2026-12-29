/**
 * Professional experience. Facts here are checked against the latest resume
 * (public/resume/Deepali_MV_Resume.pdf). Do not add metrics or technologies that aren't
 * confirmed there or by the owner.
 */

export type Contribution = { title: string; body: string };
export type ExperienceProject = { name: string; description: string; slug: string };

export type Experience = {
  id: string;
  /** Shown as the timeline heading. */
  company: string;
  role: string;
  /** e.g. "Banking & Fintech" */
  domain?: string;
  location: string;
  start: string;
  /** "Present" marks the current role. */
  end: string;
  overview: string[];
  /** Strongest first. Only `initialCount` are shown until the reader expands the rest. */
  contributions: Contribution[];
  initialCount: number;
  /** Case-study pages for the professional projects delivered in this role. */
  projects?: ExperienceProject[];
  stack: string[];
};

export const experienceIntro =
  "Building reliable, scalable and user-focused digital products across mobile and web, with hands-on experience in production-grade applications and end-to-end frontend development.";

export const experience: Experience[] = [
  {
    id: "impacto-digifin",
    company: "Impacto Digifin",
    role: "Frontend / React Native Developer",
    domain: "Banking & Fintech",
    location: "Bengaluru, India",
    start: "November 2024",
    end: "Present",
    overview: [
      "Developing and maintaining production-grade fintech applications for banking customers and professionals, with responsibilities spanning cross-platform mobile development, enterprise web applications, API integration, application architecture and performance.",
      "Contributing across the frontend lifecycle: understanding business requirements, implementing features, integrating backend services, resolving issues and maintaining application quality.",
    ],
    initialCount: 4,
    contributions: [
      {
        title: "Cross-platform mobile engineering",
        body: "Develop and maintain mobile application features with React Native, Expo and TypeScript, focusing on reusable interfaces, consistent cross-platform behaviour and maintainable architecture.",
      },
      {
        title: "Enterprise web development",
        body: "Build scalable, responsive banking applications with React.js and Next.js, supporting complex operational workflows, data-driven dashboards and document management interfaces.",
      },
      {
        title: "State management and API integration",
        body: "Integrate REST APIs with Axios, manage shared state with Redux Toolkit and handle server-state workflows with TanStack Query, with loading, error and empty states for reliable behaviour.",
      },
      {
        title: "Reusable component architecture",
        body: "Develop modular, reusable components that keep the user experience consistent, simplify feature development and improve long-term maintainability.",
      },
      {
        title: "Mobile application delivery",
        body: "Contribute to over-the-air update workflows using generated JavaScript bundles and AWS S3, so compatible frontend changes can ship without a full native release each time.",
      },
      {
        title: "Performance and reliability",
        body: "Debug and resolve production issues, and contribute to performance by optimising rendering, network calls and list performance across Android and iOS devices.",
      },
      {
        title: "Feature ownership and collaboration",
        body: "Work with backend developers, designers and product managers to understand requirements and deliver features, take part in code reviews and Agile sprints, and support Android and iOS build and release processes alongside senior engineers.",
      },
    ],
    projects: [
      { name: "Ambassador Banking Application", description: "React Native mobile application", slug: "ambassador" },
      { name: "IBackOffice", description: "Banking operations portal", slug: "ibackoffice" },
      { name: "iDocx", description: "Document management system", slug: "idocx" },
    ],
    stack: [
      "React Native",
      "Expo",
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "TanStack Query",
      "Axios",
      "REST APIs",
      "Tailwind CSS",
      "AWS S3",
    ],
  },
  {
    id: "celetel",
    company: "Celetel",
    role: "Frontend (Web + Mobile) Developer",
    location: "Remote",
    start: "February 2023",
    end: "January 2024",
    overview: [
      "Contributed to end-to-end frontend development of an enterprise business-messaging platform and its companion mobile app, gaining hands-on experience in independent feature development, reusable component architecture and application delivery.",
    ],
    initialCount: 5,
    contributions: [
      {
        title: "End-to-end frontend development",
        body: "Developed and enhanced the platform's responsive web application with React.js, Next.js and Tailwind CSS, taking frontend features from initial implementation through testing and production deployment.",
      },
      {
        title: "Role-based application workflows",
        body: "Built the Admin, User and Supervisor dashboards from scratch, so each role could manage communication workflows, messaging activity and platform operations.",
      },
      {
        title: "Cross-platform mobile development",
        body: "Developed a companion mobile application with React Native for core messaging workflows, published on both the Google Play Store and the Apple App Store.",
      },
      {
        title: "Reusable UI architecture",
        body: "Designed data-driven interfaces for campaign management, message scheduling and communication tracking using reusable components and consistent patterns across web and mobile.",
      },
      {
        title: "Performance and responsive design",
        body: "Redesigned the platform mobile-first and improved loading speed, accessibility and SEO using code splitting, lazy loading, memoisation, image optimisation and Lighthouse audits.",
      },
    ],
    stack: ["React Native", "React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
];
