"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Linkedin, Github, Send, MapPin } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import profile from "@/data/profile.json";

export function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    // Netlify Forms: submit via fetch so we can show a success state
    const data = new FormData(form);
    await fetch("/", {
      method: "POST",
      body: new URLSearchParams(data as unknown as Record<string, string>),
    });
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-max">
        <SectionTitle
          title={profile.contact.heading}
          subtitle={profile.contact.subheading}
        />

        <div ref={ref} className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-5"
          >
            {[
              {
                icon: Mail,
                label: "Email",
                value: profile.personal.email,
                href: `mailto:${profile.personal.email}`,
              },
              {
                icon: Linkedin,
                label: "LinkedIn",
                value: "linkedin.com/in/viet-khanh-ho-kyle",
                href: profile.personal.linkedin,
              },
              {
                icon: Github,
                label: "GitHub",
                value: "github.com/vietkhanh0106",
                href: profile.personal.github,
              },
              {
                icon: MapPin,
                label: "Location",
                value: profile.personal.location,
                href: null,
              },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="card flex items-center gap-4">
                <div
                  className="p-2 rounded-lg shrink-0"
                  style={{ background: "rgba(20,184,166,0.1)" }}
                >
                  <Icon size={18} style={{ color: "var(--accent)" }} />
                </div>
                <div>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-sm font-medium hover:text-[var(--accent)] transition-colors"
                      style={{ color: "var(--text)" }}
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium" style={{ color: "var(--text)" }}>
                      {value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right: contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="card h-full flex flex-col items-center justify-center text-center gap-4 min-h-[280px]">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                  style={{ background: "rgba(20,184,166,0.15)" }}
                >
                  ✓
                </div>
                <h3 className="font-bold text-lg" style={{ color: "var(--text)" }}>
                  Message sent!
                </h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  Thanks for reaching out. I'll get back to you soon.
                </p>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                className="card space-y-5"
              >
                {/* Netlify hidden field */}
                <input type="hidden" name="form-name" value="contact" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    { name: "name", label: "Name", type: "text", placeholder: "Your name" },
                    { name: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label
                        htmlFor={field.name}
                        className="block text-xs font-medium mb-1.5"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {field.label}
                      </label>
                      <input
                        id={field.name}
                        name={field.name}
                        type={field.type}
                        required
                        placeholder={field.placeholder}
                        className="w-full px-3 py-2.5 text-sm rounded-lg border border-[var(--border)] bg-[var(--bg)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                        style={{ color: "var(--text)" }}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="What's this about?"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-[var(--border)] bg-[var(--bg)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    style={{ color: "var(--text)" }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about the opportunity or project..."
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-[var(--border)] bg-[var(--bg)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                    style={{ color: "var(--text)" }}
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  <Send size={16} />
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
