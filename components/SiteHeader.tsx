"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
    return path === href || path.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="page-max page-pad flex h-14 items-center justify-between md:h-16">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-display text-lg tracking-tight text-ink md:text-xl">
            {site.brandZh}
          </span>
          <span className="hidden text-xs tracking-wide text-ink-muted sm:inline">
            {site.brandEn}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="主导航">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative pb-1 text-[15px] transition ${
                isActive(item.href)
                  ? "text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "关闭菜单" : "打开菜单"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">菜单</span>
          <span className="flex w-5 flex-col gap-1.5" aria-hidden>
            <span
              className={`h-px bg-ink transition ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span className={`h-px bg-ink transition ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-px bg-ink transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-line bg-bg md:hidden"
        >
          <nav className="page-pad flex flex-col gap-1 py-4" aria-label="移动导航">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-[6px] px-3 py-3 text-lg ${
                  isActive(item.href)
                    ? "bg-bg-elevated text-ink"
                    : "text-ink-muted"
                }`}
              >
                {item.label}
                <span className="ml-2 text-sm text-ink-muted/70">{item.en}</span>
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
