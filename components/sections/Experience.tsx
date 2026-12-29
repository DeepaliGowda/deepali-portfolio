import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience, experienceIntro } from "@/data/experience";
import { cn } from "@/lib/utils";
import { ExperienceContributions } from "./ExperienceContributions";

export function Experience() {
  return (
    <Section id="experience" divider labelledBy="experience-title">
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-16">
        <SectionHeading id="experience-title" eyebrow="02 / Experience" title="My professional journey." />
        <p className="text-[0.9375rem] text-muted md:max-w-md md:justify-self-end">{experienceIntro}</p>
      </div>

      <ol className="mt-14 flex flex-col gap-16 md:mt-20 md:gap-24">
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
                  "before:absolute before:-bottom-16 before:left-[5px] before:top-4 before:w-px before:bg-accent/35 md:before:-bottom-24",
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
                  <p className="mt-1.5 text-[0.9375rem] text-muted">
                    {job.role}
                    {job.domain ? (
                      <>
                        <span aria-hidden className="mx-2">
                          ·
                        </span>
                        {job.domain}
                      </>
                    ) : null}
                  </p>
                </div>
                <p className="flex flex-col text-sm text-muted md:shrink-0 md:items-end md:text-right">
                  <span className="text-ink">
                    {job.start} – <span className={current ? "text-action" : undefined}>{job.end}</span>
                  </span>
                  <span>{job.location}</span>
                </p>
              </div>

              <div className="mt-6 max-w-3xl space-y-3 text-muted">
                {job.overview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <h4 className="eyebrow mt-10">Key contributions</h4>
              <div className="mt-5 max-w-5xl">
                <ExperienceContributions items={job.contributions} initialCount={job.initialCount} />
              </div>

              {job.projects?.length ? (
                <>
                  <h4 className="eyebrow mt-10">Associated projects</h4>
                  <ul className="mt-3 max-w-3xl divide-y divide-line border-y border-line">
                    {job.projects.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="group flex min-h-12 items-center justify-between gap-4 py-3 text-ink no-underline hover:no-underline"
                        >
                          <span>
                            <span className="font-display text-[1.0625rem] transition-colors group-hover:text-action">
                              {project.name}
                            </span>
                            <span className="ml-3 text-sm text-muted">{project.description}</span>
                          </span>
                          <ArrowUpRight
                            className="size-4 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              <h4 className="eyebrow mt-10">Technology stack</h4>
              <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-2">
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
