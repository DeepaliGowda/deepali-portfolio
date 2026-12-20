/**
 * Skills, grouped for the "04 / Skills" section.
 *
 * `core: true` = used in professional work. Everything else is shown as
 * "also familiar with". There are deliberately no proficiency scores or
 * percentages. EDIT THE FLAGS to match reality.
 *
 * How the initial flags were chosen (review them!):
 *  - appears in the Impacto Digifin / Freelance experience or in a professional/personal
 *    project stack (data/experience.ts, data/projects.ts), or
 *  - is inherent to that work (JavaScript, HTML5 and CSS3 underpin React / Next.js web apps).
 */

export type Skill = { name: string; core?: boolean };
export type SkillCategory = { id: string; title: string; skills: Skill[] };

/** The six technologies shown prominently. All are core. */
export const primarySkills = [
  "React Native",
  "Expo",
  "React.js",
  "Next.js",
  "TypeScript",
  "Redux Toolkit",
] as const;

export const skillCategories: SkillCategory[] = [
  {
    id: "mobile",
    title: "Mobile Development",
    skills: [
      { name: "React Native", core: true },
      { name: "Expo", core: true },
      { name: "Expo Router" },
      { name: "React Navigation" },
      { name: "Push Notifications" },
      { name: "OTA Updates", core: true },
    ],
  },
  {
    id: "web",
    title: "Web Development",
    skills: [
      { name: "React.js", core: true },
      { name: "Next.js", core: true },
      { name: "HTML5", core: true },
      { name: "CSS3", core: true },
      { name: "Tailwind CSS", core: true },
      { name: "Shadcn UI" },
      { name: "SSR and SSG" },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    skills: [
      { name: "JavaScript", core: true },
      { name: "TypeScript", core: true },
      { name: "Java" },
    ],
  },
  {
    id: "state",
    title: "State Management & Data Fetching",
    skills: [
      { name: "Redux Toolkit", core: true },
      { name: "TanStack Query", core: true },
      { name: "Zustand" },
      { name: "Context API" },
      { name: "SWR" },
      { name: "Axios", core: true },
      { name: "REST APIs", core: true },
    ],
  },
  {
    id: "storage",
    title: "Storage & Security",
    skills: [
      { name: "AsyncStorage" },
      { name: "MMKV" },
      { name: "SQLite" },
      { name: "Secure Storage" },
      { name: "JWT Authentication" },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Cursor" },
      { name: "Claude Code" },
      { name: "Jira" },
      { name: "AWS S3", core: true },
      { name: "EAS Build" },
    ],
  },
];
