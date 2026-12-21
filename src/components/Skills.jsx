import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

const LEVEL_STYLES = {
  Primary: "border-[#00e676]/40 bg-[#00e676]/10 text-[#00e676]",
  Applied: "border-[#00bfa5]/35 bg-[#00bfa5]/10 text-[#00bfa5]",
  Learning: "border-[#202b25] bg-[#0d1210] text-[#929d97]",
  Coursework: "border-[#202b25] bg-[#0d1210] text-[#929d97]",
  "Lab Env": "border-[#00e676]/30 bg-[#0d1210] text-[#f1f5f2]",
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-16 border-b border-[#202b25] bg-[#0d1210]/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#00e676]">
              02 // TECHNICAL ARSENAL
            </p>
            <h2
              id="skills-heading"
              className="font-heading mt-2 text-3xl font-bold tracking-tight text-[#f1f5f2] sm:text-4xl"
            >
              Skills &amp; Tooling
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#929d97]">
            Grouped by practical context—no arbitrary percentages, only honest
            experience across coursework, projects, and active learning.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-xl border border-[#202b25] bg-[#111915] p-6 transition-colors hover:border-[#00e676]/40"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#202b25] bg-[#0d1210] text-[#00e676]">
                  <Icon name={category.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-[#f1f5f2]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#929d97]">{category.note}</p>
                </div>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#202b25] bg-[#0d1210] px-3 py-1.5 text-sm text-[#f1f5f2]"
                  >
                    <span>{skill.name}</span>
                    <span
                      className={`font-mono-tech rounded border px-1.5 py-0.5 text-[10px] ${
                        LEVEL_STYLES[skill.level] || LEVEL_STYLES.Learning
                      }`}
                    >
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
