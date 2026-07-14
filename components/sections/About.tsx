"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import profile from "@/data/profile.json";

const LANGUAGES = [
  { lang: "Vietnamese", level: "Native", flag: "🇻🇳" },
  { lang: "English", level: "IELTS 7.5", flag: "🇬🇧" },
  { lang: "Mandarin", level: "Intermediate", flag: "🇨🇳" },
];

export function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="section-padding" style={{ background: "var(--bg-card)" }}>
      <div className="container-max">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--accent)" }}>
            Artist Info
          </p>
          <h2 className="section-title">About</h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Bio — large artist about block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-4"
          >
            {profile.about.paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-base leading-relaxed"
                style={{ color: i === 0 ? "#ffffff" : "#b3b3b3" }}
              >
                {para}
              </p>
            ))}
          </motion.div>

          {/* Right column — stats + languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="space-y-4"
          >
            {/* Monthly listeners card — Spotify artist stat */}
            <div
              className="rounded-lg p-5"
              style={{ background: "#1f1f1f" }}
            >
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#6a6a6a" }}>
                Monthly Highlights
              </p>
              <div className="space-y-3">
                {profile.about.highlights.map((h) => (
                  <div key={h.label}>
                    <p className="text-xs uppercase tracking-wide" style={{ color: "#6a6a6a" }}>
                      {h.label}
                    </p>
                    <p className="text-sm font-bold text-white mt-0.5">{h.value}</p>
                  </div>
                ))}
                <div>
                  <p className="text-xs uppercase tracking-wide" style={{ color: "#6a6a6a" }}>
                    Location
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5">{profile.personal.location}</p>
                </div>
              </div>
            </div>

            {/* Languages */}
            <div
              className="rounded-lg p-5"
              style={{ background: "#1f1f1f" }}
            >
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#6a6a6a" }}>
                Languages
              </p>
              <div className="space-y-2">
                {LANGUAGES.map((l) => (
                  <div key={l.lang} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{l.flag}</span>
                      <span className="text-sm font-semibold text-white">{l.lang}</span>
                    </div>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: "var(--accent-dim)", color: "var(--accent)" }}
                    >
                      {l.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
