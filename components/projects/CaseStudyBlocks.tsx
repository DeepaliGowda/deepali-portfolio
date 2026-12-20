import type { ReactNode } from "react";
import type { Block } from "@/data/caseStudies";
import { cn } from "@/lib/utils";

/** Visible, clearly-marked slot for content that still needs to be written. */
export function Placeholder({ hint }: { hint: string }) {
  return (
    <p className="rounded-md border border-dashed border-accent/60 bg-accent-soft/30 px-4 py-3 text-[0.9375rem] text-muted">
      <span className="eyebrow mr-2 uppercase tracking-wider text-action">To be added</span>
      {hint}
    </p>
  );
}

const isTodo = (b: Block): b is { todo: string } => typeof b !== "string";

/** Paragraphs (strings) and placeholders. */
export function Blocks({ blocks, className }: { blocks: Block[]; className?: string }) {
  return (
    <div className={cn("space-y-4 text-muted", className)}>
      {blocks.map((b, i) =>
        isTodo(b) ? <Placeholder key={i} hint={b.todo} /> : <p key={i}>{b}</p>,
      )}
    </div>
  );
}

/** Bulleted list with the site's dash markers; placeholders render as their own row. */
export function BlockList({ blocks }: { blocks: Block[] }) {
  const items = blocks.filter((b): b is string => !isTodo(b));
  const todos = blocks.filter(isTodo);
  return (
    <div className="space-y-4">
      {items.length > 0 ? (
        <ul className="grid gap-x-10 gap-y-2.5 text-muted md:grid-cols-2">
          {items.map((item) => (
            <li
              key={item}
              className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent"
            >
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      {todos.map((t) => (
        <Placeholder key={t.todo} hint={t.todo} />
      ))}
    </div>
  );
}

/** Editorial row: small serif label on the left, content on the right. */
export function CaseStudySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="scroll-reveal grid gap-5 border-t border-line pt-10 md:grid-cols-[13rem_1fr] md:gap-12 lg:grid-cols-[16rem_1fr]"
    >
      <h2 id={id} className="text-[1.5rem] leading-tight md:text-[1.75rem]">
        {title}
      </h2>
      <div className="max-w-3xl">{children}</div>
    </section>
  );
}
