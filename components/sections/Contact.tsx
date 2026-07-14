"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Linkedin, Github, Send, MapPin } from "lucide-react";
import profile from "@/data/profile.json";

export function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    await fetch("/", {
      method: "POST",
      body: new URLSearchParams(data as unknown as Record<string, string>),
    });
    setSubmitted(true);
  };

  const inputClass =
    "w-full px-4 py-3 text-sm rounded-lg border bg-[#1f1f1f] focus:outline-none transition-colors";
  const inputStyle = {
    borderColor: "#282828",
    color: "#ffffff",
  };

  return (
    <section id="contact" className="section-padding" style={{ background: "var(--bg-card)" }}>
      <div className="container-max">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--accent)" }}>
            Booking
          </p>
          <h2 className="section-title">{profile.contact.heading}</h2>
          <p className="section-subtitle">{profile.contact.subheading}</p>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: contact info */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="lg:col-span-2 space-y-3"
          >
            {[
              { icon: Mail, label: "Email", value: profile.personal.email, href: `mailto:${profile.personal.email}` },
              { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/viet-khanh-ho-kyle", href: profile.personal.linkedin },
              { icon: Github, label: "GitHub", value: "github.com/vietkhanh0106", href: profile.personal.github },
              { icon: MapPin, label: "Location", value: profile.personal.location, href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-lg p-4 transition-colors hover:bg-[#252525]"
                style={{ background: "#1f1f1f" }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "rgba(30,215,96,0.12)" }}
                >
                  <Icon size={16} style={{ color: "var(--accent)" }} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wide" style={{ color: "#6a6a6a" }}>{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-sm font-semibold truncate block transition-colors hover:text-[var(--accent)]"
                      style={{ color: "#ffffff" }}
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold truncate" style={{ color: "#ffffff" }}>{value}</p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div
                className="rounded-lg p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[280px]"
                style={{ background: "#1f1f1f" }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-black"
                  style={{ background: "var(--accent-dim)", color: "var(--accent)" }}
                >
                  ✓
                </div>
                <h3 className="font-bold text-lg text-white">Message sent!</h3>
                <p className="text-sm" style={{ color: "#b3b3b3" }}>
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                className="rounded-lg p-6 space-y-4"
                style={{ background: "#1f1f1f" }}
              >
                <input type="hidden" name="form-name" value="contact" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: "name", label: "Name", type: "text", placeholder: "Your name" },
                    { name: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label
                        htmlFor={field.name}
                        className="block text-xs font-semibold uppercase tracking-wide mb-1.5"
                        style={{ color: "#6a6a6a" }}
                      >
                        {field.label}
                      </label>
                      <input
                        id={field.name}
                        name={field.name}
                        type={field.type}
                        required
                        placeholder={field.placeholder}
                        className={inputClass}
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                        onBlur={(e) => (e.target.style.borderColor = "#282828")}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: "#6a6a6a" }}>
                    Subject
                  </label>
                  <input
                    id="subject" name="subject" type="text" required
                    placeholder="What's this about?"
                    className={inputClass}
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                    onBlur={(e) => (e.target.style.borderColor = "#282828")}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: "#6a6a6a" }}>
                    Message
                  </label>
                  <textarea
                    id="message" name="message" required rows={5}
                    placeholder="Tell me about the opportunity..."
                    className={inputClass + " resize-none"}
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                    onBlur={(e) => (e.target.style.borderColor = "#282828")}
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  <Send size={14} />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
