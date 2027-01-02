/**
 * Technical skills: five compact groups. Each technology appears once.
 * `icon` is a key into the registry in components/ui/TechIcon.
 */

export type SkillGroup = { id: string; title: string; skills: { name: string; icon: string }[] };

const s = (name: string, icon = name) => ({ name, icon });

export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    title: "Mobile Development",
    skills: [s("React Native"), s("Expo"), s("React Navigation"), s("OTA Updates")],
  },
  {
    id: "web",
    title: "Web Development",
    skills: [s("React.js"), s("Next.js"), s("HTML5 & CSS3"), s("Tailwind CSS")],
  },
  {
    id: "languages",
    title: "Languages",
    skills: [s("JavaScript"), s("TypeScript")],
  },
  {
    id: "state",
    title: "State Management & APIs",
    skills: [s("Redux Toolkit"), s("TanStack Query"), s("Axios"), s("REST APIs")],
  },
  {
    id: "tools",
    title: "Tools & Engineering",
    skills: [s("Git"), s("AWS S3"), s("Service Workers"), s("Performance Optimization")],
  },
];
