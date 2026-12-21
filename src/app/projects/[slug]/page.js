import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PROJECTS, PROFILE } from "@/data/portfolio";
import { Icon } from "@/components/Icons";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | JHONY-X`,
      description: project.summary,
      url: `${PROFILE.siteUrl}/projects/${project.slug}`,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#080b0a] text-[#f1f5f2]">
      <header className="sticky top-0 z-30 border-b border-[#202b25] bg-[#080b0a]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#929d97] transition-colors hover:text-[#00e676]"
          >
            <Icon name="arrow-left" className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>
          <Link
            href="/"
            className="font-heading text-sm font-bold tracking-[0.08em] text-[#f1f5f2]"
          >
            {PROFILE.brand}
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#00bfa5]">
            {project.category}
          </span>
          <span className="text-[#202b25]" aria-hidden="true">
            /
          </span>
          <span className="font-mono-tech rounded-full border border-[#00e676]/40 bg-[#00e676]/10 px-2.5 py-0.5 text-[11px] text-[#00e676]">
            {project.status}
          </span>
        </div>

        <h1 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#f1f5f2] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 text-base text-[#00bfa5] sm:text-lg">
          {project.subtitle} · {project.role}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#00e676] px-4 py-2.5 text-sm font-semibold text-[#080b0a] transition-colors hover:bg-[#34f093]"
          >
            <Icon name="github" className="h-4 w-4" />
            <span>View Repository</span>
          </a>
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#202b25] bg-[#111915] px-4 py-2.5 text-sm font-medium text-[#f1f5f2] transition-colors hover:border-[#00e676]/50 hover:text-[#00e676]"
            >
              <Icon name="external" className="h-4 w-4" />
              <span>Live Demo</span>
            </a>
          ) : (
            <span className="font-mono-tech inline-flex items-center rounded-lg border border-[#202b25] bg-[#111915] px-4 py-2.5 text-xs text-[#929d97]">
              Live demo unavailable
            </span>
          )}
        </div>

        {/* Preview Image */}
        <div className="corner-frame mt-8 overflow-hidden rounded-xl border border-[#202b25] bg-[#111915]">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={project.image}
              alt={`${project.title} illustration`}
              fill
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Tech stack */}
        <div className="mt-8 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded-lg border border-[#202b25] bg-[#111915] px-3 py-1.5 text-xs text-[#f1f5f2]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Case study sections */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-[#202b25] bg-[#111915] p-6 md:col-span-2">
            <h2 className="font-heading text-xl font-bold text-[#f1f5f2]">
              Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#929d97] sm:text-base">
              {project.overview}
            </p>
          </section>

          <section className="rounded-xl border border-[#202b25] bg-[#111915] p-6">
            <h2 className="font-heading text-lg font-bold text-[#f1f5f2]">
              Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#929d97]">
              {project.problem}
            </p>
          </section>

          <section className="rounded-xl border border-[#202b25] bg-[#111915] p-6">
            <h2 className="font-heading text-lg font-bold text-[#f1f5f2]">
              Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#929d97]">
              {project.solution}
            </p>
          </section>

          <section className="rounded-xl border border-[#202b25] bg-[#111915] p-6 md:col-span-2">
            <h2 className="font-heading text-lg font-bold text-[#f1f5f2]">
              Architecture
            </h2>
            <p className="font-mono-tech mt-3 text-xs leading-relaxed text-[#00bfa5] sm:text-sm">
              {project.architecture}
            </p>
          </section>

          <section className="rounded-xl border border-[#202b25] bg-[#111915] p-6">
            <h2 className="font-heading text-lg font-bold text-[#f1f5f2]">
              Key Features
            </h2>
            <ul className="mt-3 space-y-2">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-[#929d97]"
                >
                  <Icon
                    name="check"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#00e676]"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-[#202b25] bg-[#111915] p-6">
            <h2 className="font-heading text-lg font-bold text-[#f1f5f2]">
              Development Challenges
            </h2>
            <ul className="mt-3 space-y-2">
              {project.challenges.map((ch) => (
                <li
                  key={ch}
                  className="flex items-start gap-2.5 text-sm text-[#929d97]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00bfa5]"
                    aria-hidden="true"
                  />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-[#202b25] bg-[#111915] p-6 md:col-span-2">
            <h2 className="font-heading text-lg font-bold text-[#f1f5f2]">
              Lessons Learned
            </h2>
            <ul className="mt-3 space-y-2">
              {project.lessonsLearned.map((lesson) => (
                <li
                  key={lesson}
                  className="flex items-start gap-2.5 text-sm text-[#929d97]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00e676]"
                    aria-hidden="true"
                  />
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
