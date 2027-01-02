/**
 * Professional experience. Facts here are checked against the latest resume
 * (public/resume/Deepali_MV_Resume.pdf). Do not add metrics or technologies that aren't
 * confirmed there or by the owner. Keep to three bullets per company.
 */

export type Experience = {
  id: string;
  company: string;
  role: string;
  domain: string;
  location: string;
  start: string;
  /** "Present" marks the current role. */
  end: string;
  responsibilities: [string, string, string];
};

export const experience: Experience[] = [
  {
    id: "impacto-digifin",
    company: "Impacto Digifin",
    role: "Frontend / React Native Developer",
    domain: "Banking & Fintech",
    location: "Bengaluru, India",
    start: "November 2024",
    end: "Present",
    responsibilities: [
      "Develop cross-platform banking applications and enterprise web platforms using React Native, Expo, React.js, Next.js and TypeScript.",
      "Build reusable components, integrate REST APIs and manage application and server state using Redux Toolkit and TanStack Query.",
      "Contribute to performance optimization, production debugging, S3-based OTA updates and mobile application delivery.",
    ],
  },
  {
    id: "celetel",
    company: "Celetel",
    role: "Frontend Developer (Web & Mobile)",
    domain: "Enterprise Communications",
    location: "Remote",
    start: "February 2023",
    end: "January 2024",
    responsibilities: [
      "Developed responsive web applications and role-based dashboards for an enterprise messaging and communication platform.",
      "Developed a cross-platform React Native companion application and contributed to its publication on Android and iOS.",
      "Built reusable UI components and optimized application performance, responsiveness and accessibility.",
    ],
  },
];
