"use client";

import { Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Reveals the remaining categories. They stay in the page markup (server-rendered by the
 * parent) but are inert and invisible while collapsed, so they can't be tabbed into.
 */
export function SkillsDisclosure({ count, children }: { count: number; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div>
      <div className="flex justify-center pb-4 pt-6">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="link-arrow rounded text-action hover:text-action-hover"
        >
          <span aria-hidden className="inline-flex size-6 items-center justify-center rounded-full border border-line">
            <Plus className={cn("size-3.5 transition-transform duration-300", open && "rotate-45")} />
          </span>
          {open ? "Show fewer technologies" : `Explore all technologies (${count} more areas)`}
        </button>
      </div>

      <div
        id={panelId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,visibility] duration-500 ease-out",
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
