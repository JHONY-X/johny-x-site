"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CERTIFICATIONS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { Icon } from "@/components/Icons";

const AVAILABLE_COMMANDS = [
  "help",
  "whoami",
  "about",
  "skills",
  "projects",
  "research",
  "experience",
  "certifications",
  "journey",
  "contact",
  "github",
  "linkedin",
  "resume",
  "clear",
  "exit",
];

const INITIAL_LINES = [
  {
    type: "system",
    text: "JHONY-X Command Center Terminal v2.0 — type 'help' for available commands.",
  },
];

export function TerminalModal({ isOpen, onClose }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const endRef = useRef(null);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState(INITIAL_LINES);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  if (!isOpen) return null;

  const navigateToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      onClose();
    } else {
      router.push(`/#${sectionId}`);
      onClose();
    }
  };

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    const echoLine = { type: "input", text: rawCmd };

    if (!cmd) return;

    setHistory((prev) => [rawCmd, ...prev].slice(0, 30));
    setHistoryIndex(-1);

    if (cmd === "clear") {
      setLines(INITIAL_LINES);
      return;
    }

    if (cmd === "exit" || cmd === "quit") {
      onClose();
      return;
    }

    let outputLines = [];

    switch (cmd) {
      case "help":
        outputLines = [
          { type: "output", text: "Available commands:" },
          { type: "output", text: "  about            Navigate to About section" },
          { type: "output", text: "  skills           List technical arsenal" },
          { type: "output", text: "  projects         Browse featured projects" },
          { type: "output", text: "  research         Go to Security Research & Labs" },
          { type: "output", text: "  experience       View experience & education" },
          { type: "output", text: "  certifications   Show verified certifications" },
          { type: "output", text: "  journey          Open learning timeline" },
          { type: "output", text: "  contact          Go to contact section" },
          { type: "output", text: "  github           Open GitHub profile" },
          { type: "output", text: "  linkedin         Open LinkedIn profile" },
          { type: "output", text: "  resume           Download CV (PDF)" },
          { type: "output", text: "  whoami           Display profile summary" },
          { type: "output", text: "  clear            Clear terminal output" },
          { type: "output", text: "  exit             Close terminal" },
        ];
        break;
      case "whoami":
        outputLines = [
          {
            type: "accent",
            text: `${PROFILE.name} (${PROFILE.brand}) — ${PROFILE.location}`,
          },
          { type: "output", text: PROFILE.headline },
          {
            type: "output",
            text: "BSc Software Engineering student @ Addis Ababa University",
          },
        ];
        break;
      case "about":
        outputLines = [{ type: "accent", text: "Navigating to #about..." }];
        setLines((prev) => [...prev, echoLine, ...outputLines]);
        navigateToSection("about");
        return;
      case "skills":
        outputLines = SKILL_CATEGORIES.map((cat) => ({
          type: "output",
          text: `• ${cat.title}: ${cat.skills.map((s) => s.name).join(", ")}`,
        }));
        break;
      case "projects":
        outputLines = [
          { type: "accent", text: "Featured projects (navigating to #projects):" },
          ...PROJECTS.map((p) => ({
            type: "output",
            text: `  - ${p.title} [${p.status}]`,
          })),
        ];
        setTimeout(() => navigateToSection("projects"), 300);
        break;
      case "research":
        outputLines = [
          {
            type: "output",
            text: "Opening Security Research & Labs (authorized lab notes coming soon).",
          },
        ];
        setTimeout(() => navigateToSection("research"), 250);
        break;
      case "experience":
        outputLines = EXPERIENCE.map((e) => ({
          type: "output",
          text: `• ${e.organization} — ${e.role} (${e.period})`,
        }));
        break;
      case "certifications":
        outputLines = CERTIFICATIONS.map((c) => ({
          type: "output",
          text: `• ${c.title} — ${c.issuer} (${c.date})`,
        }));
        break;
      case "journey":
        outputLines = [{ type: "accent", text: "Navigating to #journey..." }];
        setLines((prev) => [...prev, echoLine, ...outputLines]);
        navigateToSection("journey");
        return;
      case "contact":
        outputLines = [
          { type: "output", text: `Email:    ${PROFILE.email}` },
          { type: "output", text: `Phone:    ${PROFILE.phone}` },
          { type: "output", text: `Location: ${PROFILE.location}` },
        ];
        setTimeout(() => navigateToSection("contact"), 300);
        break;
      case "github":
        outputLines = [{ type: "accent", text: `Opening ${PROFILE.github}` }];
        window.open(PROFILE.github, "_blank", "noopener,noreferrer");
        break;
      case "linkedin":
        outputLines = [{ type: "accent", text: `Opening ${PROFILE.linkedin}` }];
        window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
        break;
      case "resume": {
        outputLines = [
          { type: "accent", text: "Downloading Ermias_Dereje_CV.pdf..." },
        ];
        const a = document.createElement("a");
        a.href = PROFILE.resumePath;
        a.download = "Ermias_Dereje_CV.pdf";
        a.click();
        break;
      }
      default:
        outputLines = [
          {
            type: "error",
            text: `Command not found: '${rawCmd}'. Type 'help' to see available commands.`,
          },
        ];
    }

    setLines((prev) => [...prev, echoLine, ...outputLines]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
      setInput("");
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(history.length - 1, historyIndex + 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
        return;
      }
      const nextIdx = historyIndex - 1;
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(partial));
      if (match) setInput(match);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive JHONY-X Terminal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-[min(78vh,540px)] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#202b25] bg-[#080b0a] shadow-2xl shadow-black/60">
        <div className="flex items-center justify-between border-b border-[#202b25] bg-[#111915] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <Icon name="terminal" className="h-4 w-4 text-[#00e676]" />
            <span className="font-mono-tech text-xs font-medium text-[#f1f5f2]">
              jhony-x@command-center:~
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-[#929d97] transition-colors hover:bg-[#202b25] hover:text-[#f1f5f2]"
            aria-label="Close terminal"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>

        <div
          className="font-mono-tech flex-1 overflow-y-auto p-4 text-xs leading-relaxed sm:text-[13px]"
          onClick={() => inputRef.current?.focus()}
        >
          {lines.map((line, i) => {
            if (line.type === "input") {
              return (
                <div key={i} className="mt-1.5 text-[#f1f5f2]">
                  <span className="text-[#00e676]">$</span> {line.text}
                </div>
              );
            }
            if (line.type === "accent") {
              return (
                <div key={i} className="whitespace-pre-wrap text-[#00bfa5]">
                  {line.text}
                </div>
              );
            }
            if (line.type === "error") {
              return (
                <div key={i} className="whitespace-pre-wrap text-amber-400">
                  {line.text}
                </div>
              );
            }
            if (line.type === "system") {
              return (
                <div key={i} className="mb-2 text-[#00e676]">
                  {line.text}
                </div>
              );
            }
            return (
              <div key={i} className="whitespace-pre-wrap text-[#929d97]">
                {line.text}
              </div>
            );
          })}
          <div ref={endRef} />
        </div>

        <div className="flex items-center gap-2 border-t border-[#202b25] bg-[#0d1210] px-4 py-3">
          <span className="font-mono-tech text-sm text-[#00e676]">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (try: help, projects, skills)..."
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck={false}
            className="font-mono-tech w-full bg-transparent text-xs text-[#f1f5f2] placeholder-[#929d97]/50 focus:outline-none sm:text-sm"
          />
        </div>
      </div>
    </div>
  );
}
