import type { CSSProperties } from "react";
import { TechIcon } from "@/components/ui/TechIcon";
import { coreStack } from "@/data/skills";

/** The six headline technologies: logos and names on the page, no cards. */
export function CoreStack() {
  return (
    <div>
      <h3 id="core-stack-title" className="text-2xl md:text-3xl">
        My core stack.
      </h3>
      <ul
        aria-labelledby="core-stack-title"
        className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6"
      >
        {coreStack.map((tech, i) => (
          <li key={tech.name} style={{ "--i": i } as CSSProperties} className="scroll-reveal">
            <a
              href={tech.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 text-center no-underline hover:no-underline"
            >
              <TechIcon
                name={tech.icon}
                className="size-12 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 md:size-14"
              />
              <span className="text-[0.9375rem] text-ink transition-colors group-hover:text-action">
                {tech.name}
                <span className="sr-only"> (official site, opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
