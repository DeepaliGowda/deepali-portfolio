"use client";

import { Menu } from "lucide-react";
import { useRef, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Container } from "@/components/layout/Container";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { portfolio } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

const sectionIds = portfolio.nav.map((l) => l.href.split("#")[1]);

export function Header() {
  const scrolled = useScrolled();
  const active = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-md bg-action px-4 py-2 text-action-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70]"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled
            ? "border-line bg-page/90 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <Container className="flex h-16 items-center justify-between md:h-20">
          <Logo />

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8 lg:gap-12">
              {portfolio.nav.map((link) => {
                const id = link.href.split("#")[1];
                const isActive = active === id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative inline-block py-2 text-[0.8125rem] no-underline transition-colors",
                        isActive ? "text-ink" : "text-muted hover:text-ink",
                        "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-300",
                        isActive ? "after:scale-x-100" : "after:scale-x-0",
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            <Button
              href={portfolio.contact.resumeUrl}
              arrow
              className="hidden md:inline-flex md:min-h-10 md:px-4 md:text-[0.8125rem]"
            >
              Resume
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-accent-soft md:hidden"
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </Container>
      </header>

      {menuOpen ? (
        <MobileMenu
          active={active}
          onClose={() => {
            setMenuOpen(false);
            menuButtonRef.current?.focus();
          }}
        />
      ) : null}
    </>
  );
}
