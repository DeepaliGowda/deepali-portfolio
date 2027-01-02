import { GraduationCap } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";
import { portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <Section id="experience" divider labelledBy="experience-title">
      <SectionHeading id="experience-title" title="Professional Experience" />

      <ol className="mt-8 grid gap-6 lg:grid-cols-2">
        {experience.map((job) => {
          const current = job.end === "Present";
          return (
            <li key={job.id} className="flex flex-col rounded-2xl border border-line bg-subtle p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl leading-tight sm:text-2xl">{job.company}</h3>
                <p className="text-sm text-ink">
                  {job.start} – <span className={cn(current && "text-action")}>{job.end}</span>
                </p>
              </div>
              <p className="mt-1 text-[0.9375rem] text-ink/90">{job.role}</p>
              <p className="mt-0.5 text-[0.8125rem] text-muted">
                {job.domain} · {job.location}
              </p>

              <ul className="mt-4 space-y-2 text-[0.875rem] text-muted">
                {job.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      <p className="mt-6 flex items-center gap-2 text-[0.8125rem] text-muted">
        <GraduationCap className="size-4 shrink-0 text-accent" aria-hidden />
        {portfolio.educationSummary}
      </p>
    </Section>
  );
}
