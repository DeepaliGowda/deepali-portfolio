import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <Section id="experience" divider labelledBy="experience-title">
      <SectionHeading id="experience-title" eyebrow="02 / Experience" title="My professional journey." />

      <ol className="mt-14 flex flex-col gap-16 md:mt-20 md:gap-20">
        {experience.map((job, index) => {
          const current = job.end === "Present";
          const last = index === experience.length - 1;
          return (
            <li
              key={job.id}
              className={cn(
                "scroll-reveal relative pl-8 md:pl-12",
                // thin lavender line from this marker down to the next one
                !last &&
                  "before:absolute before:-bottom-16 before:left-[5px] before:top-4 before:w-px before:bg-accent/35 md:before:-bottom-20",
              )}
            >
              {/* marker */}
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 top-[0.7rem] size-[11px] rounded-full border border-accent",
                  current ? "bg-accent shadow-[0_0_0_4px_var(--accent-soft)]" : "bg-page",
                )}
              />

              <div className="flex flex-col gap-x-10 gap-y-2 md:flex-row md:items-baseline md:justify-between">
                <div>
                  <h3 className="text-[1.625rem] leading-tight md:text-3xl">{job.company}</h3>
                  <p className="mt-1.5 text-[0.9375rem] text-muted">{job.role}</p>
                </div>
                <p className="flex flex-col text-sm text-muted md:shrink-0 md:items-end md:text-right">
                  <span className="text-ink">
                    {job.start} – <span className={current ? "text-action" : undefined}>{job.end}</span>
                  </span>
                  <span>{job.location}</span>
                </p>
              </div>

              <p className="mt-6 max-w-3xl text-muted">{job.summary}</p>

              {job.responsibilities ? (
                <>
                  <h4 className="eyebrow mt-8">Responsibilities</h4>
                  <ul className="mt-4 grid max-w-4xl gap-x-12 gap-y-2.5 text-[0.9375rem] text-muted md:grid-cols-2">
                    {job.responsibilities.map((item) => (
                      <li key={item} className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent">
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              <ul aria-label="Technologies" className="mt-8 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
