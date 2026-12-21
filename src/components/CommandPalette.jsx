"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CERTIFICATIONS,
  EXPERIENCE,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  RESEARCH_TOPICS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { Icon } from "@/components/Icons";

export function CommandPalette({ isOpen, onClose, onOpenTerminal }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo(() => {
    const actions = [
      {
        id: "action-terminal",
        group: "Actions",
        label: "Open Interactive Terminal",
        meta: "Launch shell interface",
        icon: "terminal",
        run: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: "action-resume",
        group: "Actions",
        label: "Download Resume (CV)",
        meta: "Ermias_Dereje_CV.pdf",
        icon: "download",
        run: () => {
          const a = document.createElement("a");
          a.href = PROFILE.resumePath;
          a.download = "Ermias_Dereje_CV.pdf";
          a.click();
          onClose();
        },
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub Profile",
        meta: "github.com/JHONY-X",
        icon: "github",
        run: () => {
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile",
        meta: "Ermias Dereje",
        icon: "linkedin",
        run: () => {
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    const sections = NAV_ITEMS.map((item) => ({
      id: `sec-${item.id}`,
      group: "Navigation",
      label: `Go to ${item.label}`,
      meta: item.href,
      icon: "arrow-right",
      run: () => {
        const el = document.getElementById(item.id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          router.push(`/${item.href}`);
        }
        onClose();
      },
    }));

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Projects",
      label: p.title,
      meta: `${p.category} · ${p.stack.join(", ")}`,
      icon: "code",
      run: () => {
        router.push(`/projects/${p.slug}`);
        onClose();
      },
    }));

    const skillItems = SKILL_CATEGORIES.flatMap((cat) =>
      cat.skills.map((s) => ({
        id: `skill-${cat.id}-${s.name}`,
        group: "Skills",
        label: s.name,
        meta: `${cat.title} · ${s.level}`,
        icon: cat.icon,
        run: () => {
          router.push("/#skills");
          onClose();
        },
      }))
    );

    const certItems = CERTIFICATIONS.map((c) => ({
      id: `cert-${c.title}`,
      group: "Certifications",
      label: c.title,
      meta: `${c.issuer} · ${c.date}`,
      icon: "award",
      run: () => {
        router.push("/#certifications");
        onClose();
      },
    }));

    const expItems = EXPERIENCE.map((e) => ({
      id: `exp-${e.organization}`,
      group: "Experience",
      label: e.organization,
      meta: `${e.role} · ${e.period}`,
      icon: "briefcase",
      run: () => {
        router.push("/#experience");
        onClose();
      },
    }));

    const researchItems = RESEARCH_TOPICS.map((topic) => ({
      id: `res-${topic}`,
      group: "Security Research",
      label: topic,
      meta: "Research topic",
      icon: "shield",
      run: () => {
        router.push("/#research");
        onClose();
      },
    }));

    return [
      ...actions,
      ...sections,
      ...projectItems,
      ...certItems,
      ...expItems,
      ...researchItems,
      ...skillItems,
    ];
  }, [onClose, onOpenTerminal, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.meta.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 20);
  }, [items, query]);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(t);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev + 1) % filtered.length : 0
      );
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      );
      return;
    }
    if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Global search and command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[#202b25] bg-[#0d1210] shadow-2xl shadow-black/60"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-[#202b25] px-4 py-3.5">
          <Icon name="search" className="h-4 w-4 shrink-0 text-[#00e676]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search projects, skills, certifications, or run an action..."
            aria-label="Search portfolio"
            className="w-full bg-transparent text-sm text-[#f1f5f2] placeholder-[#929d97]/60 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="font-mono-tech rounded border border-[#202b25] bg-[#111915] px-1.5 py-0.5 text-[10px] text-[#929d97] hover:text-[#f1f5f2]"
          >
            ESC
          </button>
        </div>

        <ul
          className="max-h-[55vh] overflow-y-auto p-2"
          role="listbox"
          aria-label="Search results"
        >
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-[#929d97]">
              No matches found for &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <li key={item.id} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={item.run}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      selected
                        ? "bg-[#111915] text-[#00e676]"
                        : "text-[#f1f5f2] hover:bg-[#111915]/70"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Icon
                        name={item.icon}
                        className="h-4 w-4 shrink-0 opacity-80"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {item.label}
                        </p>
                        <p className="truncate text-xs text-[#929d97]">
                          {item.meta}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-tech shrink-0 rounded border border-[#202b25] bg-[#080b0a] px-1.5 py-0.5 text-[10px] text-[#929d97]">
                      {item.group}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
