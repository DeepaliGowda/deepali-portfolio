/**
 * Engineering Expertise content.
 *
 * Every capability and technology carries a `level`:
 *  - "applied"  — used in my professional or personal projects (backed by the resume, the case
 *                 studies or the project repositories)
 *  - "familiar" — known and studied, but not yet confirmed as used in a shipped project
 *
 * Be conservative: promote an item to "applied" only when it is confirmed. Do not add metrics.
 * Within each list, applied items come first so the collapsed preview shows hands-on work.
 */

export type Level = "applied" | "familiar";
export type Item = { name: string; level: Level };
export type ExpertiseIcon = "mobile" | "offline" | "security" | "performance" | "delivery" | "architecture";

export type ExpertiseArea = {
  id: string;
  icon: ExpertiseIcon;
  /** Small label above the title. */
  area: string;
  title: string;
  description: string;
  technologies: Item[];
  capabilities: Item[];
  /** Plain-language note that separates hands-on responsibility from general knowledge. */
  note?: string;
  /** Existing case-study routes where the work is confirmed. */
  projects?: { slug: string; label: string }[];
};

export const expertiseIntro = {
  eyebrow: "04 / Engineering Expertise",
  title: "Beyond the interface.",
  accent: "Built with purpose.",
  description:
    "Building great applications requires more than creating visually appealing interfaces. I focus on the engineering principles that make digital products reliable, scalable, secure and enjoyable to use across platforms.",
};

const a = (name: string): Item => ({ name, level: "applied" });
const f = (name: string): Item => ({ name, level: "familiar" });

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: "mobile",
    icon: "mobile",
    area: "Cross-platform mobile",
    title: "Mobile Engineering",
    description:
      "Building consistent and maintainable mobile experiences across Android and iOS using React Native, Expo and TypeScript.",
    technologies: [a("React Native"), a("Expo"), a("TypeScript"), a("React Navigation"), f("Expo Router")],
    capabilities: [
      a("Cross-platform mobile application development"),
      a("Reusable mobile UI components"),
      a("Stack and tab navigation"),
      a("Platform-specific behaviour"),
      a("Responsive mobile interfaces"),
      f("Application lifecycle management"),
      f("Native capability integration"),
    ],
    projects: [{ slug: "ambassador", label: "Ambassador Banking Application" }],
  },
  {
    id: "offline",
    icon: "offline",
    area: "Offline-first architecture",
    title: "Built for the Real World",
    description:
      "Designing reliable application experiences that account for inconsistent connectivity, local data availability and real-world usage conditions.",
    technologies: [a("Service Workers"), a("Local Storage"), f("AsyncStorage"), f("MMKV"), f("SQLite"), f("NetInfo")],
    capabilities: [
      a("Local data persistence"),
      a("Browser-based offline functionality"),
      a("Offline-friendly application workflows"),
      a("Handling request failures"),
      f("Network connectivity detection"),
      f("Data synchronization strategies"),
    ],
    note: "Offline support is implemented in DocCraft (service worker precaching). The mobile storage and connectivity libraries are ones I know but haven't yet shipped.",
    projects: [
      { slug: "doccraft", label: "DocCraft — offline PDF utility" },
      { slug: "expense-tracker", label: "Smart Expense Tracker — local data persistence" },
    ],
  },
  {
    id: "security",
    icon: "security",
    area: "Authentication and security",
    title: "Security by Design",
    description:
      "Understanding and implementing secure application workflows that protect user sessions and handle sensitive application data responsibly.",
    technologies: [a("Axios"), f("JWT"), f("Secure Storage"), f("Keychain and Keystore")],
    capabilities: [
      a("Authentication-related application flows"),
      a("Role-based interface access"),
      f("JWT-based authentication"),
      f("Access and refresh token workflows"),
      f("Secure mobile storage"),
      f("Session management"),
      f("Axios interceptors"),
      f("Authentication-based navigation"),
    ],
    note: "Implementation details of production banking security are confidential and intentionally not described here.",
  },
  {
    id: "performance",
    icon: "performance",
    area: "Performance optimization",
    title: "Performance with Intention",
    description:
      "Creating responsive application experiences through efficient rendering, optimized data handling and thoughtful frontend performance practices.",
    technologies: [a("React Native"), a("React.js"), a("Next.js"), a("TanStack Query")],
    capabilities: [
      a("Preventing unnecessary component re-renders"),
      a("Memoization using React hooks"),
      a("Large-list optimization"),
      a("Lazy loading and code splitting"),
      a("API caching and request optimization"),
      a("Image optimization"),
      a("Web performance and Core Web Vitals"),
      f("FlatList virtualization"),
    ],
    projects: [{ slug: "expense-tracker", label: "Smart Expense Tracker — memoized calculations" }],
  },
  {
    id: "delivery",
    icon: "delivery",
    area: "Mobile application delivery",
    title: "From Development to Delivery",
    description:
      "Contributing to application delivery workflows that support continuous improvements, compatible updates and maintainable mobile releases.",
    technologies: [a("AWS S3"), a("Expo"), f("EAS Build")],
    capabilities: [
      a("Over-the-air updates using AWS S3"),
      a("JavaScript bundle generation"),
      a("Android and iOS application builds"),
      a("App Store and Google Play release processes"),
      f("Expo and EAS build workflows"),
      f("Application version management"),
    ],
    note: "My hands-on work is the S3-based OTA update workflow. Android and iOS builds and releases I support alongside senior engineers, and I have published a React Native app to both stores.",
    projects: [{ slug: "ambassador", label: "Ambassador Banking Application" }],
  },
  {
    id: "architecture",
    icon: "architecture",
    area: "Scalable frontend architecture",
    title: "Designed to Scale",
    description:
      "Building modular, reusable and maintainable frontend applications using structured component architecture and predictable data-management patterns.",
    technologies: [a("TypeScript"), a("Redux Toolkit"), a("TanStack Query"), a("React.js"), a("React Native"), a("Axios")],
    capabilities: [
      a("Reusable component architecture"),
      a("Separation of concerns"),
      a("Global state management"),
      a("Server-state management"),
      a("Custom React hooks"),
      a("Centralized API service layers"),
      a("Type-safe application development"),
      a("Consistent loading, error and empty states"),
    ],
    projects: [{ slug: "ibackoffice", label: "IBackOffice" }],
  },
];
