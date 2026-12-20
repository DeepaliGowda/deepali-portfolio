"use client";

import { ArrowLeftRight, House, UserRound, type LucideIcon } from "lucide-react";
import type { KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

export const tabs = [
  { id: "home", label: "Home", Icon: House },
  { id: "transactions", label: "Transactions", Icon: ArrowLeftRight },
  { id: "profile", label: "Profile", Icon: UserRound },
] as const satisfies readonly { id: string; label: string; Icon: LucideIcon }[];

export type TabId = (typeof tabs)[number]["id"];

export const tabId = (id: TabId) => `demo-tab-${id}`;
export const panelId = (id: TabId) => `demo-panel-${id}`;

export function BottomNav({ active, onChange }: { active: TabId; onChange: (id: TabId) => void }) {
  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern)
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = tabs.findIndex((t) => t.id === active);
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    onChange(tabs[next].id);
    document.getElementById(tabId(tabs[next].id))?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Demo app sections"
      onKeyDown={onKeyDown}
      className="relative z-10 grid shrink-0 grid-cols-3 border-t border-line bg-surface px-3 pb-[22px] pt-1.5"
    >
      {tabs.map(({ id, label, Icon }) => {
        const selected = id === active;
        return (
          <button
            key={id}
            id={tabId(id)}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={panelId(id)}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(id)}
            className={cn(
              "flex flex-col items-center gap-0.5 rounded-lg py-1 text-[9px] transition-colors",
              selected ? "text-action" : "text-muted hover:text-ink",
            )}
          >
            <Icon className="size-[18px]" strokeWidth={selected ? 2.2 : 1.7} aria-hidden />
            {label}
          </button>
        );
      })}
    </div>
  );
}
