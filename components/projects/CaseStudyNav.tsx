"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

type Item = { id: string; title: string };

/**
 * Sticky "On this page" rail on wide screens, and a compact sticky dropdown below it.
 * Plain in-page anchors, so it works without JavaScript too.
 */
export function CaseStudyNav({ items }: { items: Item[] }) {
  const active = useActiveSection(items.map((i) => i.id));
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const current = items.find((i) => i.id === active)?.title ?? "Jump to section";

  const links = (onPick?: () => void) =>
    items.map((item) => (
      <li key={item.id}>
        <a
          href={`#${item.id}`}
          onClick={onPick}
          aria-current={active === item.id ? "location" : undefined}
          className={cn(
            "flex min-h-11 items-center text-[0.8125rem] no-underline transition-colors xl:min-h-8",
            active === item.id ? "text-ink" : "text-muted hover:text-ink",
          )}
        >
          {item.title}
        </a>
      </li>
    ));

  return (
    <>
      {/* Below xl: compact dropdown, pinned under the site header */}
      <div className="sticky top-16 z-30 -mx-[var(--gutter)] border-b border-line bg-page/95 px-[var(--gutter)] backdrop-blur-md md:top-20 xl:hidden">
        <nav aria-label="Case study sections">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="flex min-h-11 w-full items-center justify-between gap-4 text-[0.8125rem] text-ink"
          >
            <span>
              <span className="eyebrow mr-3">On this page</span>
              {current}
            </span>
            <ChevronDown
              className={cn("size-4 text-muted transition-transform", open && "rotate-180")}
              aria-hidden
            />
          </button>
          <ul id={panelId} hidden={!open} className="pb-3">
            {links(() => setOpen(false))}
          </ul>
        </nav>
      </div>

      {/* xl and up: sticky rail */}
      <nav aria-label="Case study sections" className="hidden xl:sticky xl:top-28 xl:block xl:self-start">
        <p className="eyebrow">On this page</p>
        <ul className="mt-3 border-l border-line pl-4">{links()}</ul>
      </nav>
    </>
  );
}
