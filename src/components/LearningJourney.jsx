import { LEARNING_JOURNEY } from "@/data/portfolio";

const STATUS_BADGE = {
  Completed: "border-[#00bfa5]/40 bg-[#00bfa5]/10 text-[#00bfa5]",
  Ongoing: "border-[#00e676]/45 bg-[#00e676]/10 text-[#00e676]",
  Goal: "border-[#202b25] bg-[#0d1210] text-[#929d97]",
};

export function LearningJourney() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="scroll-mt-16 border-b border-[#202b25] bg-[#0d1210]/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#00e676]">
            06 // LEARNING JOURNEY
          </p>
          <h2
            id="journey-heading"
            className="font-heading mt-2 text-3xl font-bold tracking-tight text-[#f1f5f2] sm:text-4xl"
          >
            Milestones &amp; Direction
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {LEARNING_JOURNEY.map((item) => (
            <a
              key={item.title}
              href={item.link}
              className="group flex flex-col justify-between rounded-xl border border-[#202b25] bg-[#111915] p-5 transition-colors hover:border-[#00e676]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#929d97]">
                    {item.category}
                  </span>
                  <span
                    className={`font-mono-tech rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                      STATUS_BADGE[item.status] || STATUS_BADGE.Goal
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="font-heading mt-3 text-base font-semibold text-[#f1f5f2] transition-colors group-hover:text-[#00e676]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#929d97]">
                  {item.description}
                </p>
              </div>
              <p className="font-mono-tech mt-4 text-[11px] text-[#00bfa5]">
                {item.timeframe}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
