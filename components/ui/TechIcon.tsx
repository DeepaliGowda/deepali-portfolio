import {
  Bell,
  Boxes,
  Cloud,
  CloudDownload,
  Code,
  Coffee,
  Database,
  HardDrive,
  Lock,
  Network,
  Route,
  Server,
  type LucideIcon,
} from "lucide-react";
import {
  siAxios,
  siClaudecode,
  siCss,
  siCursor,
  siExpo,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siJira,
  siJsonwebtokens,
  siNextdotjs,
  siReact,
  siReactquery,
  siRedux,
  siShadcnui,
  siSqlite,
  siSwr,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import { cn } from "@/lib/utils";

/**
 * Brand marks come from `simple-icons` (CC0, single colour, so they take the site's tint).
 * Technologies with no brand mark available there (Zustand, VS Code, AWS S3, Java, EAS …)
 * and concepts (Push Notifications, SSR/SSG …) fall back to a matching line icon.
 */
type Spec = { brand: SimpleIcon } | { line: LucideIcon };

const registry: Record<string, Spec> = {
  "React Native": { brand: siReact },
  Expo: { brand: siExpo },
  "Expo Router": { brand: siExpo },
  "React Navigation": { line: Route },
  "Push Notifications": { line: Bell },
  "OTA Updates": { line: CloudDownload },
  "React.js": { brand: siReact },
  "Next.js": { brand: siNextdotjs },
  HTML5: { brand: siHtml5 },
  CSS3: { brand: siCss },
  "Tailwind CSS": { brand: siTailwindcss },
  "Shadcn UI": { brand: siShadcnui },
  "SSR and SSG": { line: Server },
  JavaScript: { brand: siJavascript },
  TypeScript: { brand: siTypescript },
  Java: { line: Coffee },
  "Redux Toolkit": { brand: siRedux },
  "TanStack Query": { brand: siReactquery },
  Zustand: { line: Boxes },
  "Context API": { brand: siReact },
  SWR: { brand: siSwr },
  Axios: { brand: siAxios },
  "REST APIs": { line: Network },
  AsyncStorage: { line: HardDrive },
  MMKV: { line: Database },
  SQLite: { brand: siSqlite },
  "Secure Storage": { line: Lock },
  "JWT Authentication": { brand: siJsonwebtokens },
  Git: { brand: siGit },
  GitHub: { brand: siGithub },
  "VS Code": { line: Code },
  Cursor: { brand: siCursor },
  "Claude Code": { brand: siClaudecode },
  Jira: { brand: siJira },
  "AWS S3": { line: Cloud },
  "EAS Build": { brand: siExpo },
};

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const spec = registry[name];
  if (!spec) return null;

  if ("brand" in spec) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("shrink-0", className)}>
        <path d={spec.brand.path} />
      </svg>
    );
  }
  const Line = spec.line;
  return <Line aria-hidden strokeWidth={1.5} className={cn("shrink-0", className)} />;
}
