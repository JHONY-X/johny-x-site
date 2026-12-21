import { EXPERIENCE } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

function iconForType(type) {
  if (type === "education") return "cap";
  if (type === "training") return "code";
  return "briefcase";
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-16 border-b border-[#202b25] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#00e676]">
            05 // EXPERIENCE &amp; EDUCATION
          </p>
          <h2
            id="experience-heading"
            className="font-heading mt-2 text-3xl font-bold tracking-tight text-[#f1f5f2] sm:text-4xl"
          >
            Background
          </h2>
        </div>

        <ol className="relative space-y-8 border-l border-[#202b25] pl-6 sm:pl-9">
          {EXPERIENCE.map((item) => (
            <li key={item.organization} className="relative">
              <span
                className="absolute -left-[33px] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#00e676]/50 bg-[#111915] text-[#00e676] sm:-left-[45px]"
                aria-hidden="true"
              >
                <Icon name={iconForType(item.type)} className="h-4 w-4" />
              </span>

              <div className="rounded-xl border border-[#202b25] bg-[#111915] p-6 transition-colors hover:border-[#00e676]/35">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#f1f5f2] sm:text-xl">
                      {item.organization}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#00e676]">
                      {item.role}
                    </p>
                  </div>
                  <div className="font-mono-tech text-xs text-[#929d97] sm:text-right">
                    <p>{item.period}</p>
                    <p className="mt-0.5">{item.location}</p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#929d97]">
                  {item.description}
                </p>

                {item.points.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-[#202b25] pt-4">
                    {item.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-[#929d97]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00e676]"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
