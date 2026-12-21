"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

export function Navbar({ onOpenTerminal, onOpenPalette }) {
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#202b25] bg-[#080b0a]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/#home"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-2.5 text-base font-bold tracking-[0.08em] text-[#f1f5f2] transition-colors hover:text-[#00e676]"
          aria-label="JHONY-X, back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00e676]/40 bg-[#111915] text-[#00e676]">
            <Icon name="code" className="h-4 w-4" />
          </span>
          <span className="font-heading">{PROFILE.brand}</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#111915] text-[#00e676]"
                        : "text-[#929d97] hover:bg-[#111915]/70 hover:text-[#f1f5f2]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 rounded-lg border border-[#202b25] bg-[#0d1210] px-2.5 py-1.5 text-xs text-[#929d97] transition-colors hover:border-[#00e676]/50 hover:text-[#f1f5f2]"
            aria-label="Open command palette"
            title="Command Palette (Ctrl+K)"
          >
            <Icon name="search" className="h-3.5 w-3.5" />
            <span className="font-mono-tech hidden xl:inline">Search</span>
            <kbd className="font-mono-tech rounded border border-[#202b25] bg-[#111915] px-1.5 py-0.5 text-[10px] text-[#929d97]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#202b25] bg-[#0d1210] text-[#929d97] transition-colors hover:border-[#00e676]/50 hover:text-[#00e676]"
            aria-label="Open interactive terminal"
            title="Open Terminal"
          >
            <Icon name="terminal" className="h-4 w-4" />
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#929d97] transition-colors hover:bg-[#111915] hover:text-[#f1f5f2]"
            aria-label="GitHub profile"
          >
            <Icon name="github" className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#929d97] transition-colors hover:bg-[#111915] hover:text-[#f1f5f2]"
            aria-label="LinkedIn profile"
          >
            <Icon name="linkedin" className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.resumePath}
            download="Ermias_Dereje_CV.pdf"
            className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-[#00e676]/60 bg-[#00e676]/10 px-3 py-1.5 text-xs font-semibold text-[#00e676] transition-colors hover:bg-[#00e676] hover:text-[#080b0a]"
          >
            <Icon name="download" className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#202b25] bg-[#0d1210] text-[#929d97]"
            aria-label="Open search and commands"
          >
            <Icon name="search" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#202b25] bg-[#0d1210] text-[#00e676]"
            aria-label="Open terminal"
          >
            <Icon name="terminal" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#202b25] bg-[#0d1210] text-[#f1f5f2]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <Icon name={mobileOpen ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div
        className="h-[2px] w-full bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#00e676] to-[#00bfa5] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Mobile navigation menu */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-[#202b25] bg-[#0d1210] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeId === item.id
                      ? "bg-[#111915] text-[#00e676]"
                      : "text-[#f1f5f2] hover:bg-[#111915]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#202b25] pt-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#202b25] bg-[#111915] px-3 py-2 text-xs text-[#f1f5f2]"
            >
              <Icon name="github" className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#202b25] bg-[#111915] px-3 py-2 text-xs text-[#f1f5f2]"
            >
              <Icon name="linkedin" className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={PROFILE.resumePath}
              download="Ermias_Dereje_CV.pdf"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#00e676] px-3 py-2 text-xs font-semibold text-[#080b0a]"
            >
              <Icon name="download" className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
