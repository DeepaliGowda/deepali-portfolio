/** Central, presentation-free portfolio content. */

export type NavLink = { label: string; href: string };
export type SocialLink = { label: "GitHub" | "LinkedIn" | "Email"; href: string };
export type Highlight = { value: string; label: string };
export type Education = {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
};

export const portfolio = {
  name: "Deepali M V",
  brand: "deepali.",
  role: "React Native & Frontend Developer",
  description:
    "Portfolio of Deepali M V — a React Native and Frontend Developer building scalable, reliable and high-performance mobile and web applications.",
  availability: "Open to Work",
  hero: {
    heading: "Hi, I'm Deepali.",
    title: "React Native & Frontend Developer",
    description:
      "Frontend Developer with 3+ years of experience building scalable mobile and web applications. Experienced in production-grade fintech applications, cross-platform development and performance optimization.",
    tags: ["React Native", "React.js", "Next.js", "TypeScript"],
    primaryCta: { label: "View My Work", href: "/#projects" },
    secondaryCta: { label: "Download Resume" },
  },
  nav: [
    { label: "Home", href: "/#home" },
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavLink[],
  highlights: [
    { value: "3+ Years", label: "Development Experience" },
    { value: "iOS, Android & Web", label: "Cross-platform Development" },
    { value: "Fintech & Enterprise", label: "Production Applications" },
    { value: "React Native & React", label: "Core Specialization" },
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
  /** Compact line shown beside the experience section. Full details live in the resume. */
  educationSummary: "MCA · Maharaja Institute of Technology, Mysore · 2024",
  contact: {
    email: "mvdeepali2001@gmail.com",
    // Served from public/resume/.
    resumeUrl: "/resume/Deepali_MV_Resume.pdf",
    linkedin: "https://www.linkedin.com/in/deepali-m-v-07-/",
    github: "https://github.com/DeepaliGowda",
    description:
      "I'm open to React Native and Frontend Developer opportunities where I can build meaningful, high-quality digital products.",
    location: "Bengaluru, India",
    status: "Open to opportunities",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/DeepaliGowda" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/deepali-m-v-07-/" },
    { label: "Email", href: "mailto:mvdeepali2001@gmail.com" },
  ] satisfies SocialLink[],
} as const;
