export type Experience = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string; // "Present" for current role
  summary: string;
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Impacto Digifin",
    role: "Frontend / React Native Developer",
    location: "Bengaluru, India",
    start: "Nov 2024",
    end: "Present",
    summary:
      "Developing and maintaining production-grade banking applications across web and mobile platforms, supporting both customer-facing experiences and internal banking operations.",
    stack: ["React Native", "Expo", "React.js", "Next.js", "TypeScript", "Redux Toolkit"],
  },
  {
    company: "Freelance",
    role: "Frontend Developer",
    location: "Remote",
    start: "Oct 2023",
    end: "Apr 2024",
    summary:
      "Developed responsive web applications and cross-platform mobile interfaces, built reusable components and contributed to end-to-end feature development.",
    stack: ["React Native", "React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  },
];
