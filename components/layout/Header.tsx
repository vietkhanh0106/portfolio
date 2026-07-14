"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import profile from "@/data/profile.json";
import { SECTION_ORDER } from "./sections";

const NAV_ITEMS = SECTION_ORDER
  .filter((s) => s.id !== "certifications")
  .map((s) => ({ label: s.label, href: `#${s.id}` }));

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_ITEMS.map((n) => n.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#121212]/95 backdrop-blur-md border-b border-[#282828]"
          : "bg-transparent"
      }`}
    >
      <div className="container-max flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#"
          className="font-bold text-lg tracking-tight gradient-text"
        >
          Kyle
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link px-4 py-2 rounded-full hover:bg-white/10 ${
                activeSection === item.href.replace("#", "") ? "active" : ""
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          <a
            href={profile.personal.resumeUrl}
            download
            className="hidden md:inline-flex btn-outline text-sm !py-2 !px-5"
          >
            CV
          </a>
          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-full transition-colors hover:bg-white/10"
            style={{ color: "#b3b3b3" }}
            aria-label="Open menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#282828] bg-[#121212] px-4 py-4 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link text-base px-4 py-2 rounded-full hover:bg-white/10 w-fit"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.personal.resumeUrl}
            download
            className="btn-outline text-sm w-fit mt-2"
          >
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}
