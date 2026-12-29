import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { levelLabels, skillCategories } from "@/data/skills";
import { CoreStack } from "./CoreStack";
import { LevelMarker, SkillCategory } from "./SkillCategory";
import { SkillsDisclosure } from "./SkillsDisclosure";

export function Skills() {
  const initial = skillCategories.filter((c) => c.initial);
  const rest = skillCategories.filter((c) => !c.initial);

  return (
    <Section id="skills" divider labelledBy="skills-title">
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-16">
        <SectionHeading
          id="skills-title"
          eyebrow="05 / Technical Skills"
          title={
            <>
              The tools behind <em>my work.</em>
            </>
          }
        />
        <p className="text-[0.9375rem] text-muted md:max-w-md md:justify-self-end">
          A carefully chosen toolkit for building reliable, scalable and high-performance digital
          experiences across mobile and web platforms.
        </p>
      </div>

      <div className="mt-14 md:mt-20">
        <CoreStack />
      </div>

      {/* Legend: how each technology is classified */}
      <ul className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-2 text-[0.8125rem] text-muted md:mt-24">
        {(["core", "practical", "familiar"] as const).map((level) => (
          <li key={level} className="inline-flex items-center gap-2">
            <LevelMarker level={level} />
            <span>
              <span className="text-ink">{levelLabels[level].label}</span> — {levelLabels[level].description}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid md:grid-cols-2 md:gap-x-16">
        {initial.map((category, i) => (
          <SkillCategory key={category.id} category={category} wide={i === 2} />
        ))}
      </div>

      <div className="mt-10">
        <SkillsDisclosure count={rest.length}>
          <div className="grid md:grid-cols-2 md:gap-x-16">
            {rest.map((category) => (
              <SkillCategory key={category.id} category={category} />
            ))}
          </div>
        </SkillsDisclosure>
      </div>
    </Section>
  );
}
