"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Play, Github, X, Bot, TrendingUp, Ticket, Bike, CreditCard, ShoppingCart } from "lucide-react";
import profile from "@/data/profile.json";

type Project = (typeof profile.projects.items)[number];

const ALBUM_ARTS: Record<string, React.CSSProperties> = {
  "fmcg-sales-performance-dashboard": {
    background: "linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)",
  },
  "llm-review-reliability": {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  "social-media-engagement": {
    background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  "polyglot-ticket-booking": {
    background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
  "tfl-cycle-hire-analysis": {
    background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  },
  "bank-churn-analysis": {
    background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  },
};

const DEFAULT_ART: React.CSSProperties = {
  background: "linear-gradient(135deg, #1ed760 0%, #003c3c 100%)",
};

const ALBUM_ICONS: Record<string, React.ElementType> = {
  "fmcg-sales-performance-dashboard": ShoppingCart,
  "llm-review-reliability":    Bot,
  "social-media-engagement":   TrendingUp,
  "polyglot-ticket-booking":   Ticket,
  "tfl-cycle-hire-analysis":   Bike,
  "bank-churn-analysis":       CreditCard,
};

function AlbumCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const artStyle = ALBUM_ARTS[project.id] ?? DEFAULT_ART;
  const AlbumIcon = ALBUM_ICONS[project.id] ?? Bot;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group flex flex-col"
    >
      {/* Album art square */}
      <div className="relative aspect-square w-full rounded-lg overflow-hidden mb-3 cursor-pointer"
        style={{ background: "#282828" }}
        onClick={() => onOpen(project)}
      >
        <div className="absolute inset-0" style={artStyle} />

        {/* Subtle noise texture overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0,0,0,0.3) 0%, transparent 50%)",
          }}
        />

        {/* Centered project icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <AlbumIcon size={40} color="rgba(255,255,255,0.5)" strokeWidth={1.5} />
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div
            className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
            style={{ background: "rgba(0,0,0,0.5)", color: "var(--accent)" }}
          >
            Featured
          </div>
        )}

        {/* Hover play button */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center shadow-2xl"
            style={{ background: "var(--accent)" }}
          >
            <Play size={18} fill="#000" color="#000" className="ml-0.5" />
          </div>
        </div>

        {/* Links */}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: "rgba(0,0,0,0.6)", color: "#ffffff" }}
            aria-label="GitHub"
          >
            <Github size={14} />
          </a>
        )}
      </div>

      {/* Title + year */}
      <div
        className="cursor-pointer"
        onClick={() => onOpen(project)}
      >
        <h3 className="text-sm font-bold text-white leading-snug line-clamp-2 hover:underline">
          {project.title}
        </h3>
        <p className="text-xs mt-0.5" style={{ color: "#b3b3b3" }}>
          {project.year}
        </p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1 mt-2">
        {project.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="tag text-[10px] px-2 py-0.5">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-lg p-6 sm:p-8 space-y-4"
        style={{ background: "#1f1f1f", boxShadow: "rgba(0,0,0,0.5) 0px 8px 24px" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full transition-colors hover:bg-white/10"
          style={{ color: "#b3b3b3" }}
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div>
          <h3 className="text-lg font-bold text-white pr-8">{project.title}</h3>
          <p className="text-xs mt-1" style={{ color: "#b3b3b3" }}>{project.year}</p>
        </div>

        <p className="text-sm" style={{ color: "#b3b3b3" }}>{project.summary}</p>

        {[
          { label: "Problem", text: project.problem },
          { label: "Approach", text: project.methodology },
          { label: "Impact", text: project.impact },
        ].map(({ label, text }) => (
          <div key={label}>
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              {label}
            </span>
            <p className="mt-1 text-sm" style={{ color: "#b3b3b3" }}>
              {text}
            </p>
          </div>
        ))}

        {"images" in project && project.images && project.images.length > 0 && (
          <div>
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              Dashboard
            </span>
            <div className="mt-2 space-y-3">
              {project.images.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt={`${project.title} dashboard screenshot`}
                  loading="lazy"
                  className="w-full rounded-lg"
                  style={{ border: "1px solid #3e3e3e" }}
                />
              ))}
            </div>
          </div>
        )}

        {"dashboardEmbedUrl" in project && project.dashboardEmbedUrl && (
          <div>
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              Interactive Dashboard
            </span>
            <iframe
              src={project.dashboardEmbedUrl}
              title={`${project.title} interactive dashboard`}
              className="mt-2 w-full aspect-video rounded-lg"
              style={{ border: "1px solid #3e3e3e" }}
              allowFullScreen
            />
          </div>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-sm inline-flex"
          >
            <Github size={14} />
            View on GitHub
          </a>
        )}
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-padding" style={{ background: "#121212" }}>
      <div className="container-max">
        {/* Section header — Spotify discography style */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--accent)" }}>
              Discography
            </p>
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">{profile.projects.items.length} albums · End-to-end analytics work</p>
          </div>
          <a
            href="#contact"
            className="hidden md:flex items-center gap-2 text-sm font-bold uppercase tracking-widest transition-colors hover:text-white"
            style={{ color: "#b3b3b3" }}
          >
            Hire me <Play size={12} fill="currentColor" />
          </a>
        </div>

        {/* Album grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {profile.projects.items.map((project, i) => (
            <AlbumCard key={project.id} project={project} index={i} onOpen={setOpenProject} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openProject && (
          <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
