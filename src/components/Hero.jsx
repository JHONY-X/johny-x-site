"use client";

import { PROFILE } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

export function Hero({ onOpenTerminal, onOpenPalette }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#202b25] py-16 sm:py-24 lg:py-28"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#00e676]/[0.07] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="animate-fade-up lg:col-span-7">
          <p className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#202b25] bg-[#111915]/90 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#00e676]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00e676]" aria-hidden="true" />
            {PROFILE.eyebrow}
          </p>

          <h1 className="font-heading mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-[#f1f5f2] sm:text-5xl lg:text-[3.4rem]">
            Engineering Digital Experiences.{" "}
            <span className="bg-gradient-to-r from-[#00e676] to-[#00bfa5] bg-clip-text text-transparent">
              Exploring Web Security.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#929d97] sm:text-lg">
            {PROFILE.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#00e676] px-5 py-3 text-sm font-semibold text-[#080b0a] transition-all hover:bg-[#34f093]"
            >
              <span>Explore My Work</span>
              <Icon name="arrow-right" className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resumePath}
              download="Ermias_Dereje_CV.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-[#202b25] bg-[#111915] px-5 py-3 text-sm font-medium text-[#f1f5f2] transition-colors hover:border-[#00e676]/60 hover:text-[#00e676]"
            >
              <Icon name="download" className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[#929d97]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#00e676]"
            >
              <Icon name="github" className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <span className="text-[#202b25]" aria-hidden="true">
              /
            </span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#00e676]"
            >
              <Icon name="linkedin" className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <span className="text-[#202b25]" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={onOpenPalette}
              className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[#929d97] transition-colors hover:text-[#00e676]"
            >
              <Icon name="search" className="h-3.5 w-3.5" />
              <span>Press Ctrl+K</span>
            </button>
          </div>
        </div>

        {/* Subtle interactive terminal card */}
        <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: "100ms" }}>
          <div className="corner-frame overflow-hidden rounded-xl border border-[#202b25] bg-[#0d1210] shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between border-b border-[#202b25] bg-[#111915] px-4 py-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#202b25]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#202b25]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#00e676]/70" />
              </div>
              <span className="font-mono-tech text-[11px] text-[#929d97]">
                jhony-x@portfolio:~
              </span>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="font-mono-tech text-[11px] text-[#00e676] transition-opacity hover:opacity-80"
              >
                launch ↗
              </button>
            </div>

            <div className="font-mono-tech space-y-3 p-5 text-[13px] leading-relaxed">
              <div>
                <p className="text-[#929d97]">
                  <span className="text-[#00e676]">$</span> whoami
                </p>
                <p className="mt-1 text-[#f1f5f2]">
                  Ermias Dereje — Founder of JHONY-X
                </p>
              </div>
              <div>
                <p className="text-[#929d97]">
                  <span className="text-[#00e676]">$</span> cat focus.json
                </p>
                <p className="mt-1 text-[#00bfa5]">
                  {`["Software Engineering", "Flutter", "Python", "Web Security"]`}
                </p>
              </div>
              <div>
                <p className="text-[#929d97]">
                  <span className="text-[#00e676]">$</span> echo $PHILOSOPHY
                </p>
                <p className="mt-1 text-base font-semibold text-[#f1f5f2]">
                  {PROFILE.tagline}
                  <span className="terminal-cursor ml-1.5 inline-block h-4 w-2 bg-[#00e676] align-middle" />
                </p>
              </div>

              <div className="border-t border-[#202b25] pt-3">
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#202b25] bg-[#111915] px-3 py-2 text-xs text-[#f1f5f2] transition-colors hover:border-[#00e676]/60 hover:text-[#00e676]"
                >
                  <Icon name="terminal" className="h-3.5 w-3.5 text-[#00e676]" />
                  <span>Open Interactive Terminal</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
