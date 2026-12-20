/**
 * Central, presentation-free portfolio content.
 * Values marked PLACEHOLDER must be replaced before launch.
 */

export type NavLink = { label: string; href: string };
export type SocialLink = { label: "GitHub" | "LinkedIn" | "Email"; href: string };
export type HighlightIcon = "experience" | "platforms" | "production" | "ownership";
export type Highlight = { icon: HighlightIcon; value: string; label: string };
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
  about: {
    paragraphs: [
      "I'm a Frontend and React Native Developer passionate about building digital products that are not only visually appealing but also performant, scalable and easy to use.",
      "Currently, I work in the fintech domain, developing banking applications for both customers and banking professionals.",
      "My experience spans cross-platform mobile development, responsive web applications, REST API integrations, state management and application performance optimization.",
      "I enjoy taking ownership of features, solving challenging problems and collaborating with teams to deliver meaningful products.",
      "Beyond my professional work, I enjoy building personal projects and exploring new technologies.",
    ],
    imageAlt:
      "A calm desk still life with a laptop, a ceramic vase and sprigs of lavender in front of an arched wall.",
  },
  nav: [
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavLink[],
  highlights: [
    { icon: "experience", value: "2.5+ Years", label: "of Experience" },
    { icon: "platforms", value: "Web, Android & iOS", label: "Development" },
    { icon: "production", value: "Production-Grade", label: "Applications" },
    { icon: "ownership", value: "End-to-End", label: "Feature Development" },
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
    email: "mvdeepali2001@gmail.com",
    // PLACEHOLDER — the PDF is not in /public/resume yet; add it at this path.
    resumeUrl: "/resume/deepali-mv-resume.pdf",
    location: "Bengaluru, India — Open to remote opportunities.",
    linkedin: "https://www.linkedin.com/in/deepali-m-v-07-/",
    github: "https://github.com/DeepaliGowda",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/DeepaliGowda" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/deepali-m-v-07-/" },
    { label: "Email", href: "mailto:mvdeepali2001@gmail.com" },
  ] satisfies SocialLink[],
} as const;
