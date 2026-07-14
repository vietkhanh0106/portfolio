"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, MapPin } from "lucide-react";
import profile from "@/data/profile.json";

export function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="section-padding" style={{ background: "#121212" }}>
      <div className="container-max">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--accent)" }}>
            Career
          </p>
          <h2 className="section-title">Discography</h2>
          <p className="section-subtitle">Professional roles &amp; internships</p>
        </div>

        <div ref={ref} className="space-y-4">
          {profile.experience.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div
                className="rounded-lg p-5 flex gap-5 transition-colors duration-200 hover:bg-[#252525]"
                style={{ background: "var(--bg-card)" }}
              >
                {/* Year + icon */}
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "rgba(30,215,96,0.12)" }}
                  >
                    <Briefcase size={16} style={{ color: "var(--accent)" }} />
                  </div>
                  <div
                    className="w-px flex-1 mt-1"
                    style={{ background: "#282828", minHeight: 24 }}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 pb-2">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                    <div>
                      <h3 className="text-base font-bold text-white">{item.role}</h3>
                      <p className="text-sm font-semibold mt-0.5" style={{ color: "var(--accent)" }}>
                        {item.company}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-xs" style={{ color: "#b3b3b3" }}>{item.period}</p>
                      <div className="flex items-center justify-end gap-1 mt-0.5">
                        <MapPin size={10} style={{ color: "#6a6a6a" }} />
                        <p className="text-xs" style={{ color: "#6a6a6a" }}>{item.location}</p>
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {item.bullets.map((bullet, bi) => (
                      <li key={bi} className="flex gap-2 text-sm" style={{ color: "#b3b3b3" }}>
                        <span style={{ color: "var(--accent)" }} className="mt-0.5 shrink-0 text-xs">▸</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
