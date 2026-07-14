"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import profile from "@/data/profile.json";

const INSTITUTION_ICONS: Record<string, React.ReactNode> = {
  "University of Exeter": (
    <Image
      src="/Exeter-Logo.png"
      alt="University of Exeter"
      width={36}
      height={36}
      unoptimized
      className="rounded-full"
    />
  ),
  "Academy of Journalism and Communication": (
    <Image
      src="/logo-ajc.jpg"
      alt="Academy of Journalism and Communication"
      width={36}
      height={36}
      unoptimized
      className="rounded-full object-cover"
    />
  ),
  "Hanoi-Amsterdam High School for the Gifted": (
    <Image
      src="/logo-hanoi-amsterdam.jpg"
      alt="Hanoi-Amsterdam High School for the Gifted"
      width={36}
      height={36}
      unoptimized
      className="rounded object-cover"
    />
  ),
};

function DefaultIcon({ letter }: { letter: string }) {
  return (
    <div
      className="w-9 h-9 rounded flex items-center justify-center text-sm font-black text-white"
      style={{ background: "#282828" }}
    >
      {letter}
    </div>
  );
}

export function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="education"
      className="section-padding"
      style={{ background: "var(--bg-card)" }}
    >
      <div className="container-max">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--accent)" }}>
            Academic
          </p>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">Degrees &amp; academic background</p>
        </div>

        <div ref={ref} className="space-y-3">
          {profile.education.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-lg p-5 transition-colors duration-200 hover:bg-[#252525]"
              style={{ background: "#1f1f1f" }}
            >
              <div className="flex items-start gap-4">
                {/* Institution icon */}
                <div className="shrink-0 mt-0.5">
                  {INSTITUTION_ICONS[item.institution] ?? (
                    <DefaultIcon letter={item.institution[0]} />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
                    <div>
                      <h3 className="text-sm font-bold text-white leading-snug">
                        {item.degree}
                      </h3>
                      <p className="text-sm mt-0.5 font-semibold" style={{ color: "var(--accent)" }}>
                        {item.institution}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: "#6a6a6a" }}>
                        {item.location}
                      </p>
                    </div>
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full shrink-0 h-fit"
                      style={{
                        background: i === 0 ? "rgba(30,215,96,0.1)" : "#282828",
                        color: i === 0 ? "var(--accent)" : "#b3b3b3",
                        border: i === 0 ? "1px solid rgba(30,215,96,0.2)" : "1px solid #282828",
                      }}
                    >
                      {item.period}
                    </span>
                  </div>

                  {item.highlights.length > 0 && (
                    <ul className="mt-2 pt-2 border-t space-y-1" style={{ borderColor: "#282828" }}>
                      {item.highlights.map((h, hi) => (
                        <li key={hi} className="flex gap-2 text-xs" style={{ color: "#b3b3b3" }}>
                          <span style={{ color: "var(--accent)" }} className="shrink-0">▸</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
