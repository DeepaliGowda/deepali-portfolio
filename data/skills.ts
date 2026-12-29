/**
 * Technical skills — the single source of truth for the Skills section.
 *
 * Classification (no scores, percentages or "expert" labels):
 *  - "core"      Core professional stack: used regularly in professional work.
 *  - "practical" Practical experience: used in a specific project or for a particular requirement.
 *  - "familiar"  Technical familiarity: understood or explored, not yet confirmed in a shipped project.
 *
 * Classifications are conservative and based on the resume, the case studies and the project
 * repositories. Promote an item only when it is confirmed. EDIT `level` TO CHANGE ANYTHING.
 *
 * Each skill is defined once. `alsoIn` lists extra categories it should be shown under.
 * `priority` 1 renders larger/emphasised inside its category; 2 is standard.
 */

export type SkillLevel = "core" | "practical" | "familiar";
export type CategoryId =
  | "mobile"
  | "web"
  | "languages"
  | "state"
  | "storage"
  | "security"
  | "performance"
  | "tools"
  | "testing";

export type Skill = {
  name: string;
  category: CategoryId;
  /** Key into the logo registry (components/ui/TechIcon). Defaults to `name`. */
  icon?: string;
  level: SkillLevel;
  /** Official website. */
  url?: string;
  priority: 1 | 2;
  alsoIn?: CategoryId[];
};

export type CategoryIcon =
  | "mobile"
  | "web"
  | "languages"
  | "state"
  | "storage"
  | "security"
  | "performance"
  | "tools"
  | "testing";

export type SkillCategory = {
  id: CategoryId;
  title: string;
  icon: CategoryIcon;
  /** Shown before "Explore all technologies". */
  initial: boolean;
  /** Short qualifier under the title. */
  note?: string;
};

export const levelLabels: Record<SkillLevel, { label: string; description: string }> = {
  core: { label: "Core stack", description: "used regularly in professional work" },
  practical: { label: "Practical experience", description: "used in specific projects" },
  familiar: { label: "Familiar", description: "understood or explored" },
};

export const skillCategories: SkillCategory[] = [
  { id: "mobile", title: "Mobile Application Development", icon: "mobile", initial: true, note: "My primary professional focus" },
  { id: "web", title: "Web Development", icon: "web", initial: true },
  { id: "state", title: "State Management & Data Fetching", icon: "state", initial: true },
  { id: "languages", title: "Programming Languages", icon: "languages", initial: false },
  { id: "storage", title: "Storage & Offline Capabilities", icon: "storage", initial: false },
  { id: "security", title: "Authentication & Security", icon: "security", initial: false },
  { id: "performance", title: "Performance & Architecture", icon: "performance", initial: false },
  { id: "tools", title: "Development Tools & Deployment", icon: "tools", initial: false },
  { id: "testing", title: "Testing & Debugging", icon: "testing", initial: false },
];

/** The six technologies shown prominently, in display order. */
export const coreStack: { name: string; icon: string; url: string }[] = [
  { name: "React Native", icon: "React Native", url: "https://reactnative.dev" },
  { name: "Expo", icon: "Expo", url: "https://expo.dev" },
  { name: "TypeScript", icon: "TypeScript", url: "https://www.typescriptlang.org" },
  { name: "React.js", icon: "React.js", url: "https://react.dev" },
  { name: "Next.js", icon: "Next.js", url: "https://nextjs.org" },
  { name: "Redux Toolkit", icon: "Redux Toolkit", url: "https://redux-toolkit.js.org" },
];

const s = (
  name: string,
  category: CategoryId,
  level: SkillLevel,
  extra: Partial<Pick<Skill, "icon" | "url" | "priority" | "alsoIn">> = {},
): Skill => ({ name, category, level, priority: 2, ...extra });

