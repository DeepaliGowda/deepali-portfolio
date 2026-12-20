import { Button } from "@/components/ui/Button";
import type { Project } from "@/data/projects";
import Link from "next/link";
import { ProjectVisual } from "./ProjectVisual";

/** One large horizontal showcase: device left, details right (stacked on mobile). */
export function ProjectShowcase({ project }: { project: Project }) {
  const { slug, title, kind, context, tagline, description, stack, liveUrl } = project;
  const headingId = `project-${slug}`;

  return (
    <article
      aria-labelledby={headingId}
      className="group/project grid overflow-hidden rounded-2xl border border-line bg-subtle lg:grid-cols-[1.1fr_0.9fr]"
    >
      {/* Visual */}
      <div className="relative flex items-center justify-center bg-accent-soft/45 px-4 pb-12 pt-8 sm:py-12 lg:px-6 lg:py-10">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,var(--surface),transparent)] opacity-60" />
        <div className="project-visual-wrap">
          <ProjectVisual project={project} />
        </div>
        <p className="eyebrow absolute bottom-3.5 left-5 text-[0.6875rem] text-ink/70">Illustrative preview</p>
      </div>

      {/* Details */}
      <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
        <p className="text-[0.8125rem] text-action">
          {kind}
          <span aria-hidden className="mx-2 text-muted">
            •
          </span>
          <span className="text-muted">{context}</span>
        </p>
        <h3 id={headingId} className="mt-3 text-[1.75rem] leading-tight sm:text-[2rem]">
          {title}
        </h3>
        {tagline ? <p className="mt-2 font-display text-lg italic text-action">{tagline}</p> : null}
        <p className="mt-4 text-[0.9375rem] text-muted">{description}</p>

        <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
          {stack.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {liveUrl ? (
            <>
              <Button href={liveUrl} arrow className="md:min-h-10 md:px-4 md:text-[0.8125rem]">
                Live Demo
              </Button>
              <Button href={`/projects/${slug}`} variant="outline" arrow className="md:min-h-10 md:px-4 md:text-[0.8125rem]">
                View Case Study
              </Button>
            </>
          ) : (
            <Link href={`/projects/${slug}`} className="link-arrow">
              View Case Study <span aria-hidden>↗</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
