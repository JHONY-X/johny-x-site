import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="border-t border-[#202b25] bg-[#0d1210]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link
            href="/#home"
            className="flex items-center gap-2 font-heading text-sm font-bold tracking-[0.08em] text-[#f1f5f2]"
          >
            <Icon name="code" className="h-4 w-4 text-[#00e676]" />
            <span>{PROFILE.brand}</span>
          </Link>
          <span className="text-[#202b25]" aria-hidden="true">
            |
          </span>
          <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#00e676]">
            {PROFILE.tagline}
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs text-[#929d97]">
          <a href="#about" className="transition-colors hover:text-[#f1f5f2]">
            About
          </a>
          <a href="#projects" className="transition-colors hover:text-[#f1f5f2]">
            Projects
          </a>
          <a href="#research" className="transition-colors hover:text-[#f1f5f2]">
            Research
          </a>
          <a href="#contact" className="transition-colors hover:text-[#f1f5f2]">
            Contact
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#202b25] bg-[#111915] text-[#00e676] transition-colors hover:border-[#00e676]"
          >
            <Icon name="arrow-up" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
