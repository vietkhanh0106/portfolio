"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Github, ChevronDown, ChevronUp } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import profile from "@/data/profile.json";

type Project = (typeof profile.projects.items)[number];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {project.featured && (
            <span className="tag-accent text-xs mb-2 inline-block">Featured</span>
          )}
          <h3 className="text-lg font-bold leading-tight" style={{ color: "var(--text)" }}>
            {project.title}
          </h3>
          <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            {project.year}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg hover:text-[var(--accent)] transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              <Github size={16} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live demo"
              className="p-2 rounded-lg hover:text-[var(--accent)] transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      {/* Summary */}
      <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
        {project.summary}
      </p>

      {/* Expandable case study */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="border-t border-[var(--border)] pt-4 space-y-3">
              {[
                { label: "Problem", text: project.problem },
                { label: "Methodology", text: project.methodology },
                { label: "Impact", text: project.impact },
              ].map(({ label, text }) => (
                <div key={label}>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-1"
                    style={{ color: "var(--accent)" }}
                  >
                    {label}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer: tags + expand */}
      <div className="flex items-center justify-between gap-2 flex-wrap mt-auto pt-2">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <button
          onClick={() => setExpanded((v) => !v)}
          className="text-xs font-medium flex items-center gap-1 transition-colors hover:text-[var(--accent)] shrink-0"
          style={{ color: "var(--text-muted)" }}
        >
          {expanded ? (
            <>
              Less <ChevronUp size={14} />
            </>
          ) : (
            <>
              Case study <ChevronDown size={14} />
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<string>("All");

  const allTags = ["All", ...Array.from(new Set(profile.projects.items.flatMap((p) => p.tags)))];

  const filtered =
    filter === "All"
      ? profile.projects.items
      : profile.projects.items.filter((p) => p.tags.includes(filter));

  return (
    <section id="projects" className="section-padding" style={{ background: "var(--bg-card)" }}>
      <div className="container-max">
        <SectionTitle
          title="Projects"
          subtitle="End-to-end analytics work — from raw data to business decisions."
        />

        {/* Filter tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-200 ${
                filter === tag
                  ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent)]/10"
                  : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent)]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
