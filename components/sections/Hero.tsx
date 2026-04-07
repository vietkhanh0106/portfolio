"use client";

import { Github, Linkedin, Mail, ArrowDown, Download } from "lucide-react";
import { motion } from "framer-motion";
import profile from "@/data/profile.json";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow blob */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[120px] opacity-10"
        style={{ background: "var(--accent)" }}
      />

      <div className="container-max section-padding relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Availability badge */}
          {profile.personal.availableForWork && (
            <div className="inline-flex items-center gap-2 tag-accent mb-6 text-sm px-4 py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              Open to opportunities
            </div>
          )}

          <p className="text-lg font-medium mb-3" style={{ color: "var(--text-muted)" }}>
            {profile.hero.greeting}
          </p>

          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-4 leading-tight">
            <span style={{ color: "var(--text)" }}>{profile.personal.name}</span>
          </h1>

          <h2 className="text-2xl sm:text-3xl font-semibold gradient-text mb-6">
            {profile.personal.title}
          </h2>

          <p
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10"
            style={{ color: "var(--text-muted)" }}
          >
            {profile.personal.tagline}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <a href={profile.hero.ctaPrimary.href} className="btn-primary text-base">
              {profile.hero.ctaPrimary.label}
              <ArrowDown size={18} />
            </a>
            <a
              href={profile.hero.ctaSecondary.href}
              download
              className="btn-outline text-base"
            >
              <Download size={18} />
              {profile.hero.ctaSecondary.label}
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center gap-5">
            {[
              { href: profile.personal.github, icon: Github, label: "GitHub" },
              { href: profile.personal.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: `mailto:${profile.personal.email}`, icon: Mail, label: "Email" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="p-3 rounded-xl border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200"
                style={{ color: "var(--text-muted)" }}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>

          {/* Location */}
          <p className="mt-6 text-sm" style={{ color: "var(--text-muted)" }}>
            📍 {profile.personal.location}
            {profile.personal.openToRemote && " · Available remotely"}
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown size={20} style={{ color: "var(--text-muted)" }} />
      </motion.div>
    </section>
  );
}
