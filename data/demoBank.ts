/**
 * FICTIONAL demo data for the illustrative banking mockup.
 * No real person, account, merchant or company information.
 */

export type TxnCategory =
  | "Entertainment"
  | "Groceries"
  | "Income"
  | "Transport"
  | "Dining"
  | "Bills"
  | "Shopping";

export type Transaction = {
  id: string;
  merchant: string;
  category: TxnCategory;
  /** Positive = credit, negative = debit (₹). */
  amount: number;
  day: string;
};

export const demoUser = {
  name: "Aria Sharma",
  firstName: "Aria",
  initials: "AS",
  email: "aria.sharma@example.demo",
  tier: "Demo Savings Account",
  accountMask: "•••• 4821",
  balance: 124500,
};

export const transactions: Transaction[] = [
  { id: "t1", merchant: "Streamly", category: "Entertainment", amount: -299, day: "Today" },
  { id: "t2", merchant: "Greenleaf Grocers", category: "Groceries", amount: -1250, day: "Today" },
  { id: "t3", merchant: "Salary Credit", category: "Income", amount: 50000, day: "Yesterday" },
  { id: "t4", merchant: "Metro Card Top-up", category: "Transport", amount: -500, day: "Yesterday" },
  { id: "t5", merchant: "Café Lumen", category: "Dining", amount: -380, day: "Dec 18" },
  { id: "t6", merchant: "Electricity Bill", category: "Bills", amount: -1840, day: "Dec 17" },
  { id: "t7", merchant: "Bookshop Refund", category: "Shopping", amount: 650, day: "Dec 16" },
];

const inr = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatINR(value: number, { signed = false } = {}) {
  const sign = value < 0 ? "−" : signed ? "+" : "";
  return `${sign}₹${inr.format(Math.abs(value))}`;
}
