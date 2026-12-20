/**
 * Central, presentation-free portfolio content.
 * Values marked PLACEHOLDER must be replaced before launch.
 */

export type NavLink = { label: string; href: string };
export type SocialLink = { label: "GitHub" | "LinkedIn" | "Email"; href: string };
export type Highlight = { label: string; value: string };
export type Education = {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
};

export const portfolio = {
  name: "Deepali M V",
  brand: "deepali.",
  role: "Frontend & React Native Developer",
  description:
    "Portfolio of Deepali M V — a Frontend and React Native developer building scalable, responsive and high-performance digital experiences.",
  availability: "Open to new opportunities",
  hero: {
    heading: "Hi, I'm Deepali.",
    accent: "I build for every screen.",
    title: "React Native & Frontend Developer",
    description:
      "With 2.5+ years of experience, I build thoughtful, scalable and high-performance applications across mobile and web — bringing together clean code, intuitive design and meaningful user experiences.",
    primaryCta: { label: "Explore My Work", href: "/#projects" },
    secondaryCta: { label: "Download Resume" },
  },
  nav: [
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavLink[],
  highlights: [
    { value: "2.5+ Years", label: "of experience" },
    { value: "Web, Android & iOS", label: "Development" },
    { value: "Production-Grade", label: "Applications" },
    { value: "End-to-End", label: "Feature Development" },
  ] satisfies Highlight[],
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Maharaja Institute of Technology, Mysore",
      period: "2022 – 2024",
      cgpa: "8.5",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "MMK & SDM MMV, Mysore",
      period: "2019 – 2022",
      cgpa: "8.6",
    },
  ] satisfies Education[],
  contact: {
    // PLACEHOLDERS — unverified details.
    email: "your.email@example.com",
    resumeUrl: "/resume/deepali-mv-resume.pdf",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/deepali-mv" },
    { label: "LinkedIn", href: "https://linkedin.com/in/deepali-mv" },
    { label: "Email", href: "mailto:your.email@example.com" },
  ] satisfies SocialLink[],
} as const;
