"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        window.scrollTo({ top: 0 });
        // Move focus to the start of the page so keyboard users don't stay at the bottom.
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className="link-arrow group -my-1 text-muted transition-colors hover:text-ink"
    >
      Back to top
      <span className="inline-flex size-8 items-center justify-center rounded-full border border-line transition-colors group-hover:bg-accent-soft">
        <ArrowUp className="size-3.5" aria-hidden />
      </span>
    </button>
  );
}
