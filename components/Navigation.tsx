"use client";

// Site header: their wordmark, five plain links (Kindling navigation rule) and
// the main action, "Hours & directions", which isn't part of the menu. On
// phones the links move into a full-screen menu that locks the page and closes
// on Escape.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Wordmark from "@/components/Wordmark";
import { mainAction, nc, navLinks } from "@/lib/northern-curiosity";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const close = () => setOpen(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-page/95 backdrop-blur">
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Link href="/" onClick={close} aria-label={`${nc.shortName}, home`} className="shrink-0 text-[17px]">
            <Wordmark align="left" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`text-[15px] font-bold underline-offset-[7px] hover:underline ${isActive(l.href) ? "underline decoration-2 decoration-glow" : ""}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link href={mainAction.href} onClick={close} className="btn btn-sm label hidden sm:inline-flex">
              {mainAction.label}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="phone-menu"
              className={`flex h-11 w-11 items-center justify-center rounded-[8px] border-[1.6px] border-lettering transition-colors lg:hidden ${open ? "bg-lettering" : "bg-paper"}`}
            >
              <span className="relative block h-3.5 w-5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="absolute left-0 block h-[2px] w-full rounded-full transition-all duration-200"
                    style={{
                      top: i * 6,
                      background: open ? "var(--plank-cream)" : "var(--lettering)",
                      opacity: open && i === 1 ? 0 : 1,
                      transform: open ? (i === 0 ? "translateY(6px) rotate(45deg)" : i === 2 ? "translateY(-6px) rotate(-45deg)" : "none") : "none",
                    }}
                  />
                ))}
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="phone-menu"
        className={`fixed inset-0 z-40 overflow-y-auto bg-page transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex min-h-full flex-col px-6 pb-10 pt-[100px]">
          <nav aria-label="Main" className="flex-1">
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={close}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`display block py-2 text-[38px] ${isActive(l.href) ? "text-ember-ink" : ""}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={mainAction.href} onClick={close} className="btn label mt-8">
              {mainAction.label}
            </Link>
          </nav>
          <div className="mt-10 border-t border-line pt-5 text-muted">
            <p>Lewiston &amp; Fairview, Michigan</p>
          </div>
        </div>
      </div>
    </>
  );
}
