import {
  Archive,
  ArrowLeftRight,
  Bell,
  CloudUpload,
  CreditCard,
  FileText,
  FolderOpen,
  House,
  Landmark,
  LayoutDashboard,
  Lock,
  Merge,
  PenLine,
  Search,
  Split,
  Upload,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { LaptopMockup } from "@/components/mockups/LaptopMockup";
import { ProjectPhone } from "@/components/mockups/ProjectPhone";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/* All figures, names and documents below are fictional and for illustration only. */

const panel = "rounded-md border border-line bg-surface";

/* ------------------------------ Ambassador (mobile) ------------------------------ */

function StaticNav({ active }: { active: 0 | 1 | 2 }) {
  const items: { Icon: LucideIcon; label: string }[] = [
    { Icon: House, label: "Home" },
    { Icon: ArrowLeftRight, label: "Pay" },
    { Icon: UserRound, label: "Profile" },
  ];
  return (
    <div className="mt-auto grid shrink-0 grid-cols-3 border-t border-line bg-surface px-3 pb-[22px] pt-1.5">
      {items.map(({ Icon, label }, i) => (
        <span
          key={label}
          className={cn("flex flex-col items-center gap-0.5 py-1 text-[9px]", i === active ? "text-action" : "text-muted")}
        >
          <Icon className="size-[18px]" strokeWidth={1.8} />
          {label}
        </span>
      ))}
    </div>
  );
}

function AccountsScreen() {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="px-4 pt-[54px]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] text-muted">Good morning,</p>
            <p className="font-display text-[17px] leading-tight">Aria</p>
          </div>
          <span className="flex size-8 items-center justify-center rounded-full border border-line text-muted">
            <Bell className="size-3.5" />
          </span>
        </div>
        <div
          className="mt-3.5 rounded-2xl p-3.5 text-white"
          style={{ background: "linear-gradient(135deg, var(--card-a), var(--card-b))" }}
        >
          <p className="text-[10px] text-white/80">Savings account</p>
          <p className="mt-0.5 text-[22px] font-medium tabular-nums">₹1,24,500.00</p>
          <p className="mt-2.5 text-[9.5px] text-white/75">•••• 4821</p>
        </div>
        <div className={cn(panel, "mt-2.5 flex items-center justify-between rounded-2xl px-3.5 py-3")}>
          <div>
            <p className="text-[10px] text-muted">Current account</p>
            <p className="text-[14px] font-medium tabular-nums">₹38,250.00</p>
          </div>
          <CreditCard className="size-5 text-action" strokeWidth={1.5} />
        </div>
        <p className="mt-4 text-[12px] font-semibold">Quick pay</p>
        <ul className="mt-2 flex justify-between">
          {["RK", "SM", "PD", "AN"].map((n) => (
            <li key={n} className="flex flex-col items-center gap-1">
              <span className="flex size-10 items-center justify-center rounded-full bg-accent-soft font-display text-[12px] text-action">{n}</span>
              <span className="text-[9px] text-muted">Contact</span>
            </li>
          ))}
        </ul>
      </div>
      <StaticNav active={0} />
    </div>
  );
}

function PaymentScreen() {
  const rows = [
    ["From", "Savings •••• 4821"],
    ["Fee", "₹0.00"],
    ["Total", "₹2,500.00"],
  ];
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="px-4 pt-[54px]">
        <p className="font-display text-[19px]">Send money</p>
        <div className={cn(panel, "mt-3 flex items-center gap-2.5 rounded-2xl p-2.5")}>
          <span className="flex size-9 items-center justify-center rounded-full bg-accent-soft font-display text-[12px] text-action">RK</span>
          <div>
            <p className="text-[11.5px] font-medium leading-tight">Rohan K.</p>
            <p className="text-[9.5px] text-muted">•••• 2093</p>
          </div>
        </div>
        <p className="mt-6 text-center text-[9.5px] text-muted">Amount</p>
        <p className="text-center font-display text-[32px] leading-tight tabular-nums">₹2,500.00</p>
        <p className="text-center text-[9.5px] text-muted">Available ₹1,24,500.00</p>
        <ul className="mt-5 divide-y divide-line">
          {rows.map(([k, v]) => (
            <li key={k} className="flex justify-between py-2 text-[11px]">
              <span className="text-muted">{k}</span>
              <span className="font-medium tabular-nums">{v}</span>
            </li>
          ))}
        </ul>
        <span className="mt-4 flex h-10 items-center justify-center rounded-xl bg-action text-[12px] font-medium text-action-fg">
          Continue
        </span>
      </div>
      <StaticNav active={1} />
    </div>
  );
}

