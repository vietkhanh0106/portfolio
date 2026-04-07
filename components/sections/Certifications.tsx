"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Award, ExternalLink } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import profile from "@/data/profile.json";

export function Certifications() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" className="section-padding" style={{ background: "var(--bg-card)" }}>
      <div className="container-max">
        <SectionTitle
          title="Certifications & Awards"
          subtitle="Recognised credentials in data analytics and academic excellence."
        />

        <div
          ref={ref}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {profile.certifications.items.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card flex items-start gap-4"
            >
              <div
                className="p-2 rounded-lg shrink-0"
                style={{ background: "rgba(20,184,166,0.1)" }}
              >
                <Award size={18} style={{ color: "var(--accent)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm leading-snug" style={{ color: "var(--text)" }}>
                  {cert.name}
                </h3>
                <p className="text-xs mt-1" style={{ color: "var(--accent)" }}>
                  {cert.issuer}
                </p>
                {"description" in cert && cert.description && (
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                    {cert.description}
                  </p>
                )}
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {cert.date}
                  </span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs hover:text-[var(--accent)] transition-colors"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Verify <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Volunteering sub-section */}
        <div className="mt-16">
          <h3 className="text-xl font-bold mb-6" style={{ color: "var(--text)" }}>
            Leadership & Volunteering
          </h3>
          <div className="space-y-5">
            {profile.volunteering.items.map((vol, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="card flex gap-5"
              >
                <div
                  className="mt-1 p-2 h-fit rounded-lg shrink-0"
                  style={{ background: "rgba(20,184,166,0.1)" }}
                >
                  <Award size={18} style={{ color: "var(--accent)" }} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                    <div>
                      <h4 className="font-bold text-sm" style={{ color: "var(--text)" }}>
                        {vol.role}
                      </h4>
                      <p className="text-sm" style={{ color: "var(--accent)" }}>
                        {vol.organisation}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                        {vol.period}
                      </p>
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                        {vol.location}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {vol.bullets.map((b, bi) => (
                      <li key={bi} className="flex gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                        <span style={{ color: "var(--accent)" }} className="mt-0.5 shrink-0">›</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
