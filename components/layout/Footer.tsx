import { Github, Linkedin, Mail } from "lucide-react";
import profile from "@/data/profile.json";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="border-t border-[var(--border)] py-10 px-4"
      style={{ background: "var(--bg-card)" }}
    >
      <div className="container-max flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          © {year} {profile.personal.name} — Built with Next.js & Tailwind CSS
        </p>
        <div className="flex items-center gap-4">
          <a
            href={profile.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--text-muted)" }}
          >
            <Github size={18} />
          </a>
          <a
            href={profile.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--text-muted)" }}
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${profile.personal.email}`}
            aria-label="Email"
            className="transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--text-muted)" }}
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
