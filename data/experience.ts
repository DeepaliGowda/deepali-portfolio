export type Experience = {
  id: string;
  /** Editable: shown as the timeline heading. */
  company: string;
  role: string;
  location: string;
  start: string;
  /** "Present" marks the current role. */
  end: string;
  summary: string;
  responsibilities?: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    id: "impacto-digifin",
    company: "Impacto Digifin",
    role: "Frontend / React Native Developer",
    location: "Bengaluru, India",
    start: "November 2024",
    end: "Present",
    summary:
      "Developing and maintaining production-grade banking and fintech applications across web and mobile platforms, supporting both customer-facing experiences and internal banking operations.",
    responsibilities: [
      "Develop cross-platform mobile applications using React Native, Expo and TypeScript.",
      "Build scalable web applications using React.js and Next.js.",
      "Integrate REST APIs and manage application state.",
      "Develop reusable UI components.",
      "Implement authentication and application navigation.",
      "Work on over-the-air updates using AWS S3.",
      "Optimize application performance.",
      "Collaborate with cross-functional teams.",
    ],
    stack: [
      "React Native",
      "Expo",
      "React.js",
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "Axios",
      "AWS S3",
    ],
  },
  {
    id: "freelance",
    company: "Freelance",
    role: "Frontend Developer",
    location: "Remote",
    start: "October 2023",
    end: "April 2024",
    summary:
      "Developed responsive web applications and cross-platform mobile interfaces, built reusable components and contributed to end-to-end frontend development.",
    stack: ["React Native", "React.js", "Next.js", "Tailwind CSS"],
  },
];
