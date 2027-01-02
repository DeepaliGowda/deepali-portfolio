import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { cardTags, type Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";

/** Equal-height card: fixed-ratio preview on top, compact details below. */
export function ProjectCard({ project }: { project: Project }) {
  const { slug, title, kind, context, description, highlights, liveUrl } = project;
  const headingId = `project-${slug}`;

  return (
    <article
      aria-labelledby={headingId}
      className="group/project flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-subtle"
    >
      {/* Preview: one aspect ratio for every card */}
      <div className="relative flex aspect-[32/21] items-center justify-center overflow-hidden bg-accent-soft/45">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,var(--surface),transparent)] opacity-60" />
        <div className="project-visual-wrap">
          <ProjectVisual project={project} size="thumb" />
        </div>
        <p className="eyebrow absolute bottom-2 left-3 z-10 rounded bg-page/80 px-1.5 text-[0.6875rem] text-ink/70">Illustrative preview</p>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[0.8125rem] text-action">
          {context} · {kind}
        </p>
        <h3 id={headingId} className="mt-1.5 text-xl leading-tight sm:text-[1.375rem]">
          {title}
        </h3>
        <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">{description}</p>

        <ul className="mt-3 space-y-1 text-[0.8125rem] text-muted">
          {highlights.map((h) => (
            <li key={h} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-accent">
              {h}
            </li>
          ))}
        </ul>

        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
          {cardTags(project).map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-5">
          {liveUrl ? (
            <>
              <Button href={liveUrl} arrow className="min-h-10 px-4 text-[0.8125rem]">
                Live Demo
              </Button>
              <Link href={`/projects/${slug}`} className="link-arrow">
                View Case Study <span aria-hidden>↗</span>
              </Link>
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
