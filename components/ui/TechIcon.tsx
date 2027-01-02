import { Cloud, CloudDownload, Cog, Gauge, Network, Route, type LucideIcon } from "lucide-react";
import {
  siAxios,
  siCss,
  siExpo,
  siGit,
  siJavascript,
  siNextdotjs,
  siReact,
  siReactquery,
  siRedux,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import { cn } from "@/lib/utils";

/**
 * Brand marks come from `simple-icons` (CC0, single colour, so they take the site's tint).
 * Technologies with no brand mark there, and concepts, fall back to a matching line icon.
 */
type Spec = { brand: SimpleIcon } | { line: LucideIcon };

const registry: Record<string, Spec> = {
  "React Native": { brand: siReact },
  Expo: { brand: siExpo },
  "React Navigation": { line: Route },
  "OTA Updates": { line: CloudDownload },
  "React.js": { brand: siReact },
  "Next.js": { brand: siNextdotjs },
  "HTML5 & CSS3": { brand: siCss },
  "Tailwind CSS": { brand: siTailwindcss },
  JavaScript: { brand: siJavascript },
  TypeScript: { brand: siTypescript },
  "Redux Toolkit": { brand: siRedux },
  "TanStack Query": { brand: siReactquery },
  Axios: { brand: siAxios },
  "REST APIs": { line: Network },
  Git: { brand: siGit },
  "AWS S3": { line: Cloud },
  "Service Workers": { line: Cog },
  "Performance Optimization": { line: Gauge },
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