export const skills: Skill[] = [
  // 1. Mobile
  s("React Native", "mobile", "core", { priority: 1 }),
  s("Expo", "mobile", "core", { priority: 1 }),
  s("React Navigation", "mobile", "core"),
  s("Android and iOS Development", "mobile", "core"),
  s("Over-the-Air Updates", "mobile", "core"),
  s("Platform-Specific Development", "mobile", "practical"),
  s("Expo Router", "mobile", "familiar"),
  s("Push Notifications", "mobile", "familiar"),
  s("Application Lifecycle", "mobile", "familiar"),
  s("EAS Build", "mobile", "familiar", { alsoIn: ["tools"] }),

  // 2. Web
  s("React.js", "web", "core", { priority: 1 }),
  s("Next.js", "web", "core", { priority: 1 }),
  s("HTML5", "web", "core"),
  s("CSS3", "web", "core"),
  s("Tailwind CSS", "web", "core"),
  s("Responsive Web Design", "web", "core"),
  s("Server-Side Rendering (SSR)", "web", "practical"),
  s("Static Site Generation (SSG)", "web", "practical"),
  s("Shadcn UI", "web", "familiar"),

  // 3. Languages
  s("JavaScript (ES6+)", "languages", "core", { priority: 1, icon: "JavaScript" }),
  s("TypeScript", "languages", "core", { priority: 1 }),
  s("Java", "languages", "familiar"),

  // 4. State management and data fetching
  s("Redux Toolkit", "state", "core"),
  s("TanStack Query (React Query)", "state", "core", { icon: "TanStack Query" }),
  s("Axios", "state", "core"),
  s("REST APIs", "state", "core"),
  s("Context API", "state", "practical"),
  s("Zustand", "state", "familiar"),
  s("SWR", "state", "familiar"),
  s("Fetch API", "state", "familiar"),

  // 5. Storage and offline
  s("Browser Local Storage", "storage", "practical"),
  s("Offline-First Development", "storage", "practical"),
  s("Service Workers", "storage", "practical"),
  s("AsyncStorage", "storage", "familiar"),
  s("MMKV", "storage", "familiar"),
  s("SQLite", "storage", "familiar"),
  s("NetInfo", "storage", "familiar"),

  // 6. Authentication and security
  s("Authentication Flows", "security", "practical"),
  s("JWT Authentication", "security", "familiar"),
  s("Access and Refresh Tokens", "security", "familiar"),
  s("Secure Storage", "security", "familiar"),
  s("Keychain and Keystore", "security", "familiar"),
  s("Axios Interceptors", "security", "familiar"),

  // 7. Performance and architecture
  s("Reusable Components", "performance", "core"),
  s("Component Architecture", "performance", "core"),
  s("Component Memoization", "performance", "practical"),
  s("Lazy Loading", "performance", "practical"),
  s("Code Splitting", "performance", "practical"),
  s("Custom React Hooks", "performance", "practical"),
  s("Image Optimization", "performance", "practical"),
  s("Core Web Vitals", "performance", "practical"),
  s("FlatList Optimization", "performance", "familiar"),
  s("List Virtualization", "performance", "familiar"),

  // 8. Tools and deployment
  s("Git", "tools", "core"),
  s("GitHub", "tools", "core"),
  s("VS Code", "tools", "core"),
  s("Jira", "tools", "core"),
  s("AWS S3", "tools", "core"),
  s("Vercel", "tools", "practical"),
  s("Lighthouse", "tools", "practical"),
  s("Chrome DevTools", "tools", "practical"),
  s("Cursor", "tools", "familiar"),
  s("Claude Code", "tools", "familiar"),
  s("Postman", "tools", "familiar"),

  // 9. Testing and debugging
  s("Mobile Application Debugging", "testing", "practical"),
  s("Browser Developer Tools", "testing", "practical"),
  s("React DevTools", "testing", "familiar"),
  s("Jest", "testing", "familiar"),
  s("React Testing Library", "testing", "familiar"),
];

const levelRank: Record<SkillLevel, number> = { core: 0, practical: 1, familiar: 2 };

/** Skills for a category: emphasised first, then core → practical → familiar (stable within a tier). */
export function skillsFor(category: CategoryId): Skill[] {
  return skills
    .map((skill, i) => ({ skill, i }))
    .filter(({ skill }) => skill.category === category || skill.alsoIn?.includes(category))
    .sort(
      (a, b) =>
        a.skill.priority - b.skill.priority ||
        levelRank[a.skill.level] - levelRank[b.skill.level] ||
        a.i - b.i,
    )
    .map(({ skill }) => skill);
}
