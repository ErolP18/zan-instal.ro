"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-bg-elevated/85 backdrop-blur-lg">
      <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-text"
          onClick={() => setOpen(false)}
        >
          ZAN Instal
        </Link>

        <nav
          className={`absolute inset-x-0 top-full border-b border-border bg-bg-elevated px-5 py-4 lg:static lg:border-0 lg:bg-transparent lg:p-0 ${
            open ? "block" : "hidden lg:block"
          }`}
          aria-label="Principal"
        >
          <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-7">
            {nav.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block rounded-lg px-2 py-2 text-sm transition-colors lg:py-1 ${
                      active
                        ? "font-medium text-accent"
                        : "text-text-soft hover:text-text"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={site.phoneHref}
            className="inline-block max-w-[9.5rem] truncate py-1.5 text-xs font-semibold text-cool hover:underline sm:max-w-none sm:text-sm"
          >
            {site.phone}
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-text px-4 py-2 text-sm font-medium text-bg-elevated transition hover:bg-cool"
          >
            Ofertă
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border lg:hidden"
            aria-expanded={open}
            aria-label="Meniu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="1.75" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
