"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import type { ExpertiseArea } from "@/data/expertise";
import { cn } from "@/lib/utils";

const PREVIEW_COUNT = 4;

/** One expertise area: a short summary, with the detail behind an accessible disclosure. */
export function ExpertiseItem({
  area,
  icon,
  index,
}: {
  area: ExpertiseArea;
  icon: ReactNode;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const titleId = `${area.id}-title`;
  const preview = area.technologies.slice(0, PREVIEW_COUNT);
  const rest = area.technologies.slice(PREVIEW_COUNT);

  return (
    <article
      aria-labelledby={titleId}
      style={{ "--i": index % 3 } as CSSProperties}
      className="scroll-reveal border-t border-line pb-6 pt-8"
    >
      <span className="text-accent" aria-hidden>
        {icon}
      </span>
      <p className="eyebrow mt-6">{area.area}</p>
      <h3 id={titleId} className="mt-2 text-[1.5rem] leading-tight">
        {area.title}
      </h3>
      <p className="mt-3 text-[0.9375rem] text-muted">{area.description}</p>

      <TechList items={preview} label={`${area.title}: key technologies`} className="mt-5" />

      <div
        id={panelId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,visibility] duration-500 ease-out",
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="pt-7">
            <h4 className="eyebrow">Capabilities</h4>
            <ul className="mt-3 space-y-2.5">
              {area.capabilities.map((c) => {
                const applied = c.level === "applied";
                return (
                  <li
                    key={c.name}
                    className={cn("flex items-start gap-3 text-sm", applied ? "text-ink" : "text-muted")}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "mt-[0.55em] size-1.5 shrink-0 rounded-full",
                        applied ? "bg-accent" : "border border-muted/60",
                      )}
                    />
                    <span>
                      {c.name}
                      <span className="sr-only">{applied ? " (applied in my work)" : " (familiar)"}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            {rest.length > 0 ? (
              <>
                <h4 className="eyebrow mt-6">More technologies</h4>
                <TechList items={rest} label={`${area.title}: more technologies`} className="mt-3" />
              </>
            ) : null}

            {area.note ? <p className="mt-6 text-[0.8125rem] leading-relaxed text-muted">{area.note}</p> : null}

            {area.projects?.length ? (
              <>
                <h4 className="eyebrow mt-6">Related work</h4>
                <ul className="mt-2">
                  {area.projects.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/projects/${p.slug}`}
                        className="link-arrow group text-ink no-underline hover:text-action hover:no-underline"
                      >
                        {p.label}
                        <ArrowUpRight
                          className="size-3.5 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="link-arrow mt-3 rounded text-action hover:text-action-hover"
      >
        <span aria-hidden className="inline-flex size-6 items-center justify-center rounded-full border border-line">
          <Plus className={cn("size-3.5 transition-transform duration-300", open && "rotate-45")} />
        </span>
        {open ? "Show less" : "Explore details"}
        <span className="sr-only"> about {area.title}</span>
      </button>
    </article>
  );
}

function TechList({
  items,
  label,
  className,
}: {
  items: ExpertiseArea["technologies"];
  label: string;
  className?: string;
}) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {items.map((t) => (
        <li
          key={t.name}
          className={cn("chip", t.level === "familiar" && "border border-line bg-transparent")}
        >
          {t.name}
          <span className="sr-only">{t.level === "applied" ? " (applied in my work)" : " (familiar)"}</span>
        </li>
      ))}
    </ul>
  );
}
