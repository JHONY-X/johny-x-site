import Image from "next/image";
import { ABOUT, PROFILE } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-b border-[#202b25] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#00e676]">
            01 // ABOUT
          </p>
          <h2
            id="about-heading"
            className="font-heading mt-2 text-3xl font-bold tracking-tight text-[#f1f5f2] sm:text-4xl"
          >
            Who I Am
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-7">
            {ABOUT.paragraphs.map((text, idx) => (
              <p key={idx} className="text-base leading-relaxed text-[#929d97]">
                {text}
              </p>
            ))}

            <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-3">
              {ABOUT.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#202b25] bg-[#111915] p-4"
                >
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#00bfa5]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#f1f5f2]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 xl:grid-cols-2">
            <div className="corner-frame overflow-hidden rounded-xl border border-[#202b25] bg-[#111915]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={PROFILE.portraitPath}
                  alt="Portrait of Ermias Dereje"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#202b25] bg-[#111915] p-5">
              <div>
                <h3 className="font-heading text-base font-semibold text-[#f1f5f2]">
                  Focus Areas
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {ABOUT.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2.5 text-sm text-[#929d97]"
                    >
                      <Icon
                        name="check"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#00e676]"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <blockquote className="mt-6 border-l-2 border-[#00e676] pl-3.5 text-sm font-medium text-[#f1f5f2]">
                “{ABOUT.quote}”
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
