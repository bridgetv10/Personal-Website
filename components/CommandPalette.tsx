"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { identity, projects } from "@/lib/data";

type Cmd = {
  id: string;
  label: string;
  hint: string;
  run: (router: ReturnType<typeof useRouter>) => void;
};

const go = (path: string) => (r: ReturnType<typeof useRouter>) => r.push(path);
const open = (url: string) => () => window.open(url, "_blank");

const commands: Cmd[] = [
  { id: "home", label: "go: home", hint: "/", run: go("/") },
  { id: "projects", label: "go: projects", hint: "/projects", run: go("/projects") },
  { id: "about", label: "go: about", hint: "/about", run: go("/about") },
  { id: "now", label: "go: currently", hint: "/now", run: go("/now") },
  ...projects.map((p) => ({
    id: `p-${p.slug}`,
    label: `project: ${p.name.toLowerCase()}`,
    hint: p.tags.map((t) => `#${t}`).join(" "),
    run: go("/projects"),
  })),
  { id: "gh", label: "open: github", hint: "\u2197", run: open(identity.github) },
  { id: "li", label: "open: linkedin", hint: "\u2197", run: open(identity.linkedin) },
  { id: "cv", label: "open: resume.pdf", hint: "\u2197", run: open(identity.resumeUrl) },
  {
    id: "mail",
    label: "action: say hi (email)",
    hint: identity.email,
    run: () => (window.location.href = `mailto:${identity.email}`),
  },
  {
    id: "theme",
    label: "action: toggle day/night",
    hint: "\u2600/\u263E",
    run: () => {
      const el = document.documentElement;
      el.dataset.theme = el.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("bv-theme", el.dataset.theme);
      } catch {}
    },
  },
];

export default function CommandPalette() {
  const router = useRouter();
  const [openState, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(needle) ||
        c.hint.toLowerCase().includes(needle)
    );
  }, [q]);

  const close = useCallback(() => {
    setOpen(false);
    setQ("");
    setSel(0);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") close();
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("bv:palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("bv:palette", onOpen);
    };
  }, [close]);

  useEffect(() => {
    if (openState) setTimeout(() => inputRef.current?.focus(), 30);
  }, [openState]);

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter" && results[sel]) {
      results[sel].run(router);
      close();
    }
  }

  return (
    <AnimatePresence>
      {openState && (
        <motion.div
          className="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={close}
        >
          <motion.div
            className="palette"
            role="dialog"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={inputRef}
              value={q}
              placeholder={"> type a command or search\u2026"}
              onChange={(e) => {
                setQ(e.target.value);
                setSel(0);
              }}
              onKeyDown={onInputKey}
              aria-label="Search commands"
            />
            <div className="palette-list">
              {results.length === 0 && (
                <div className="palette-empty">
                  command not found. try &quot;projects&quot; or &quot;theme&quot;.
                </div>
              )}
              {results.map((c, i) => (
                <button
                  key={c.id}
                  className={`palette-item ${i === sel ? "sel" : ""}`}
                  onMouseEnter={() => setSel(i)}
                  onClick={() => {
                    c.run(router);
                    close();
                  }}
                >
                  <span>{c.label}</span>
                  <span className="k">{c.hint}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
