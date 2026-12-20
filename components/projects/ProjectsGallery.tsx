"use client";

import { useState, type ReactNode } from "react";
import { FEATURED_COUNT, projectFilters, type Project, type ProjectFilterId } from "@/data/projects";
import { cn } from "@/lib/utils";

type Item = {
  slug: string;
  kind: Project["kind"];
  context: Project["context"];
  /** Server-rendered showcase. */
  node: ReactNode;
};

/**
 * Client island: only owns filter + "view all" state. The heavy showcase markup
 * is rendered on the server and passed in as `node`.
 */
export function ProjectsGallery({ items }: { items: Item[] }) {
  const [filter, setFilter] = useState<ProjectFilterId>("all");
  const [showAll, setShowAll] = useState(false);

  const test = projectFilters.find((f) => f.id === filter)?.test ?? (() => true);
  const filtered = items.filter((i) => test({ kind: i.kind, context: i.context }));
  const visible = showAll ? filtered : filtered.slice(0, FEATURED_COUNT);
  const hiddenCount = filtered.length - visible.length;

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="-mx-1 flex flex-wrap gap-1.5 sm:gap-2">
        {projectFilters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => {
              setFilter(f.id);
              setShowAll(false);
            }}
            className={cn(
              "min-h-11 rounded-full px-4 text-[0.8125rem] transition-colors",
              filter === f.id
                ? "bg-accent-soft text-action"
                : "text-muted hover:bg-accent-soft/60 hover:text-ink",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        Showing {visible.length} of {filtered.length} projects
      </p>

      {/* key → remount on filter change so the staggered entrance replays */}
      <ul key={filter} className="mt-8 flex flex-col gap-8 md:gap-10">
        {visible.map((item, i) => (
          <li
            key={item.slug}
            className="project-enter"
            style={{ "--enter-delay": `${(i % FEATURED_COUNT) * 90}ms` } as React.CSSProperties}
          >
            {item.node}
          </li>
        ))}
      </ul>

      {filtered.length > FEATURED_COUNT ? (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="link-arrow min-h-11 rounded px-3 text-action hover:text-action-hover"
          >
            {showAll ? "Show fewer projects" : `View All Projects (${hiddenCount} more)`}
            <span aria-hidden>{showAll ? "↑" : "↓"}</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
