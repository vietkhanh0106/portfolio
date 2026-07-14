"use client";

import { useState, useEffect, useRef } from "react";
import { Menu } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { NowPlayingBar } from "./NowPlayingBar";
import { SECTION_IDS } from "./sections";

interface PortfolioLayoutProps {
  children: React.ReactNode;
}

export function PortfolioLayout({ children }: PortfolioLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrollFraction, setScrollFraction] = useState(0);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const onScroll = () => {
      const scrollTop = main.scrollTop + 140;
      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollTop) current = id;
      }
      setActiveSection(current);

      const maxScroll = main.scrollHeight - main.clientHeight;
      setScrollFraction(maxScroll > 0 ? main.scrollTop / maxScroll : 0);
    };

    main.addEventListener("scroll", onScroll, { passive: true });
    return () => main.removeEventListener("scroll", onScroll);
  }, []);

  const scrubTo = (fraction: number, instant: boolean) => {
    const main = mainRef.current;
    if (!main) return;
    const maxScroll = main.scrollHeight - main.clientHeight;
    main.scrollTo({ top: fraction * maxScroll, behavior: instant ? "auto" : "smooth" });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#000000]">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
      />

      <main
        ref={mainRef}
        className="flex-1 overflow-y-auto scroll-smooth"
        style={{
          paddingBottom: "var(--player-height, 90px)",
          paddingLeft: 0,
        }}
      >
        {/* Mobile top bar */}
        <div
          className="md:hidden sticky top-0 z-20 flex items-center justify-between px-4 h-14"
          style={{
            background: "rgba(18,18,18,0.95)",
            backdropFilter: "blur(10px)",
            borderBottom: "1px solid #282828",
          }}
        >
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-full transition-colors hover:bg-white/10"
            style={{ color: "#b3b3b3" }}
            aria-label="Open navigation"
          >
            <Menu size={20} />
          </button>
          <span className="font-black text-white text-base tracking-tight">
            KYLE<span style={{ color: "#1ed760" }}>.FM</span>
          </span>
          <div className="w-10" />
        </div>

        {/* Main content — left-padded on desktop to clear sidebar */}
        <div className="md:pl-[260px]">
          {children}
        </div>
      </main>

      <NowPlayingBar
        activeSection={activeSection}
        scrollFraction={scrollFraction}
        onScrub={scrubTo}
      />
    </div>
  );
}
