"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TerminalModal } from "@/components/TerminalModal";
import { CommandPalette } from "@/components/CommandPalette";

export function CommandCenterShell({ children }) {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen(false);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <Navbar
        onOpenTerminal={() => {
          setPaletteOpen(false);
          setTerminalOpen(true);
        }}
        onOpenPalette={() => {
          setTerminalOpen(false);
          setPaletteOpen(true);
        }}
      />

      <main id="main-content" className="min-h-screen">
        <Hero
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenPalette={() => setPaletteOpen(true)}
        />
        {children}
      </main>

      {terminalOpen && (
        <TerminalModal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
        />
      )}
      {paletteOpen && (
        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
      )}
    </>
  );
}
