"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code, BarChart3, Brain, Database, Users } from "lucide-react";
import profile from "@/data/profile.json";

const ICON_MAP: Record<string, React.ElementType> = {
  Code, BarChart3, Brain, Database, Users,
};

export function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const totalSkills = profile.skills.categories.flatMap((c) => c.skills).length;

  return (
    <section id="skills" className="section-padding" style={{ background: "#121212" }}>
      <div className="container-max">
        <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--accent)" }}>
          Playlist
        </p>
        <h2 className="section-title">Popular Tracks</h2>
        <p className="section-subtitle">
          {totalSkills} skills across {profile.skills.categories.length} categories
        </p>

        <div ref={ref} className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {profile.skills.categories.map((category, i) => {
            const Icon = ICON_MAP[category.icon] ?? Code;
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="card"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded flex items-center justify-center shrink-0"
                    style={{ background: "#282828" }}
                  >
                    <Icon size={16} style={{ color: "var(--accent)" }} />
                  </div>
                  <h3 className="text-sm font-bold" style={{ color: "var(--text)" }}>
                    {category.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span key={skill.name} className="tag">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
