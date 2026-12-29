"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

type Item = { title: string; body: string };

/** Strongest contributions first; the rest sit behind an accessible "View more". */
export function ExperienceContributions({ items, initialCount }: { items: Item[]; initialCount: number }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const visible = items.slice(0, initialCount);
  const extra = items.slice(initialCount);

  return (
    <div>
      <ul className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {visible.map((item) => (
          <ContributionItem key={item.title} item={item} />
        ))}
      </ul>

      {extra.length > 0 ? (
        <>
          <div
            id={panelId}
            inert={!open}
            className={cn(
              "grid transition-[grid-template-rows,visibility] duration-500 ease-out",
              open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
            )}
          >
            <div className="overflow-hidden">
              <ul className="grid gap-x-12 gap-y-8 pt-8 md:grid-cols-2">
                {extra.map((item) => (
                  <ContributionItem key={item.title} item={item} />
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="link-arrow mt-4 rounded text-action hover:text-action-hover"
          >
            <span
              aria-hidden
              className="inline-flex size-6 items-center justify-center rounded-full border border-line"
            >
              <Plus className={cn("size-3.5 transition-transform duration-300", open && "rotate-45")} />
            </span>
            {open ? "Show fewer" : `View ${extra.length} more`}
          </button>
        </>
      ) : null}
    </div>
  );
}

function ContributionItem({ item }: { item: Item }) {
  return (
    <li>
      <h4 className="font-display text-[1.125rem] leading-snug text-ink">{item.title}</h4>
      <p className="mt-2 text-[0.9375rem] text-muted">{item.body}</p>
    </li>
  );
}
