"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Award, ExternalLink, Star } from "lucide-react";
import profile from "@/data/profile.json";

export function Certifications() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" className="section-padding" style={{ background: "#121212" }}>
      <div className="container-max">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--accent)" }}>
            Credentials
          </p>
          <h2 className="section-title">Certifications &amp; Awards</h2>
          <p className="section-subtitle">Recognised credentials in analytics and academic excellence</p>
        </div>

        {/* Certs grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {profile.certifications.items.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              className="flex items-start gap-4 rounded-lg p-4 transition-colors hover:bg-[#252525]"
              style={{ background: "var(--bg-card)" }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: "rgba(30,215,96,0.12)" }}
              >
                <Award size={16} style={{ color: "var(--accent)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-white leading-snug">{cert.name}</h3>
                <p className="text-xs mt-0.5 font-semibold" style={{ color: "var(--accent)" }}>
                  {cert.issuer}
                </p>
                {"skills" in cert && cert.skills && cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {cert.skills.map((skill) => (
                      <span key={skill} className="tag text-[10px] px-2 py-0.5">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs" style={{ color: "#6a6a6a" }}>{cert.date}</span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs transition-colors hover:text-white"
                      style={{ color: "#b3b3b3" }}
                    >
                      Verify <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Volunteering */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#6a6a6a" }}>
            Leadership &amp; Volunteering
          </p>
          <div className="space-y-4">
            {profile.volunteering.items.map((vol, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="flex gap-4 rounded-lg p-5 transition-colors hover:bg-[#252525]"
                style={{ background: "var(--bg-card)" }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "rgba(30,215,96,0.12)" }}
                >
                  <Star size={16} style={{ color: "var(--accent)" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                    <div>
                      <h4 className="text-sm font-bold text-white">{vol.role}</h4>
                      <p className="text-sm" style={{ color: "var(--accent)" }}>{vol.organisation}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-xs" style={{ color: "#b3b3b3" }}>{vol.period}</p>
                      <p className="text-xs" style={{ color: "#6a6a6a" }}>{vol.location}</p>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {vol.bullets.map((b, bi) => (
                      <li key={bi} className="flex gap-2 text-sm" style={{ color: "#b3b3b3" }}>
                        <span style={{ color: "var(--accent)" }} className="shrink-0 text-xs mt-0.5">▸</span>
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
