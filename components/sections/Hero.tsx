"use client";

import { motion } from "framer-motion";
import { Play, Download, BadgeCheck, Linkedin } from "lucide-react";
import profile from "@/data/profile.json";

export function Hero() {
  return (
    <section id="hero" className="relative">
      {/* Layered gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, #0d3320 0%, #0a2219 30%, #121212 80%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(30,215,96,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 px-6 lg:px-10 pt-20 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Verified badge */}
          <div className="flex items-center gap-2 mb-4">
            <BadgeCheck size={20} style={{ color: "var(--accent)" }} />
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              Verified Analyst Enthusiast
            </span>
          </div>

          {/* Name */}
          <h1
            className="font-black leading-none mb-4"
            style={{ fontSize: "clamp(42px, 8vw, 96px)", color: "#ffffff", letterSpacing: "-1px" }}
          >
            {profile.personal.name}
          </h1>

          {/* Role */}
          <p className="text-base sm:text-lg font-semibold mb-8" style={{ color: "#b3b3b3" }}>
            {profile.personal.title}
          </p>

          {/* CTA row — play, download CV, follow, ··· */}
          <div className="flex items-center gap-4 flex-wrap">
            {/* Big green play button */}
            <a
              href={profile.hero.ctaPrimary.href}
              className="w-11 h-11 rounded-full flex items-center justify-center transition-transform hover:scale-105 shadow-xl shrink-0"
              style={{ background: "var(--accent)" }}
              aria-label="View Projects"
            >
              <Play size={20} fill="#000" color="#000" className="ml-0.5" />
            </a>

            {/* Download CV */}
            <a href={profile.hero.ctaSecondary.href} download className="btn-outline !py-0 h-11">
              <Download size={14} />
              Download CV
            </a>

            {/* Follow — links straight to LinkedIn */}
            <a
              href={profile.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold transition-all duration-150 px-5 h-11 rounded-full text-sm flex items-center gap-2"
              style={{ background: "transparent", color: "#ffffff", border: "1px solid #7c7c7c" }}
            >
              <Linkedin size={14} />
              Follow
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #121212)" }}
      />
    </section>
  );
}
