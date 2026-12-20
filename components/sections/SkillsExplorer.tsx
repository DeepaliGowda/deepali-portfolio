"use client";

import { Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Item = { name: string; icon: ReactNode };
type Category = {
  id: string;
  title: string;
  skills: (Item & { core: boolean })[];
};

/**
 * Client island: only owns the expand/collapse state. Icons arrive as
 * server-rendered nodes, so no icon data is shipped in this bundle.
 */
export function SkillsExplorer({ primary, categories }: { primary: Item[]; categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div>
      <p className="eyebrow">Core stack — used in my professional work</p>

      <ul className="mt-8 grid grid-cols-4 gap-x-2 gap-y-10 md:grid-cols-7 md:gap-x-4">
        {primary.map(({ name, icon }) => (
          <li key={name} className="flex flex-col items-center gap-3 text-center">
            <span className="flex size-12 items-center justify-center text-accent">{icon}</span>
            <span className="text-[0.8125rem] leading-snug text-muted">{name}</span>
          </li>
        ))}
        <li className="flex justify-center">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="group flex min-h-11 flex-col items-center gap-3 rounded-lg text-center"
          >
            <span className="flex size-12 items-center justify-center">
              <span className="flex size-10 items-center justify-center rounded-full border border-line text-accent transition-colors group-hover:bg-accent-soft">
                <Plus className={cn("size-[18px] transition-transform duration-300", open && "rotate-45")} aria-hidden />
              </span>
            </span>
            <span className="text-[0.8125rem] leading-snug text-muted group-hover:text-ink">
              {open ? "Show less" : "View more"}
            </span>
          </button>
        </li>
      </ul>

      {/* Expandable detail. Collapsed content is inert so it can't be tabbed into. */}
      <div
        id={panelId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,visibility] duration-500 ease-out",
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="mt-14 border-t border-line pt-10">
            <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8125rem] text-muted">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                Core — used in my professional work
              </span>
              <span>Also familiar with</span>
            </p>

            <div className="mt-10 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => (
                <section key={cat.id} aria-labelledby={`skills-${cat.id}`}>
                  <h3 id={`skills-${cat.id}`} className="text-xl">
                    {cat.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {cat.skills.map(({ name, icon, core }) => (
                      <li
                        key={name}
                        className={cn("flex items-center gap-3 text-sm", core ? "text-ink" : "text-muted")}
                      >
                        <span className={cn("flex size-5 items-center justify-center", core ? "text-accent" : "text-muted/70")}>
                          {icon}
                        </span>
                        <span>{name}</span>
                        {core ? (
                          <>
                            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                            <span className="sr-only">(core)</span>
                          </>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
