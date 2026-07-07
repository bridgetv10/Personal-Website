"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { allTags, projects } from "@/lib/data";

export default function ProjectsPage() {
  const [tag, setTag] = useState("all");
  const shown =
    tag === "all" ? projects : projects.filter((p) => p.tags.includes(tag));

  return (
    <section className="section">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-label">
            {"\u250C\u2500\u2500 "}
            <b>PROJECTS</b>
            {" // registry \u2500\u2500\u2510"}
          </span>
          <h2 className="sec-title">Things I&apos;ve built</h2>
          <p className="sec-intro">
            I&apos;m not tied to frontend or backend &mdash; I go wherever the
            interesting problem is. The throughline: each of these started as a
            puzzle I wanted to figure out.
          </p>
        </div>

        <div className="filter-row" role="group" aria-label="Filter projects by tag">
          {allTags.map((t) => (
            <button
              key={t}
              className={`chip ${tag === t ? "on" : ""}`}
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
            >
              {t === "all" ? "all" : `#${t}`}
            </button>
          ))}
        </div>

        <motion.div layout className="grid cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.div
                layout
                key={p.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
              >
                <ProjectCard p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
