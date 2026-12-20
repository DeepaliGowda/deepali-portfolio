"use client";

import { ChevronRight, IdCard, Landmark, Shield, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { demoUser } from "@/data/demoBank";
import { cn } from "@/lib/utils";

const settings: { label: string; Icon: LucideIcon }[] = [
  { label: "Personal details", Icon: IdCard },
  { label: "Linked accounts", Icon: Landmark },
  { label: "Security & privacy", Icon: Shield },
];

const initialPrefs = [
  { id: "notifications", label: "Push notifications", on: true },
  { id: "biometric", label: "Biometric login", on: true },
  { id: "statements", label: "E-statements", on: false },
];

export function ProfileScreen() {
  const [prefs, setPrefs] = useState(initialPrefs);
  const toggle = (id: string) =>
    setPrefs((list) => list.map((p) => (p.id === id ? { ...p, on: !p.on } : p)));

  return (
    <div className="device-scroll min-h-0 flex-1 overflow-y-auto px-4 pb-3 pt-[54px]">
      <h2 className="font-display text-[19px] leading-tight">Profile</h2>

      <div className="mt-3 flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-full bg-accent-soft font-display text-[16px] text-action">
          {demoUser.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium leading-tight">{demoUser.name}</p>
          <p className="truncate text-[10px] text-muted">{demoUser.email}</p>
          <p className="text-[9.5px] text-muted">{demoUser.tier}</p>
        </div>
      </div>

      <h3 className="mt-4 font-sans text-[9.5px] font-medium uppercase tracking-wider text-muted">
        Account
      </h3>
      <ul className="mt-1 divide-y divide-line" aria-hidden>
        {settings.map(({ label, Icon }) => (
          <li key={label} className="flex items-center gap-2.5 py-2.5">
            <Icon className="size-[15px] text-action" />
            <span className="flex-1 text-[11.5px]">{label}</span>
            <ChevronRight className="size-3.5 text-muted" />
          </li>
        ))}
      </ul>

      <h3 className="mt-3 font-sans text-[9.5px] font-medium uppercase tracking-wider text-muted">
        Preferences
      </h3>
      <ul className="mt-1 divide-y divide-line">
        {prefs.map((p) => (
          <li key={p.id} className="flex items-center justify-between py-2.5">
            <span id={`pref-${p.id}`} className="text-[11.5px]">
              {p.label}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={p.on}
              aria-labelledby={`pref-${p.id}`}
              onClick={() => toggle(p.id)}
              className={cn(
                "relative h-[18px] w-8 rounded-full transition-colors",
                p.on ? "bg-action" : "bg-line",
              )}
            >
              <span
                className={cn(
                  "absolute left-[2px] top-[2px] size-[14px] rounded-full bg-white shadow transition-transform",
                  p.on && "translate-x-[14px]",
                  p.on && "dark:bg-action-fg",
                )}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
