"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code, BarChart3, Brain, Database, Users } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import profile from "@/data/profile.json";

const ICON_MAP: Record<string, React.ElementType> = {
  Code,
  BarChart3,
  Brain,
  Database,
  Users,
};

export function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="skills" className="section-padding">
      <div className="container-max">
        <SectionTitle
          title="Skills"
          subtitle="Tools and competencies across the full analytics stack."
        />

        <div
          ref={ref}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {profile.skills.categories.map((cat, catIdx) => {
            const Icon = ICON_MAP[cat.icon] ?? Code;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
                className="card"
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="p-2 rounded-lg"
                    style={{ background: "rgba(20,184,166,0.1)" }}
                  >
                    <Icon size={18} style={{ color: "var(--accent)" }} />
                  </div>
                  <h3 className="font-semibold text-sm" style={{ color: "var(--text)" }}>
                    {cat.name}
                  </h3>
                </div>

                {/* Skill list with bars */}
                <div className="space-y-3">
                  {cat.skills.map((skill, skillIdx) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                          {skill.name}
                        </span>
                        <span
                          className="text-xs font-medium"
                          style={{ color: "var(--accent)" }}
                        >
                          {["", "Beginner", "Basic", "Intermediate", "Advanced", "Expert"][
                            skill.level
                          ]}
                        </span>
                      </div>
                      <div
                        className="h-1.5 rounded-full overflow-hidden"
                        style={{ background: "var(--border)" }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${(skill.level / 5) * 100}%` } : {}}
                          transition={{
                            duration: 0.8,
                            delay: catIdx * 0.08 + skillIdx * 0.05,
                            ease: "easeOut",
                          }}
                          className="h-full rounded-full"
                          style={{ background: "var(--accent)" }}
                        />
                      </div>
                    </div>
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
