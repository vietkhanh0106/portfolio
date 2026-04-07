"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import profile from "@/data/profile.json";

export function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="section-padding" style={{ background: "var(--bg-card)" }}>
      <div className="container-max">
        <SectionTitle title="Experience" subtitle="Professional roles and internships." />

        <div ref={ref} className="mt-12 space-y-6">
          {profile.experience.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card flex gap-5"
            >
              <div
                className="mt-1 p-2 h-fit rounded-lg shrink-0"
                style={{ background: "rgba(20,184,166,0.1)" }}
              >
                <Briefcase size={18} style={{ color: "var(--accent)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                  <div>
                    <h3 className="font-bold" style={{ color: "var(--text)" }}>
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium" style={{ color: "var(--accent)" }}>
                      {item.company}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      {item.period}
                    </p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      {item.location}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {item.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                      <span style={{ color: "var(--accent)" }} className="mt-1 shrink-0">›</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
