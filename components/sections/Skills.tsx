import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <Section id="skills" divider labelledBy="skills-title">
      <SectionHeading id="skills-title" title="Technical Skills" />

      <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <li key={group.id}>
            <h3 className="eyebrow uppercase tracking-[0.1em]">{group.title}</h3>
            <ul aria-label={group.title} className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill.name} className="chip gap-1.5 py-1.5">
                  <TechIcon name={skill.icon} className="size-3.5 text-action" />
                  {skill.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
