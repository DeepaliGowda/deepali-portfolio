import { Bell, Eye, EyeOff, Plus, Receipt, Send, Ellipsis, type LucideIcon } from "lucide-react";
import { demoUser, formatINR, transactions } from "@/data/demoBank";
import { TransactionRow } from "./TransactionRow";

const actions: { label: string; Icon: LucideIcon }[] = [
  { label: "Send", Icon: Send },
  { label: "Add", Icon: Plus },
  { label: "Bills", Icon: Receipt },
  { label: "More", Icon: Ellipsis },
];

type Props = {
  hidden: boolean;
  onToggleHidden: () => void;
  onSeeAll: () => void;
};

export function HomeScreen({ hidden, onToggleHidden, onSeeAll }: Props) {
  return (
    <div className="px-4 pb-3 pt-[54px]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] leading-tight text-muted">Good morning,</p>
          <p className="font-display text-[17px] leading-tight">{demoUser.firstName}</p>
        </div>
        <span className="flex size-8 items-center justify-center rounded-full border border-line text-muted" aria-hidden>
          <Bell className="size-[14px]" />
        </span>
      </div>

      <div
        className="mt-3.5 rounded-2xl p-3.5 text-white shadow-[0_14px_24px_-14px_rgb(80_55_110/0.7)]"
        style={{ background: "linear-gradient(135deg, var(--card-a), var(--card-b))" }}
      >
        <div className="flex items-center justify-between text-[10px] text-white/80">
          <span>Your balance</span>
          <button
            type="button"
            onClick={onToggleHidden}
            aria-label={hidden ? "Show balance" : "Hide balance"}
            aria-pressed={hidden}
            className="-m-1.5 flex size-7 items-center justify-center rounded-full text-white/85 hover:bg-white/15"
          >
            {hidden ? <EyeOff className="size-[13px]" aria-hidden /> : <Eye className="size-[13px]" aria-hidden />}
          </button>
        </div>
        <p className="mt-0.5 text-[22px] font-medium leading-tight tracking-tight tabular-nums">
          {hidden ? "₹ ••,•••.••" : formatINR(demoUser.balance)}
        </p>
        <p className="mt-2.5 text-[9.5px] text-white/75">
          {demoUser.tier} · {demoUser.accountMask}
        </p>
      </div>

      <ul className="mt-3.5 grid grid-cols-4 gap-2 text-center" aria-hidden>
        {actions.map(({ label, Icon }) => (
          <li key={label} className="flex flex-col items-center gap-1">
            <span className="flex size-10 items-center justify-center rounded-xl bg-surface text-action shadow-[0_0_0_1px_var(--line)]">
              <Icon className="size-4" />
            </span>
            <span className="text-[9.5px] text-muted">{label}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="font-sans text-[12px] font-semibold">Recent transactions</h3>
        <button
          type="button"
          onClick={onSeeAll}
          className="rounded text-[10px] font-medium text-action hover:underline"
        >
          See all
        </button>
      </div>
      <ul className="mt-0.5 divide-y divide-line">
        {transactions.slice(0, 4).map((t) => (
          <TransactionRow key={t.id} txn={t} />
        ))}
      </ul>
    </div>
  );
}
