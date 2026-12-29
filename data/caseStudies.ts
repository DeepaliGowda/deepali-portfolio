/**
 * Case-study copy, keyed by project slug.
 *
 * RULES
 * - Every field is optional and a section only renders when it has content.
 *   There are no public placeholders: unfinished content is simply not shown.
 * - Only state facts the owner has confirmed. Never add metrics or achievements that
 *   aren't verified and cleared to share.
 * - `pending` holds drafted content that still needs the owner's confirmation. It is shown
 *   ONLY in `next dev` (with a "pending confirmation" badge) and never in production builds.
 */

export type ArchitectureNode = { name: string; note?: string };
export type ArchitectureLayer = { label: string; nodes: ArchitectureNode[] };
export type Architecture = {
  caption: string;
  /** Read top to bottom: each layer talks to the next. */
  layers: ArchitectureLayer[];
};

export type Challenge = { title: string; challenge: string; approach: string[] };

export type CaseStudy = {
  /** e.g. "Mobile Application · Fintech" */
  category?: string;
  info: {
    role: string;
    /** e.g. "Impacto Digifin"; omit for independent projects. */
    company?: string;
    platforms?: string;
  };
  overview?: string[];
  problem?: { intro?: string[]; points?: string[] };
  solution?: string[];
  /** My own work — kept distinct from the application's features. */
  contributions?: string[];
  features?: string[];
  architecture?: Architecture;
  challenges?: Challenge[];
  performance?: string[];
  outcomes?: string[];
  pending?: {
    architecture?: Architecture;
    performance?: string[];
  };
};

