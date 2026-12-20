import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { primarySkills, skillCategories } from "@/data/skills";
import { SkillsExplorer } from "./SkillsExplorer";

export function Skills() {
  const primary = primarySkills.map((name) => ({
    name,
    icon: <TechIcon name={name} className="size-10" />,
  }));

  const categories = skillCategories.map((cat) => ({
    id: cat.id,
    title: cat.title,
    skills: cat.skills.map((s) => ({
      name: s.name,
      core: Boolean(s.core),
      icon: <TechIcon name={s.name} className="size-[18px]" />,
    })),
  }));

  return (
    <Section id="skills" divider labelledBy="skills-title">
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-16">
        <SectionHeading id="skills-title" eyebrow="04 / Skills" title="The tools behind my work." />
        <p className="text-[0.9375rem] text-muted md:max-w-md md:justify-self-end">
          Technologies and tools I use to build reliable, scalable and user-friendly digital products.
        </p>
      </div>

      <div className="scroll-reveal mt-14 md:mt-20">
        <SkillsExplorer primary={primary} categories={categories} />
      </div>
    </Section>
  );
}
