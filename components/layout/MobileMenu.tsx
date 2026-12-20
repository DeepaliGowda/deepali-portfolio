"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Full-screen navigation dialog: focus trap, Esc to close, scroll lock. */
export function MobileMenu({
  active,
  onClose,
}: {
  active: string | null;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    // Menu is for small screens only — close if the viewport grows past it.
    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => mq.matches && onCloseRef.current();

    document.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onResize);
    };
  }, []);

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="menu-enter fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-page"
    >
      <Container className="flex h-16 shrink-0 items-center justify-between">
        <Logo />
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-accent-soft"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
      </Container>

      <Container className="flex flex-1 flex-col pb-10 pt-6">
        <nav aria-label="Mobile">
          <ul className="border-t border-line">
            {portfolio.nav.map((link) => {
              const id = link.href.split("#")[1];
              const isActive = active === id;
              return (
                <li key={link.href} className="border-b border-line">
                  <a
                    href={link.href}
                    onClick={onClose}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "flex min-h-14 items-center justify-between font-display text-2xl no-underline",
                      isActive ? "text-action" : "text-ink hover:text-action",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <Button
          href={portfolio.contact.resumeUrl}
          arrow
          onClick={onClose}
          className="mt-10 w-full"
        >
          Resume
        </Button>
      </Container>
    </div>
  );
}
