import { portfolio } from "@/data/portfolio";
import { siteDescription, siteUrl } from "@/lib/site";
import { Contact } from "@/components/sections/Contact";
import { EngineeringExpertise } from "@/components/sections/EngineeringExpertise";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Highlights } from "@/components/sections/Highlights";
import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: portfolio.name,
      url: siteUrl,
      jobTitle: portfolio.hero.title,
      description: siteDescription,
      address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
      sameAs: [portfolio.contact.github, portfolio.contact.linkedin],
      knowsAbout: ["React Native", "React", "Next.js", "TypeScript", "Expo", "Redux Toolkit"],
      alumniOf: portfolio.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.institution })),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: portfolio.name,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <script
        type="application/ld+json"
        // Static, server-built object (no user input); "<" escaped to be safe inside a script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Highlights />
      <About />
      <Experience />
      <Projects />
      <EngineeringExpertise />
      <Skills />
      <Contact />
    </main>
  );
}
