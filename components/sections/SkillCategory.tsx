import {
  Code2,
  Database,
  Gauge,
  Globe,
  Layers,
  Smartphone,
  ShieldCheck,
  Bug,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skillsFor, type CategoryIcon, type SkillCategory as Category, type SkillLevel } from "@/data/skills";
import { cn } from "@/lib/utils";

const icons: Record<CategoryIcon, LucideIcon> = {
  mobile: Smartphone,
  web: Globe,
  languages: Code2,
  state: Layers,
  storage: Database,
  security: ShieldCheck,
  performance: Gauge,
  tools: Wrench,
  testing: Bug,
};

const srLevel: Record<SkillLevel, string> = {
  core: "core stack",
  practical: "practical experience",
  familiar: "familiar",
};

export function LevelMarker({ level, className }: { level: SkillLevel; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-1.5 shrink-0 rounded-full",
        level === "core" && "bg-accent",
        level === "practical" && "border border-accent bg-transparent",
        level === "familiar" && "border border-muted/60 bg-transparent",
        className,
      )}
    />
  );
}

/** `wide` spans both columns on desktop and lays the list out in four columns. */
export function SkillCategory({ category, wide = false }: { category: Category; wide?: boolean }) {
  const Icon = icons[category.icon];
  const items = skillsFor(category.id);
  const headingId = `skills-${category.id}`;

  return (
    <section aria-labelledby={headingId} className={cn("border-t border-line pb-6 pt-8", wide && "md:col-span-2")}>
      <div className="flex items-start gap-4">
        <Icon className="mt-1 size-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
        <div>
          <h3 id={headingId} className="text-xl leading-snug md:text-[1.375rem]">
            {category.title}
          </h3>
          {category.note ? <p className="mt-1 text-[0.8125rem] text-muted">{category.note}</p> : null}
        </div>
      </div>

      <ul className={cn("mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2", wide && "md:grid-cols-4")}>
        {items.map((skill) => (
          <li
            key={skill.name}
            className={cn(
              "flex items-center gap-3",
              skill.priority === 1 ? "font-display text-[1.125rem] text-ink sm:col-span-1" : "text-sm",
              skill.priority !== 1 && (skill.level === "familiar" ? "text-muted" : "text-ink"),
            )}
          >
            <LevelMarker level={skill.level} />
            <span>
              {skill.name}
              <span className="sr-only"> ({srLevel[skill.level]})</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
