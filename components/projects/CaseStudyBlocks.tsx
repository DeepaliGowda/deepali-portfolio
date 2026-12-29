import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import type { Architecture, Challenge } from "@/data/caseStudies";
import { cn } from "@/lib/utils";

/** Editorial row: small serif label on the left, content on the right. */
export function CaseStudySection({
  id,
  title,
  draft,
  wide,
  children,
}: {
  id: string;
  title: string;
  /** Unconfirmed content, rendered in `next dev` only. */
  draft?: boolean;
  /** Let the content use the full column (lists, diagrams). */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-reveal grid scroll-mt-32 gap-5 border-t border-line pt-10 md:grid-cols-[13rem_1fr] md:gap-12 lg:grid-cols-[16rem_1fr]"
    >
      <div>
        <h2 id={`${id}-title`} className="text-[1.5rem] leading-tight md:text-[1.75rem]">
          {title}
        </h2>
        {draft ? (
          <p className="eyebrow mt-3 inline-block rounded border border-dashed border-accent px-2 py-1 text-action">
            Draft · pending your confirmation · hidden in production
          </p>
        ) : null}
      </div>
      <div className={cn(!wide && "max-w-3xl")}>{children}</div>
    </section>
  );
}

/** Paragraphs. */
export function Prose({ paragraphs, className }: { paragraphs: string[]; className?: string }) {
  return (
    <div className={cn("space-y-4 text-muted", className)}>
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

/** Bulleted list with the site's dash markers. */
export function DashList({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={cn("gap-x-10 gap-y-2.5 text-muted", columns ? "grid md:grid-cols-2" : "space-y-2.5")}>
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Minimal facts strip — thin dividers, no cards. */
export function InfoStrip({
  items,
  stack,
}: {
  items: { label: string; value: string }[];
  stack: string[];
}) {
  return (
    <div className="border-y border-line">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 py-7 md:grid-cols-4 md:gap-x-0 md:divide-x md:divide-line">
        {items.map((item) => (
          <div key={item.label} className="md:px-6 md:first:pl-0 md:last:pr-0">
            <dt className="eyebrow">{item.label}</dt>
            <dd className="mt-1.5 text-[0.9375rem] text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-line py-6">
        <p className="eyebrow">Core technologies</p>
        <ul aria-label="Core technologies" className="mt-3 flex flex-wrap gap-2">
          {stack.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The most prominent list on the page: numbered, larger type, hairline rows. */
export function ContributionList({ items }: { items: string[] }) {
  return (
    <ol className="grid gap-x-14 md:grid-cols-2">
      {items.map((item, i) => (
        <li key={item} className="flex gap-5 border-b border-line py-5">
          <span aria-hidden className="eyebrow mt-1.5 shrink-0 text-action">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-[1.0625rem] leading-snug text-ink">{item}</span>
        </li>
      ))}
    </ol>
  );
}

/** Challenge and approach side by side on desktop, stacked on mobile. */
export function ChallengeList({ challenges }: { challenges: Challenge[] }) {
  return (
    <ol className="space-y-12">
      {challenges.map((c, i) => (
        <li key={c.title}>
          <h3 className="font-display text-xl leading-snug md:text-[1.375rem]">
            <span aria-hidden className="eyebrow mr-3 align-middle text-action">
              {String(i + 1).padStart(2, "0")}
            </span>
            {c.title}
          </h3>
          <div className="mt-5 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
            <div className="bg-subtle p-6">
              <p className="eyebrow">Challenge</p>
              <p className="mt-3 text-[0.9375rem] text-muted">{c.challenge}</p>
            </div>
            <div className="bg-accent-soft/40 p-6">
              <p className="eyebrow text-action">Approach</p>
              <div className="mt-3 space-y-3 text-[0.9375rem] text-ink/85">
                {c.approach.map((a) => (
                  <p key={a}>{a}</p>
                ))}
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * Layered architecture diagram built from semantic markup + CSS, so it scales, follows the
 * theme tokens and stays readable for assistive tech (an ordered list read top to bottom).
 */
export function ArchitectureDiagram({ architecture }: { architecture: Architecture }) {
  const { layers, caption } = architecture;
  return (
    <figure className="m-0">
      <ol className="mx-auto max-w-2xl" aria-label="Architecture layers, from the app down to the backend">
        {layers.map((layer, i) => (
          <li key={layer.label}>
            <div className="rounded-xl border border-line bg-subtle p-4 sm:p-5">
              <p className="eyebrow">{layer.label}</p>
              <ul
                className={cn(
                  "mt-3 grid gap-3",
                  layer.nodes.length > 1 && "sm:grid-cols-2",
                )}
              >
                {layer.nodes.map((node) => (
                  <li
                    key={node.name}
                    className="rounded-lg border border-accent/40 bg-surface px-4 py-3"
                  >
                    <p className="text-[0.9375rem] font-medium text-ink">{node.name}</p>
                    {node.note ? <p className="mt-0.5 text-[0.8125rem] text-muted">{node.note}</p> : null}
                  </li>
                ))}
              </ul>
            </div>
            {i < layers.length - 1 ? (
              <div aria-hidden className="flex justify-center py-1.5 text-accent">
                <ChevronDown className="size-5" strokeWidth={1.5} />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-center text-[0.8125rem] text-muted">{caption}</figcaption>
    </figure>
  );
}