export const caseStudies: Record<string, CaseStudy> = {
  ambassador: {
    category: "Mobile Application · Fintech",
    info: {
      role: "Frontend / React Native Developer",
      company: "Impacto Digifin",
      platforms: "Android and iOS",
    },
    overview: [
      "Ambassador is a cross-platform banking application designed to digitize financial workflows and improve the accessibility of banking services.",
      "Developed within the fintech ecosystem, it focuses on reliable, intuitive and efficient mobile experiences for banking users.",
      "My work covered mobile feature development, backend service integration, application state, reusable interfaces, and contributing to performance and maintainability.",
    ],
    problem: {
      intro: [
        "Banking applications need more than a polished interface. They handle complex financial workflows, sensitive information, frequent backend calls and varying network conditions. The key challenges were:",
      ],
      points: [
        "Keeping the experience consistent across Android and iOS devices.",
        "Managing complex, API-driven application workflows.",
        "Giving clear feedback during loading, error and empty states.",
        "Keeping interfaces responsive as the application grew more complex.",
        "Delivering application improvements efficiently.",
      ],
    },
    solution: [
      "The application is built with React Native, Expo and TypeScript, and I contributed to its development.",
      "The frontend is structured around reusable components, predictable application state and API-driven workflows, which supports consistent behaviour and maintainability across both platforms.",
    ],
    contributions: [
      "Built reusable, responsive mobile components with React Native and TypeScript.",
      "Implemented application screens and navigation flows.",
      "Integrated REST APIs with Axios and handled asynchronous data operations.",
      "Managed application-level state with Redux Toolkit.",
      "Used TanStack Query for server state and API data-fetching workflows.",
      "Contributed to authentication-related application flows.",
      "Worked on over-the-air application updates using AWS S3.",
      "Implemented loading indicators, validation, error handling and empty states.",
      "Contributed to performance optimization and issue resolution.",
      "Collaborated with backend developers and the wider team to deliver features.",
    ],
    features: [
      "Cross-platform mobile experience",
      "API-driven banking workflows",
      "Reusable mobile components",
      "Application navigation",
      "Authentication flows",
      "Application state management",
      "OTA update support",
      "Responsive and accessible interfaces",
    ],
    challenges: [
      {
        title: "Cross-platform consistency",
        challenge:
          "Keeping application behaviour and UI consistent across different mobile screen sizes and platforms.",
        approach: [
          "Used reusable components, responsive layouts and platform-aware styling to keep the experience consistent while accommodating device-specific requirements.",
        ],
      },
      {
        title: "Managing application and server state",
        challenge: "Handling shared application state alongside frequently updated server data.",
        approach: [
          "Separated global client state from server state, using a tool suited to each.",
          "Redux Toolkit supported shared application state; TanStack Query supported API-driven data fetching.",
        ],
      },
      {
        title: "Application update delivery",
        challenge:
          "Delivering JavaScript-level improvements without a full native release for every compatible change.",
        approach: ["Worked with an OTA update workflow built around generated JavaScript bundles and AWS S3."],
      },
      {
        title: "API reliability",
        challenge:
          "Handling asynchronous banking workflows while keeping the feedback shown to users clear.",
        approach: [
          "Implemented loading, error and empty states, consistent API integration patterns and clear user-facing feedback.",
        ],
      },
    ],
    outcomes: [
      "This project strengthened my understanding of production-grade mobile development in the fintech domain.",
      "It gave me practical experience in cross-platform development, API-driven architecture, mobile state management, application reliability and update delivery workflows.",
    ],
    // Drafted but NOT yet confirmed — visible in `next dev` only.
    pending: {
      architecture: {
        caption: "High-level view of how the application is organised (pending confirmation).",
        layers: [
          {
            label: "React Native application",
            nodes: [
              { name: "Screens & UI components", note: "Reusable, responsive" },
              { name: "Navigation", note: "Screen flows" },
            ],
          },
          {
            label: "State",
            nodes: [
              { name: "Redux Toolkit", note: "Global client state" },
              { name: "TanStack Query", note: "Server state" },
            ],
          },
          { label: "Data access", nodes: [{ name: "Axios service layer", note: "API requests" }] },
          { label: "Backend", nodes: [{ name: "REST APIs" }] },
        ],
      },
      performance: [
        "Preventing unnecessary component re-renders.",
        "Optimizing API requests and server-state management.",
        "Reusing shared UI components.",
        "Efficient list rendering.",
        "Responsive navigation and screen interactions.",
      ],
    },
  },

  // The projects below keep only their previously verified statements until each is reviewed.
  ibackoffice: {
    category: "Web Application · Banking Operations",
    info: { role: "Frontend Developer", company: "Impacto Digifin", platforms: "Web" },
    overview: [
      "IBackOffice is a centralized banking operations portal that helps banking professionals manage internal operational activities through a digital platform.",
      "It supports workflows around loans, member applications, transactions and operational data management.",
      "My work focused on building scalable frontend interfaces, creating reusable components and simplifying complex, data-driven workflows.",
    ],
    problem: {
      intro: [
        "Banking employees regularly work with large volumes of operational data, many application screens and repetitive administrative tasks. Manual, spreadsheet-based processes make information management time-consuming and hard to maintain.",
        "The objective was to simplify these workflows through centralized, structured and intuitive interfaces.",
      ],
    },
    solution: [
      "I developed responsive web interfaces with React.js and Next.js, using reusable components that support multiple banking modules.",
      "The frontend integrates backend APIs and presents data in a structured way, with filtering, form handling and clear application feedback.",
    ],
    contributions: [
      "Developed core frontend screens for banking operations.",
      "Built interfaces for loan management, member applications and transaction workflows.",
      "Created reusable table, filter and form components.",
      "Integrated REST APIs using Axios.",
      "Managed shared application state with Redux Toolkit.",
      "Implemented loading, error and empty states.",
      "Built responsive, maintainable interfaces with Tailwind CSS.",
      "Collaborated with backend developers to integrate business workflows.",
    ],
    features: [
      "Loan management interfaces",
      "Member application management",
      "Transaction workflows",
      "Reusable data tables",
      "Search and filtering",
      "Form-based operational workflows",
      "API-driven data management",
      "Responsive dashboards",
    ],
    architecture: {
      caption:
        "High-level view of the frontend. Server rendering, caching and authentication are intentionally not shown.",
      layers: [
        { label: "Client", nodes: [{ name: "Browser" }] },
        { label: "Application", nodes: [{ name: "Next.js application" }] },
        {
          label: "Interface",
          nodes: [{ name: "Reusable UI components", note: "Tables, filters and forms" }],
        },
        {
          label: "State and data access",
          nodes: [
            { name: "Redux Toolkit", note: "Shared application state" },
            { name: "API service layer", note: "Axios requests" },
          ],
        },
        { label: "Backend", nodes: [{ name: "REST APIs" }] },
      ],
    },
    challenges: [
      {
        title: "Complex data presentation",
        challenge:
          "Displaying large amounts of banking information in an interface that stays understandable and efficient.",
        approach: [
          "Built structured tables, reusable filtering components and consistent data presentation patterns.",
        ],
      },
      {
        title: "Component reusability",
        challenge: "Several operational modules needed similar UI elements and interactions.",
        approach: [
          "Created reusable table, filter and form components, reducing duplicated code and keeping behaviour consistent across modules.",
        ],
      },
      {
        title: "API-driven workflows",
        challenge:
          "Managing loading states, asynchronous responses and errors across many operational screens.",
        approach: [
          "Used reusable API integration patterns and consistent application feedback to improve maintainability and usability.",
        ],
      },
    ],
    outcomes: [
      "The project helped simplify banking operations by bringing multiple workflows into one centralized digital interface.",
      "It strengthened my experience in enterprise frontend development, reusable component architecture, complex data handling and scalable dashboard development.",
    ],
    // Not published until the owner confirms the measurement and permission to disclose it:
    // an approximate 40% reduction in reliance on spreadsheets.
  },
  idocx: {
    category: "Web Application · Document Management",
    info: { role: "Frontend Developer", company: "Impacto Digifin", platforms: "Web" },
    overview: [
      "iDocx is a document management system that streamlines the organization and retrieval of banking-related documents.",
      "It takes a structured approach to managing member-associated records, using unique member identifiers.",
      "My contribution focused on building the document management interfaces and making document-related workflows easier to reach.",
    ],
    problem: {
      intro: [
        "Managing large volumes of member documents becomes inefficient when records are fragmented or hard to locate.",
        "Banking professionals need a reliable way to reach the right documents without repeatedly searching through manually organized records.",
      ],
    },
    solution: [
      "I built frontend interfaces that support structured document organization and member-based document retrieval.",
      "The application integrates backend services to present document information in one centralized, accessible interface.",
    ],
    contributions: [
      "Developed document management frontend modules.",
      "Built interfaces for accessing documents associated with unique member identifiers.",
      "Integrated backend APIs for document-related operations.",
      "Developed reusable document presentation components.",
      "Contributed to document retrieval and management workflows.",
      "Built responsive interfaces with React.js, Next.js and TypeScript.",
      "Implemented feedback for asynchronous operations.",
    ],
    features: [
      "Member-based document organization",
      "Centralized document management",
      "Structured document retrieval",
      "API-driven document workflows",
      "Reusable document listing interfaces",
    ],
    challenges: [
      {
        title: "Document organization",
        challenge: "Making documents reachable efficiently through structured member associations.",
        approach: ["Built interfaces around unique member identifiers and the document information provided by the backend."],
      },
      {
        title: "Asynchronous document retrieval",
        challenge: "Keeping the experience clear while document-related operations were being processed.",
        approach: ["Implemented loading and error feedback within the document management workflows."],
      },
    ],
    outcomes: [
      "The project improved my understanding of document-centric enterprise applications, structured data presentation and API-driven frontend workflows.",
    ],
    // Not published until the owner confirms it: a retrieval-time improvement from minutes to
    // seconds. Also unconfirmed, so excluded: uploads, previews, downloads, permissions, search.
  },
  doccraft: {
    category: "Web Application · PDF Utility",
    info: { role: "Independent Developer", platforms: "Web" },
    overview: [
      "DocCraft is a privacy-focused PDF utility that makes common document operations simple and accessible.",
      "Everything runs directly in the browser, and the application keeps working offline once it has loaded.",
      "I built it to explore browser-based document processing, offline web capabilities and practical frontend architecture.",
    ],
    problem: {
      intro: [
        "Many document utilities ask people to upload files to an external server, need a constant internet connection, or bury simple tasks in complicated interfaces.",
        "Anyone working with personal or confidential documents is better served by a straightforward alternative that keeps their files on their own device.",
      ],
    },
    solution: [
      "I built a browser-based PDF utility with Next.js and React, centred on client-side processing, a responsive interface and offline use.",
      "Different engines handle different jobs: pdf-lib for page-level edits, PDF.js for previews, and qpdf compiled to WebAssembly for compression and encryption. A service worker caches the application for offline use.",
    ],
    contributions: [
      "Developed the application independently, from concept to deployment.",
      "Designed and implemented the user interface.",
      "Built PDF editing, merging and splitting workflows.",
      "Implemented browser-based document processing across the tool set.",
      "Added offline functionality with a service worker.",
      "Designed reusable frontend components shared across the tools.",
      "Deployed the application on Vercel.",
    ],
    features: [
      "17 document tools, including merge, split, edit, rotate, organise, compress, protect, unlock, sign and redact",
      "Edit Word (.docx) documents as well as PDFs",
      "JPG to PDF and PDF to JPG conversion",
      "Files are processed on the device and never uploaded",
      "No account or sign-up required",
      "Works offline once loaded",
      "Responsive interface",
    ],
    challenges: [
      {
        title: "Browser-based document processing",
        challenge:
          "Running PDF operations inside browser limits while keeping the experience straightforward.",
        approach: [
          "Split the work across engines suited to each task: pdf-lib for page-level operations such as merging, splitting and rotating, PDF.js in a web worker for previews and PDF to JPG, and qpdf compiled to WebAssembly for compress, protect and unlock.",
          "Files are processed on the device, so no document needs to be sent to a server.",
        ],
      },
      {
        title: "Offline usability",
        challenge: "Keeping the tools usable when there is no internet connection.",
        approach: [
          "A Serwist service worker precaches the tool pages, the PDF.js worker, the qpdf WebAssembly module and the self-hosted fonts, so cached pages are served without a network.",
          "Limits: the first visit needs a connection to populate the cache, the worker is built for production only, and moving between pages offline is a full reload from cache rather than an in-app transition.",
        ],
      },
      {
        title: "Cross-origin isolation and self-hosting",
        challenge:
          "The WebAssembly tools need a cross-origin isolated page, which rejects any resource that isn't same-origin.",
        approach: [
          "Serves the app with the required isolation headers, and hosts fonts, images, workers and the WebAssembly module from the application itself, with no external scripts.",
        ],
      },
      {
        title: "File handling",
        challenge: "Managing file selection, processing states and user feedback across many tools.",
        approach: [
          "Designed dedicated processing workflows with clear interactions and appropriate feedback at each step.",
        ],
      },
    ],
    outcomes: [
      "This project deepened my understanding of browser capabilities, independent product development, privacy-focused design and offline web experiences.",
      "It also shows that I can take a practical problem from concept to a deployed application.",
    ],
  },
  "expense-tracker": {
    category: "Web Application · Personal Finance",
    info: { role: "Independent Developer", platforms: "Web" },
    overview: [
      "Smart Expense Tracker is a personal finance application that helps people monitor expenses, understand spending patterns and manage a budget through a simple dashboard.",
      "It turns transaction data into useful insight through organized categories, summaries and an interactive chart.",
    ],
    problem: {
      intro: [
        "Tracking expenses by hand makes it hard to see spending habits, spot the biggest categories and stay within a monthly budget.",
        "People need a straightforward way to record expenses and see their financial activity at a glance.",
      ],
    },
    solution: [
      "I built a responsive financial dashboard with Next.js, React and TypeScript. It combines expense tracking, category management, summaries and insights, and keeps everything in the browser with local storage, so there is no account and no backend.",
    ],
    contributions: [
      "Developed the application independently.",
      "Designed and implemented the financial dashboard.",
      "Built the expense workflows: add, edit and delete, with confirmation before deleting.",
      "Implemented customizable expense categories.",
      "Developed the category spending chart and the monthly summary and insight views.",
      "Implemented category and month filtering for transactions.",
      "Built budget progress and savings-goal tracking.",
      "Implemented CSV export of expenses.",
      "Persisted data in the browser with local storage.",
    ],
    features: [
      "Expense tracking with add, edit and delete",
      "Custom expense categories",
      "Spending by category chart",
      "Monthly summary and insights",
      "Budget progress",
      "Month and category filtering",
      "Monthly income tracking",
      "Savings goals",
      "CSV export",
      "Light and dark themes",
      "Local data persistence",
    ],
    architecture: {
      caption: "High-level view of the application, which runs entirely in the browser.",
      layers: [
        {
          label: "Interface",
          nodes: [
            { name: "Pages and components", note: "Dashboard, transactions, categories" },
            { name: "Recharts", note: "Category spending chart" },
          ],
        },
        {
          label: "State",
          nodes: [
            { name: "App context provider", note: "Shared application state" },
            { name: "Custom hooks", note: "Expenses, filters and theme" },
          ],
        },
        {
          label: "Calculations",
          nodes: [{ name: "Derived data", note: "Totals, monthly summaries and insights" }],
        },
        {
          label: "Storage and output",
          nodes: [
            { name: "Local storage", note: "JSON in the browser" },
            { name: "CSV export", note: "Downloaded to the device" },
          ],
        },
      ],
    },
    challenges: [
      {
        title: "Financial data transformation",
        challenge:
          "Turning individual transaction records into useful monthly summaries and category-based spending insights.",
        approach: [
          "Wrote data-processing logic that groups transactions and calculates the aggregated values the dashboard and insights display, such as month-over-month comparisons.",
        ],
      },
      {
        title: "Data persistence without a backend",
        challenge: "Letting people keep their financial records without a backend database.",
        approach: [
          "Stored the data in the browser's local storage, loading it after the page mounts and showing skeleton placeholders until it is ready.",
          "Limits: the data lives on one device and browser, and it can be lost if browser storage is cleared. CSV export provides a manual copy of expenses.",
        ],
      },
      {
        title: "Custom category management",
        challenge: "Letting people organize expenses to suit their own habits.",
        approach: [
          "Built add and remove for categories and connected them to expense entry, filtering and reporting. Duplicate categories are rejected, and a category that still has expenses can't be deleted.",
        ],
      },
    ],
    performance: [
      "Derived analytics and filtered lists are memoized, so they recompute only when their inputs change.",
      "Event handlers are kept stable to avoid unnecessary re-renders.",
    ],
    outcomes: [
      "The project strengthened my experience in dashboard development, data transformation, browser storage, financial visualizations and independent product development.",
    ],
  },
};
