"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import profile from "@/data/profile.json";

export function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" className="section-padding">
      <div className="container-max">
        <SectionTitle title="Education" subtitle="Academic background across analytics and international studies." />

        <div ref={ref} className="mt-12 relative">
          {/* Timeline line */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px hidden sm:block"
            style={{ background: "var(--border)" }}
          />

          <div className="space-y-8">
            {profile.education.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="sm:pl-16 relative"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-3.5 top-4 w-3 h-3 rounded-full border-2 hidden sm:block"
                  style={{
                    background: i === 0 ? "var(--accent)" : "var(--bg)",
                    borderColor: "var(--accent)",
                  }}
                />

                <div className="card">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <GraduationCap size={16} style={{ color: "var(--accent)" }} />
                        <h3 className="font-bold text-base" style={{ color: "var(--text)" }}>
                          {item.degree}
                        </h3>
                      </div>
                      <p className="text-sm font-medium" style={{ color: "var(--accent)" }}>
                        {item.institution}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                        {item.location}
                      </p>
                    </div>
                    <span
                      className="text-xs shrink-0 font-medium px-3 py-1 rounded-full border border-[var(--border)] h-fit"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {item.period}
                    </span>
                  </div>

                  {item.highlights.length > 0 && (
                    <ul className="space-y-1.5 mt-3 pt-3 border-t border-[var(--border)]">
                      {item.highlights.map((h, hi) => (
                        <li
                          key={hi}
                          className="flex gap-2 text-sm"
                          style={{ color: "var(--text-muted)" }}
                        >
                          <span style={{ color: "var(--accent)" }} className="mt-0.5 shrink-0">›</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