function AmbassadorPhones() {
  return (
    <>
      <ProjectPhone style={{ left: 151, top: 18, transform: "scale(0.62) rotate(-5deg)" }}>
        <AccountsScreen />
      </ProjectPhone>
      <ProjectPhone style={{ left: 303, top: 36, transform: "scale(0.62) rotate(4deg)" }}>
        <PaymentScreen />
      </ProjectPhone>
    </>
  );
}

/* ------------------------------ IBackOffice (web) ------------------------------ */

function BackOfficeDashboard() {
  const nav = [LayoutDashboard, Users, Landmark, FileText, Wallet];
  const stats = [
    ["Active loans", "128"],
    ["Members", "2,431"],
    ["Pending applications", "34"],
    ["Transactions today", "312"],
  ];
  const bars = [40, 62, 48, 78, 56, 88, 66];
  const rows = [
    ["APP-1042", "A. Nair", "Personal loan", "In review"],
    ["APP-1041", "S. Verma", "Member onboarding", "Approved"],
    ["APP-1039", "P. Iyer", "Gold loan", "Pending"],
  ];
  return (
    <div className="flex h-full">
      <aside className="flex w-[54px] flex-col items-center gap-2.5 border-r border-line bg-surface py-3">
        <span className="mb-1 size-5 rounded-md bg-action" />
        {nav.map((Icon, i) => (
          <span key={i} className={cn("flex size-7 items-center justify-center rounded-md", i === 0 ? "bg-accent-soft text-action" : "text-muted")}>
            <Icon className="size-3.5" />
          </span>
        ))}
      </aside>
      <div className="flex-1 p-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold">Operations overview</p>
          <span className="flex w-28 items-center gap-1 rounded-full border border-line px-2 py-1 text-[8px] text-muted">
            <Search className="size-2.5" /> Search
          </span>
        </div>
        <ul className="mt-3 grid grid-cols-4 gap-2">
          {stats.map(([k, v]) => (
            <li key={k} className={cn(panel, "px-2 py-1.5")}>
              <p className="truncate text-[7.5px] text-muted">{k}</p>
              <p className="text-[13px] font-semibold tabular-nums">{v}</p>
            </li>
          ))}
        </ul>
        <div className="mt-2.5 grid grid-cols-[1.5fr_1fr] gap-2">
          <div className={cn(panel, "h-[112px] p-2.5")}>
            <p className="text-[8px] font-medium">Applications this week</p>
            <div className="mt-2 flex h-[68px] items-end gap-1.5">
              {bars.map((h, i) => (
                <span key={i} className="flex-1 rounded-t-sm bg-accent/70" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className={cn(panel, "flex h-[112px] items-center gap-3 p-2.5")}>
            <span
              className="relative size-[62px] shrink-0 rounded-full"
              style={{ background: "conic-gradient(var(--action) 0 52%, var(--accent) 52% 78%, var(--accent-soft) 78% 100%)" }}
            >
              <span className="absolute inset-[13px] rounded-full bg-surface" />
            </span>
            <ul className="space-y-1 text-[7.5px] text-muted">
              <li>Loans</li>
              <li>Savings</li>
              <li>Other</li>
            </ul>
          </div>
        </div>
        <div className={cn(panel, "mt-2.5 overflow-hidden")}>
          {rows.map((r, i) => (
            <div key={r[0]} className={cn("grid grid-cols-[1fr_1fr_1.6fr_1fr] gap-2 px-2.5 py-[5px] text-[8px]", i > 0 && "border-t border-line")}>
              <span className="font-medium">{r[0]}</span>
              <span className="text-muted">{r[1]}</span>
              <span className="text-muted">{r[2]}</span>
              <span className="text-action">{r[3]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ iDocx (web) ------------------------------ */

function DocumentsScreen() {
  const folders = ["All files", "Loan documents", "KYC", "Statements", "Archive"];
  const files = [
    ["KYC_Form_0142.pdf", "Today"],
    ["Loan_Agreement_221.pdf", "Today"],
    ["Statement_Nov.pdf", "Dec 18"],
    ["Address_Proof.pdf", "Dec 17"],
    ["Sanction_Letter.pdf", "Dec 15"],
    ["Audit_Report_Q3.pdf", "Dec 12"],
    ["Member_Onboarding.pdf", "Dec 10"],
    ["Policy_Circular.pdf", "Dec 4"],
  ];
  return (
    <div className="flex h-full">
      <aside className="w-[112px] border-r border-line bg-surface p-3">
        <p className="font-display text-[12px]">iDocx</p>
        <ul className="mt-3 space-y-1">
          {folders.map((f, i) => (
            <li key={f} className={cn("flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[8.5px]", i === 0 ? "bg-accent-soft text-action" : "text-muted")}>
              {i === 4 ? <Archive className="size-3" /> : <FolderOpen className="size-3" />}
              {f}
            </li>
          ))}
        </ul>
      </aside>
      <div className="flex-1 p-3.5">
        <div className="flex items-center gap-2">
          <span className="flex flex-1 items-center gap-1.5 rounded-full border border-line px-2.5 py-1.5 text-[8.5px] text-muted">
            <Search className="size-3" /> Search documents
          </span>
          <span className="flex items-center gap-1 rounded-md bg-action px-2.5 py-1.5 text-[8.5px] font-medium text-action-fg">
            <Upload className="size-3" /> Upload
          </span>
        </div>
        <p className="mt-3 text-[10px] font-semibold">All files</p>
        <ul className="mt-2 grid grid-cols-4 gap-2">
          {files.map(([name, date]) => (
            <li key={name} className={cn(panel, "p-1.5")}>
              <span className="flex h-[52px] items-center justify-center rounded bg-accent-soft text-action">
                <FileText className="size-5" strokeWidth={1.4} />
              </span>
              <p className="mt-1.5 truncate text-[7.5px] font-medium">{name}</p>
              <p className="text-[7px] text-muted">{date}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------ DocCraft (web) ------------------------------ */

function DocCraftScreen() {
  const tools: [LucideIcon, string][] = [
    [Merge, "Merge PDF"],
    [Split, "Split PDF"],
    [PenLine, "Edit PDF"],
  ];
  return (
    <div className="flex h-full flex-col items-center px-8 pt-5 text-center">
      <p className="font-display text-[12px]">DocCraft</p>
      <p className="mt-5 font-display text-[19px] leading-tight">
        Your PDFs. <em>Your privacy.</em> Your control.
      </p>
      <ul className="mt-5 grid w-full max-w-[400px] grid-cols-3 gap-2.5">
        {tools.map(([Icon, label]) => (
          <li key={label} className={cn(panel, "flex flex-col items-center gap-1.5 py-3.5")}>
            <span className="flex size-8 items-center justify-center rounded-full bg-accent-soft text-action">
              <Icon className="size-4" strokeWidth={1.6} />
            </span>
            <span className="text-[9px] font-medium">{label}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex w-full max-w-[400px] flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-accent/60 bg-accent-soft/40">
        <CloudUpload className="size-6 text-action" strokeWidth={1.4} />
        <p className="mt-1.5 text-[9.5px] font-medium">Drop a PDF here</p>
        <p className="mt-0.5 flex items-center gap-1 text-[8px] text-muted">
          <Lock className="size-2.5" /> Processed in your browser · works offline
        </p>
      </div>
      <div className="h-5 shrink-0" />
    </div>
  );
}

/* ------------------------------ Smart Expense Tracker (web) ------------------------------ */

function ExpenseScreen() {
  const summary = [
    ["Spent this month", "₹42,310"],
    ["Budget left", "₹17,690"],
    ["Saved", "₹9,400"],
  ];
  const categories = [
    ["Groceries", 72],
    ["Dining", 48],
    ["Transport", 35],
    ["Bills", 88],
  ] as const;
  const line = "M0 58 L30 46 L60 52 L90 34 L120 40 L150 24 L180 32 L210 18 L240 26 L270 12 L300 20";
  return (
    <div className="h-full p-3.5">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold">Smart Expense Tracker</p>
        <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[8px] text-action">This month</span>
      </div>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {summary.map(([k, v]) => (
          <li key={k} className={cn(panel, "px-2.5 py-2")}>
            <p className="text-[7.5px] text-muted">{k}</p>
            <p className="text-[14px] font-semibold tabular-nums">{v}</p>
          </li>
        ))}
      </ul>
      <div className="mt-2.5 grid grid-cols-[1.5fr_1fr] gap-2">
        <div className={cn(panel, "h-[150px] p-2.5")}>
          <p className="text-[8px] font-medium">Spending trend</p>
          <svg viewBox="0 0 300 70" className="mt-2 h-[100px] w-full" preserveAspectRatio="none" aria-hidden>
            <path d={`${line} L300 70 L0 70 Z`} fill="var(--accent-soft)" opacity="0.8" />
            <path d={line} fill="none" stroke="var(--action)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className={cn(panel, "h-[150px] p-2.5")}>
          <p className="text-[8px] font-medium">Budgets</p>
          <ul className="mt-2.5 space-y-2.5">
            {categories.map(([name, pct]) => (
              <li key={name}>
                <p className="flex justify-between text-[7.5px] text-muted">
                  <span>{name}</span>
                  <span>{pct}%</span>
                </p>
                <span className="mt-1 block h-1 rounded-full bg-accent-soft">
                  <span className="block h-full rounded-full bg-action" style={{ width: `${pct}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ul className={cn(panel, "mt-2.5 divide-y divide-line")}>
        {[
          ["Greenleaf Grocers", "−₹1,250"],
          ["Café Lumen", "−₹380"],
        ].map(([n, a]) => (
          <li key={n} className="flex justify-between px-2.5 py-1.5 text-[8px]">
            <span>{n}</span>
            <span className="tabular-nums">{a}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------ Entry point ------------------------------ */

/**
 * Renders a project's visual inside the 640 × 420 design box.
 * A static `screenshot` (if provided in the data) replaces the illustrative UI.
 */
export function ProjectVisualContent({ project }: { project: Project }) {
  const { visual, screenshot, title } = project;

  if (visual === "ambassador-phones") {
    return screenshot ? (
      <ProjectPhone style={{ left: 220, top: 18, transform: "scale(0.62)" }} image={screenshot} />
    ) : (
      <AmbassadorPhones />
    );
  }

  const screens = {
    "ibackoffice-dashboard": <BackOfficeDashboard />,
    "idocx-documents": <DocumentsScreen />,
    "doccraft-tools": <DocCraftScreen />,
    "expense-dashboard": <ExpenseScreen />,
  } as const;

  return (
    <div className="absolute left-0 top-[10px]">
      <LaptopMockup image={screenshot}>{screens[visual]}</LaptopMockup>
      <span className="sr-only">Illustrative interface for {title}</span>
    </div>
  );
}
