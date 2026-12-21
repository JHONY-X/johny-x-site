import { RESEARCH_TOPICS, RESEARCH_WRITEUPS } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

export function ResearchSection() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="scroll-mt-16 border-b border-[#202b25] bg-[#0d1210]/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#00e676]">
              04 // SECURITY RESEARCH &amp; LABS
            </p>
            <h2
              id="research-heading"
              className="font-heading mt-2 text-3xl font-bold tracking-tight text-[#f1f5f2] sm:text-4xl"
            >
              Web Security Notes
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#929d97]">
            Dedicated space for original, authorized lab writeups. No fabricated
            CVEs, bug bounties, or unverified findings.
          </p>
        </div>

        {/* Research focus topics */}
        <div className="mb-8 flex flex-wrap gap-2">
          {RESEARCH_TOPICS.map((topic) => (
            <span
              key={topic}
              className="font-mono-tech rounded-lg border border-[#202b25] bg-[#111915] px-3 py-1.5 text-xs text-[#929d97]"
            >
              {topic}
            </span>
          ))}
        </div>

        {RESEARCH_WRITEUPS.length === 0 ? (
          <div className="corner-frame rounded-xl border border-[#202b25] bg-[#111915] p-8 sm:p-10">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#00e676]/30 bg-[#0d1210] text-[#00e676]">
                <Icon name="lock" className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <p className="font-mono-tech text-xs uppercase tracking-wider text-[#00bfa5]">
                  Lab Notebook · Initializing
                </p>
                <h3 className="font-heading text-xl font-semibold text-[#f1f5f2]">
                  Authorized Lab Writeups Coming Soon
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-[#929d97]">
                  I am currently documenting foundational web security exercises
                  conducted strictly inside authorized learning environments
                  (Kali Linux &amp; Parrot Security OS). Each published writeup
                  will cover overview, lab environment, methodology, findings,
                  mitigation, and references.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {RESEARCH_WRITEUPS.map((writeup) => (
              <article
                key={writeup.slug}
                className="rounded-xl border border-[#202b25] bg-[#111915] p-6"
              >
                <p className="font-mono-tech text-[11px] text-[#00bfa5]">
                  {writeup.category} · {writeup.date}
                </p>
                <h3 className="font-heading mt-2 text-lg font-semibold text-[#f1f5f2]">
                  {writeup.title}
                </h3>
                <p className="mt-2 text-sm text-[#929d97]">{writeup.overview}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
