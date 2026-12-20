/**
 * Case-study copy, keyed by project slug.
 *
 * RULES
 * - Only state facts that come from the project's own description / stack.
 * - Anything unverified is a `todo("…")` placeholder. It renders as a dashed
 *   "To be added" box on the page — replace it with real text when ready.
 * - Never add metrics, user counts or achievements that aren't verified.
 */

export type Todo = { todo: string };
export type Block = string | Todo;
export const todo = (hint: string): Todo => ({ todo: hint });

export type CaseStudy = {
  /** Shown after the project's own description. */
  overview: Block[];
  role: Block[];
  responsibilities: Block[];
  problem: Block[];
  solution: Block[];
  features: Block[];
  implementation: Block[];
  challenges: { challenge: Block; solution: Block }[];
  performance: Block[];
  outcomes: Block[];
};

const common = {
  overview: [todo("Extended overview — context, team, timeline and your contribution.")],
  role: [todo("Your role on this project (title, team size, duration).")],
  responsibilities: [todo("Your responsibilities on this project.")],
  implementation: [
    todo("Technical implementation — architecture, state management, data fetching, navigation and tooling, as actually built."),
  ],
  challenges: [
    {
      challenge: todo("A real technical challenge you faced."),
      solution: todo("How you solved it."),
    },
  ],
  performance: [todo("Performance considerations you actually addressed (no unverified claims).")],
  outcomes: [todo("Outcomes and learnings — qualitative unless a metric is verified and cleared to share.")],
} satisfies Partial<CaseStudy>;

export const caseStudies: Record<string, CaseStudy> = {
  ambassador: {
    ...common,
    problem: [
      "The project set out to simplify financial operations and give banking users efficient digital workflows.",
      todo("The specific problems, constraints and user needs behind it."),
    ],
    solution: [
      "A cross-platform banking application built with React Native, Expo and TypeScript.",
      todo("How the solution addressed those problems."),
    ],
    features: [
      "Cross-platform mobile experience for banking users",
      "Efficient digital workflows for everyday financial operations",
      todo("Further key features and screens."),
    ],
  },
  ibackoffice: {
    ...common,
    problem: [
      "Banking operations teams needed one place to streamline internal workflows, loan management, member applications and transactions.",
      todo("The specific problems and constraints behind it."),
    ],
    solution: [
      "A centralized banking operations portal built with React.js, Next.js, TypeScript, Redux Toolkit and Tailwind CSS.",
      todo("How the solution addressed those problems."),
    ],
    features: [
      "Loan management",
      "Member applications",
      "Transactions",
      "Streamlined internal workflows",
      todo("Further key features and screens."),
    ],
  },
  idocx: {
    ...common,
    problem: [
      "Banking-related documents needed to be easier to organize, store and retrieve.",
      todo("The specific problems and constraints behind it."),
    ],
    solution: [
      "A document management system built with React.js, Next.js and TypeScript, working with REST APIs.",
      todo("How the solution addressed those problems."),
    ],
    features: [
      "Document organization",
      "Document storage",
      "Document retrieval",
      todo("Further key features and screens."),
    ],
  },
  doccraft: {
    ...common,
    problem: [
      "DocCraft starts from a simple premise: working with PDFs should not require handing your documents to anyone.",
      todo("Any additional context on why you built it."),
    ],
    solution: [
      "A privacy-focused PDF utility platform that performs PDF operations directly in the browser, including offline functionality.",
      todo("How the solution addressed that premise."),
    ],
    features: [
      "Merge PDF",
      "Split PDF",
      "Edit PDF",
      "PDF operations run directly in the browser",
      "Offline functionality",
      todo("Further key features."),
    ],
  },
  "expense-tracker": {
    ...common,
    problem: [
      "The goal was a personal finance dashboard that makes it easy to track expenses, manage budgets and understand spending patterns.",
      todo("Any additional context on why you built it."),
    ],
    solution: [
      "A personal finance dashboard built with Next.js, React.js and Tailwind CSS that keeps its data in Local Storage and presents spending through interactive visualizations.",
      todo("How the solution addressed that goal."),
    ],
    features: [
      "Expense tracking",
      "Budget management",
      "Interactive spending visualizations",
      "Data stored in the browser with Local Storage",
      todo("Further key features."),
    ],
  },
};
