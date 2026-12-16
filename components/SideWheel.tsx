"use client";

import { useEffect, useRef, useState } from "react";

type Sec = { id: string; label: string };

// "Quick jump": a small button that opens a dimmed layer with a straight stack of section pills.
export default function SideWheel({ active, sections }: { active: string; sections: Sec[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement | null>(null);
  const idx = Math.max(0, sections.findIndex((s) => s.id === active));

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // While open: Esc closes, and the page behind cannot scroll (the stack itself still can)
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const inMenu = (e: Event) => (e.target as HTMLElement | null)?.closest?.(".qj-menu");
    const onWheel = (e: WheelEvent) => {
      if (!inMenu(e)) e.preventDefault();
    };
    const onTouch = (e: TouchEvent) => {
      if (!inMenu(e)) e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchmove", onTouch, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouch);
    };
  }, [open]);

  return (
    <div className={`qj${open ? " open" : ""}`} ref={root}>
      {open && (
        <div
          className="qj-back"
          onClick={() => setOpen(false)}
          aria-hidden="true"
          style={{ position: "fixed", inset: 0, zIndex: -1, background: "rgba(0,0,0,.75)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
        />
      )}
      {open && (
        <div className="qj-menu" id="qj-menu" role="menu" aria-label="Jump to a section">
          {sections.map((s, i) => (
            <button
              key={s.id}
              role="menuitem"
              className={`qj-i${i === idx ? " cur" : ""}`}
              style={{ background: "#0b0d1a", whiteSpace: "nowrap" }}
              onClick={() => go(s.id)}
            >
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              {s.label}
            </button>
          ))}
        </div>
      )}
      <button
        className="qj-btn"
        aria-expanded={open}
        aria-controls="qj-menu"
        onClick={() => setOpen((o) => !o)}
        style={{ whiteSpace: "nowrap" }}
      >
        <i aria-hidden="true" /> <span>Quick jump</span>
      </button>
    </div>
  );
}