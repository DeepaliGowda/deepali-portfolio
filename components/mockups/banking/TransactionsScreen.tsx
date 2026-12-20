"use client";

import { useState } from "react";
import { formatINR, transactions } from "@/data/demoBank";
import { cn } from "@/lib/utils";
import { TransactionRow } from "./TransactionRow";

const filters = ["All", "Credits", "Debits"] as const;
type Filter = (typeof filters)[number];

export function TransactionsScreen() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = transactions.filter((t) =>
    filter === "All" ? true : filter === "Credits" ? t.amount > 0 : t.amount < 0,
  );
  const income = transactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const spent = transactions.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0);
  const days = [...new Set(visible.map((t) => t.day))];

  return (
    <div className="flex min-h-0 flex-1 flex-col px-4 pt-[54px]">
      <h2 className="font-display text-[19px] leading-tight">Transactions</h2>

      <dl className="mt-3 grid grid-cols-2 gap-2 text-[10px]">
        <div className="rounded-xl bg-surface px-3 py-2 shadow-[0_0_0_1px_var(--line)]">
          <dt className="text-muted">Money in</dt>
          <dd className="mt-0.5 text-[12px] font-medium tabular-nums text-[var(--credit)]">
            {formatINR(income, { signed: true })}
          </dd>
        </div>
        <div className="rounded-xl bg-surface px-3 py-2 shadow-[0_0_0_1px_var(--line)]">
          <dt className="text-muted">Money out</dt>
          <dd className="mt-0.5 text-[12px] font-medium tabular-nums">{formatINR(spent)}</dd>
        </div>
      </dl>

      <div className="mt-3 flex gap-1.5" role="group" aria-label="Filter transactions">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full px-3 py-1 text-[10px] font-medium transition-colors",
              filter === f
                ? "bg-action text-action-fg"
                : "bg-accent-soft text-muted hover:text-ink",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="device-scroll mt-1 min-h-0 flex-1 overflow-y-auto pb-3">
        {days.map((day) => (
          <section key={day} aria-label={day}>
            <h3 className="mt-2 font-sans text-[9.5px] font-medium uppercase tracking-wider text-muted">
              {day}
            </h3>
            <ul className="divide-y divide-line">
              {visible
                .filter((t) => t.day === day)
                .map((t) => (
                  <TransactionRow key={t.id} txn={t} />
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
