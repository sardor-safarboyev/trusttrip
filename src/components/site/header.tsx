"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Plus, X } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { LangToggle } from "@/components/site/lang-toggle";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/format";
import { DEMO_DISCLAIMER } from "@/lib/taxonomy";

const navItems = [
  { href: "/", label: "Explore" },
  { href: "/trust", label: "How trust works" },
  { href: "/venue", label: "For venues" },
  { href: "/contributions", label: "My reports" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <header className="glass sticky top-0 z-40 border-b border-line/80">
        <div className="page-shell flex h-[4.4rem] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/" || pathname.startsWith("/explore")
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-[0.82rem] font-semibold transition",
                    active
                      ? "text-ink"
                      : "text-ink-muted hover:bg-paper-deep/60 hover:text-ink",
                  )}
                >
                  {item.label}
                  {active ? (
                    <span className="absolute inset-x-3 -bottom-[1.29rem] h-[2px] bg-lake" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LangToggle />
            <Link
              href="/"
              className={cn(
                buttonStyles({ variant: "ghost", size: "sm" }),
                "hidden sm:inline-flex lg:hidden",
              )}
            >
              Explore
            </Link>
            <Link
              href="/report"
              className={cn(
                buttonStyles({ variant: "primary", size: "sm" }),
                "hidden sm:inline-flex",
              )}
            >
              <Plus className="size-4" aria-hidden="true" />
              Report a visit
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-paper-soft text-ink transition hover:bg-paper-deep lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      ) : null}

      <div
        ref={panelRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "fixed inset-y-0 right-0 z-[60] flex w-[min(88vw,25rem)] flex-col bg-paper-soft shadow-float transition-transform duration-300 lg:hidden",
          open ? "translate-x-0" : "pointer-events-none translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <Logo />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-paper text-ink transition hover:bg-paper-deep"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="flex flex-1 flex-col gap-1 px-4 py-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-semibold text-ink transition hover:bg-paper-deep"
            >
              {item.label}
              <ArrowUpRight className="size-4 text-ink-muted" aria-hidden="true" />
            </Link>
          ))}
          <Link
            href="/report"
            onClick={() => setOpen(false)}
            className={cn(buttonStyles({ variant: "primary", size: "lg" }), "mt-4")}
          >
            <Plus className="size-4" aria-hidden="true" />
            Report a visit
          </Link>
        </nav>
        <div className="border-t border-line p-5">
          <p className="text-xs leading-5 text-ink-muted">{DEMO_DISCLAIMER}</p>
          <Link href="/trust" className="mt-2 inline-block text-xs font-bold underline underline-offset-4">
            Read the trust method
          </Link>
        </div>
      </div>
    </>
  );
}
