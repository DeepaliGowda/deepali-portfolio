import {
  Bus,
  Music,
  Receipt,
  ShoppingBag,
  ShoppingBasket,
  Utensils,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { formatINR, type Transaction, type TxnCategory } from "@/data/demoBank";
import { cn } from "@/lib/utils";

const categoryIcon: Record<TxnCategory, LucideIcon> = {
  Entertainment: Music,
  Groceries: ShoppingBasket,
  Income: Wallet,
  Transport: Bus,
  Dining: Utensils,
  Bills: Receipt,
  Shopping: ShoppingBag,
};

export function TransactionRow({ txn, showDay = false }: { txn: Transaction; showDay?: boolean }) {
  const Icon = categoryIcon[txn.category];
  const credit = txn.amount > 0;
  return (
    <li className="flex items-center gap-2.5 py-[7px]">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-action">
        <Icon className="size-[15px]" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[11.5px] font-medium leading-tight">{txn.merchant}</span>
        <span className="block truncate text-[9.5px] leading-tight text-muted">
          {txn.category}
          {showDay ? ` · ${txn.day}` : ""}
        </span>
      </span>
      <span
        className={cn(
          "shrink-0 text-[11.5px] font-medium tabular-nums",
          credit ? "text-[var(--credit)]" : "text-[var(--debit)]",
        )}
      >
        {formatINR(txn.amount, { signed: true })}
      </span>
    </li>
  );
}
