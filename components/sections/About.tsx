"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionTitle } from "@/components/ui/SectionTitle";
import profile from "@/data/profile.json";

export function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="section-padding">
      <div className="container-max">
        <SectionTitle
          title="About Me"
          subtitle="A data analyst who bridges rigorous analysis with clear storytelling."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Text column */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-5"
          >
            {profile.about.paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-base leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                {para}
              </p>
            ))}
          </motion.div>

          {/* Highlights column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 grid grid-cols-1 gap-4"
          >
            {profile.about.highlights.map((h) => (
              <div key={h.label} className="card text-center">
                <p
                  className="text-xs font-medium uppercase tracking-widest mb-1"
                  style={{ color: "var(--text-muted)" }}
                >
                  {h.label}
                </p>
                <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                  {h.value}
                </p>
              </div>
            ))}

            {/* Languages */}
            <div className="card col-span-2">
              <p
                className="text-xs font-medium uppercase tracking-widest mb-3"
                style={{ color: "var(--text-muted)" }}
              >
                Languages
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { lang: "Vietnamese", level: "Native" },
                  { lang: "English", level: "IELTS 7.5" },
                  { lang: "Mandarin", level: "Intermediate" },
                ].map((l) => (
                  <span key={l.lang} className="tag-accent text-xs">
                    {l.lang} · {l.level}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
