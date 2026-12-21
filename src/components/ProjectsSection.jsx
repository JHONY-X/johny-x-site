"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROJECT_CATEGORIES, PROJECTS, PROFILE } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(selectedCategory));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 border-b border-[#202b25] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#00e676]">
              03 // FEATURED PROJECTS
            </p>
            <h2
              id="projects-heading"
              className="font-heading mt-2 text-3xl font-bold tracking-tight text-[#f1f5f2] sm:text-4xl"
            >
              Selected Work
            </h2>
          </div>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00e676] transition-colors hover:text-[#34f093]"
          >
            <span>All repositories on GitHub</span>
            <Icon name="arrow-right" className="h-4 w-4" />
          </a>
        </div>

        {/* Category filters */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? "border-[#00e676] bg-[#00e676]/15 text-[#00e676]"
                    : "border-[#202b25] bg-[#111915] text-[#929d97] hover:border-[#00e676]/40 hover:text-[#f1f5f2]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#202b25] bg-[#111915] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00e676]/50"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="relative block aspect-[16/9] w-full overflow-hidden border-b border-[#202b25] bg-[#080b0a]"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#00bfa5]">
                      {project.category}
                    </p>
                    <h3 className="font-heading mt-1 text-xl font-bold text-[#f1f5f2]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-[#00e676]"
                      >
                        {project.title}
                      </Link>
                    </h3>
                  </div>
                  <span
                    className={`font-mono-tech shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${
                      project.status === "Ongoing"
                        ? "border-[#00e676]/40 bg-[#00e676]/10 text-[#00e676]"
                        : "border-[#202b25] bg-[#0d1210] text-[#929d97]"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="mt-1 text-xs font-medium text-[#929d97]">
                  {project.role}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#929d97]">
                  {project.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="font-mono-tech rounded border border-[#202b25] bg-[#0d1210] px-2.5 py-1 text-[11px] text-[#f1f5f2]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-[#202b25] pt-4 text-sm font-medium mt-6">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-[#00e676] transition-colors hover:text-[#34f093]"
                  >
                    <span>View Details</span>
                    <Icon name="arrow-right" className="h-3.5 w-3.5" />
                  </Link>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#f1f5f2] transition-colors hover:text-[#00e676]"
                  >
                    <Icon name="github" className="h-4 w-4" />
                    <span>Code</span>
                  </a>

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#00bfa5] transition-colors hover:text-[#00e676]"
                    >
                      <Icon name="external" className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="font-mono-tech ml-auto text-[11px] text-[#929d97]/75">
                      No live demo
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 rounded-xl border border-[#202b25] bg-[#111915] p-10 text-center">
            <p className="text-sm text-[#929d97]">
              No projects match this category yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
