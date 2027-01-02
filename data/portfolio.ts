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
  role: "React Native & Frontend Developer",
  description:
    "Portfolio of Deepali M V — a React Native and Frontend Developer building scalable, reliable and high-performance mobile and web applications.",
  availability: "Open to new opportunities",
  hero: {
    heading: "Hi, I'm Deepali.",
    title: "React Native & Frontend Developer",
    description:
      "I'm a React Native and Frontend Developer with 3+ years of experience building scalable mobile and web applications. My work focuses on creating reliable, high-performance digital experiences through thoughtful interfaces, clean architecture and practical engineering.",
    primaryCta: { label: "Explore My Work", href: "/#projects" },
    secondaryCta: { label: "Download Resume" },
  },
  /** Personal details kept in one place. Only some are displayed on the About section. */
  profile: {
    profession: "React Native & Frontend Developer",
    location: "Bengaluru, India",
    experience: "3+ years",
    preferredOpportunities: "Mobile Application Development and Frontend Engineering",
    workPreferences: "Bengaluru / Remote",
  },
  about: {
    eyebrow: "01 / About me",
    title: "Curious by nature.",
    accent: "Developer by choice.",
    paragraphs: [
      "Hi, I'm Deepali — a React Native and Frontend Developer based in Bengaluru, India.",
      "What I enjoy most about software development is the process of turning complex problems into experiences that feel simple, intuitive and useful.",
      "Over the past 3+ years, I've worked across web and mobile platforms, contributing to production-grade fintech applications and developing personal projects that solve everyday problems.",
      "While my journey began with web development, I've developed a strong interest in mobile engineering and the unique challenges of building experiences across different devices, platforms and network conditions.",
      "I care about more than how an application looks. I care about how it works, how it performs and how easily it can evolve over time.",
      "For me, development is a continuous learning process — exploring new ideas, improving the way I write code and becoming a better engineer with every project.",
    ],
    statement: "Always learning. Always building.",
    /**
     * Optional personal photograph. Leave undefined to show the workspace illustration.
     * Add the file under /public/assets/about and set e.g.
     * { src: "/assets/about/deepali.webp", alt: "Portrait of Deepali", width: 1000, height: 1250 }
     */
    photo: undefined as { src: string; alt: string; width: number; height: number } | undefined,
    imageAlt:
      "A calm desk still life with a laptop, a ceramic vase and sprigs of lavender in front of an arched wall.",
    values: {
      title: "What matters to me.",
      items: [
        {
          icon: "code",
          title: "Clean Code",
          body: "I believe good code should be understandable, reusable and easy to maintain — not just functional.",
        },
        {
          icon: "design",
          title: "Thoughtful Design",
          body: "I value interfaces that feel intuitive and purposeful, where every interaction contributes to a better user experience.",
        },
        {
          icon: "learning",
          title: "Continuous Learning",
          body: "Technology constantly evolves, and I enjoy exploring new approaches, challenging what I already know and improving my engineering skills.",
        },
      ],
    },
    interests: {
      title: "Currently exploring.",
      description:
        "I'm particularly interested in understanding how modern mobile applications are engineered, optimized and delivered at scale.",
      items: [
        "Advanced React Native architecture",
        "Mobile application performance",
        "Offline-first application development",
        "Frontend system design",
        "Scalable application architecture",
        "Modern mobile development workflows",
      ],
    },
    educationTitle: "Academic background.",
  },
  nav: [
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavLink[],
  highlights: [
    { icon: "experience", value: "3+ Years", label: "Professional Development Experience" },
    { icon: "platforms", value: "Android, iOS & Web", label: "Cross-platform Development" },
    { icon: "production", value: "Fintech & Enterprise", label: "Production Application Experience" },
    { icon: "ownership", value: "React Native & React", label: "Core Specialization" },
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
    // Served from public/resume/.
    resumeUrl: "/resume/Deepali_MV_Resume.pdf",
    linkedin: "https://www.linkedin.com/in/deepali-m-v-07-/",
    github: "https://github.com/DeepaliGowda",
    description:
      "I'm currently exploring opportunities in React Native and Frontend Engineering, where I can contribute to meaningful products, solve real-world technical challenges and continue growing as an engineer.",
    preferredRoles: ["React Native Developer", "Mobile Application Developer", "Frontend Developer"],
    /**
     * Optional, e.g. "30 days". Leave undefined to show nothing: don't publish a notice period
     * or joining date until it is confirmed.
     */
    noticePeriod: undefined as string | undefined,
  },
  socials: [
    { label: "GitHub", href: "https://github.com/DeepaliGowda" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/deepali-m-v-07-/" },
    { label: "Email", href: "mailto:mvdeepali2001@gmail.com" },
  ] satisfies SocialLink[],
} as const;
