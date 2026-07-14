"use client";

import { useState, useEffect, useRef } from "react";
import { Github, Linkedin, Mail, Shuffle, SkipBack, SkipForward, Repeat, Play, Heart } from "lucide-react";
import Image from "next/image";
import profile from "@/data/profile.json";
import { SECTION_IDS } from "./sections";

interface NowPlayingBarProps {
  activeSection: string;
  scrollFraction: number;
  onScrub: (fraction: number, instant: boolean) => void;
}

function goToSection(direction: -1 | 1, activeSection: string) {
  const currentIndex = SECTION_IDS.indexOf(activeSection as (typeof SECTION_IDS)[number]);
  const nextIndex = currentIndex === -1 ? 0 : currentIndex + direction;
  const clampedIndex = Math.min(Math.max(nextIndex, 0), SECTION_IDS.length - 1);
  document.getElementById(SECTION_IDS[clampedIndex])?.scrollIntoView({ behavior: "smooth" });
}

function shuffleToSection(activeSection: string) {
  const candidates = SECTION_IDS.filter((id) => id !== activeSection);
  const pool = candidates.length > 0 ? candidates : SECTION_IDS;
  const randomId = pool[Math.floor(Math.random() * pool.length)];
  document.getElementById(randomId)?.scrollIntoView({ behavior: "smooth" });
}

export function NowPlayingBar({ activeSection, scrollFraction, onScrub }: NowPlayingBarProps) {
  const [liked, setLiked] = useState(false);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLiked(localStorage.getItem("kyle-fm-liked") === "true");
  }, []);

  const toggleLiked = () => {
    setLiked((v) => {
      const next = !v;
      localStorage.setItem("kyle-fm-liked", String(next));
      return next;
    });
  };

  const fractionFromEvent = (e: { clientX: number }) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    return Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    trackRef.current?.setPointerCapture(e.pointerId);
    setDragging(true);
    onScrub(fractionFromEvent(e), true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    onScrub(fractionFromEvent(e), true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    trackRef.current?.releasePointerCapture(e.pointerId);
    setDragging(false);
  };

  return (
    <footer
      className="group fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between px-4"
      style={{
        height: "var(--player-height, 90px)",
        background: "#181818",
        borderTop: "1px solid #282828",
      }}
    >
      {/* LEFT — Now playing info */}
      <div className="flex items-center gap-3 w-[30%] min-w-0">
        {/* Album art — Exeter green gradient */}
        <div
          className="w-14 h-14 rounded shrink-0 flex items-center justify-center overflow-hidden"
          style={{ background: "linear-gradient(135deg, #00c896 0%, #003c3c 100%)" }}
        >
          <Image
            src="/Exeter-Logo.png"
            alt="University of Exeter"
            width={40}
            height={40}
            className="opacity-90"
            unoptimized
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white truncate">
            MSc Business Analytics
          </p>
          <p className="text-xs truncate" style={{ color: "#b3b3b3" }}>
            University of Exeter
          </p>
        </div>
        <button
          onClick={toggleLiked}
          className="hidden sm:block ml-2 transition-colors hover:scale-110"
          style={{ color: liked ? "var(--accent)" : "#b3b3b3" }}
          aria-label={liked ? "Unlike" : "Like"}
          aria-pressed={liked}
        >
          <Heart size={16} fill={liked ? "var(--accent)" : "none"} />
        </button>
      </div>

      {/* CENTER — Playback controls + scroll scrubber */}
      <div className="flex flex-col items-center gap-1 w-[40%]">
        <div className="flex items-center gap-4">
          <button
            onClick={() => shuffleToSection(activeSection)}
            className="hidden sm:block transition-colors hover:text-white"
            style={{ color: "#b3b3b3" }}
            aria-label="Jump to a random section"
          >
            <Shuffle size={14} />
          </button>
          <button
            onClick={() => goToSection(-1, activeSection)}
            className="transition-all duration-150 opacity-40 group-hover:opacity-100 hover:text-white"
            style={{ color: "#b3b3b3" }}
            aria-label="Previous section"
          >
            <SkipBack size={18} />
          </button>
          {/* Play button — jumps to Projects */}
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-105"
            style={{ background: "var(--accent)" }}
            aria-label="Jump to Projects"
          >
            <Play size={14} fill="#000" color="#000" className="ml-0.5" />
          </button>
          <button
            onClick={() => goToSection(1, activeSection)}
            className="transition-all duration-150 opacity-40 group-hover:opacity-100 hover:text-white"
            style={{ color: "#b3b3b3" }}
            aria-label="Next section"
          >
            <SkipForward size={18} />
          </button>
          <button
            onClick={() => onScrub(0, false)}
            className="hidden sm:block transition-colors hover:text-white"
            style={{ color: "#b3b3b3" }}
            aria-label="Rewind to the beginning"
          >
            <Repeat size={14} />
          </button>
        </div>

        {/* Scroll scrubber — drag or click to scroll the page */}
        <div className="hidden sm:flex items-center gap-2 w-full max-w-xs">
          <span className="text-[10px] w-10 text-right" style={{ color: "#b3b3b3" }}>
            Sep &apos;25
          </span>
          <div
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="flex-1 h-1 rounded-full bg-[#4d4d4d] relative group/track cursor-pointer touch-none"
          >
            <div
              className="h-full rounded-full pointer-events-none"
              style={{ width: `${scrollFraction * 100}%`, background: "var(--accent)" }}
            />
            <div
              className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full pointer-events-none transition-opacity ${
                dragging ? "opacity-100" : "opacity-0 group-hover/track:opacity-100"
              }`}
              style={{ left: `calc(${scrollFraction * 100}% - 6px)`, background: "white" }}
            />
          </div>
          <span className="text-[10px] w-10" style={{ color: "#b3b3b3" }}>
            Sep &apos;26
          </span>
        </div>
      </div>

      {/* RIGHT — Status + socials */}
      <div className="flex items-center gap-4 w-[30%] justify-end">
        {profile.personal.availableForWork && (
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full"
            style={{ background: "var(--accent-dim)", border: "1px solid rgba(30,215,96,0.2)" }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--accent)" }} />
            <span className="text-xs font-bold" style={{ color: "var(--accent)" }}>OPEN TO WORK</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <a
            href={profile.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full transition-colors hover:text-white hover:bg-white/10"
            style={{ color: "#b3b3b3" }}
            aria-label="GitHub"
          >
            <Github size={22} />
          </a>
          <a
            href={profile.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full transition-colors hover:text-white hover:bg-white/10"
            style={{ color: "#b3b3b3" }}
            aria-label="LinkedIn"
          >
            <Linkedin size={22} />
          </a>
          <a
            href={`mailto:${profile.personal.email}`}
            className="p-1.5 rounded-full transition-colors hover:text-white hover:bg-white/10"
            style={{ color: "#b3b3b3" }}
            aria-label="Email"
          >
            <Mail size={22} />
          </a>
        </div>
      </div>
    </footer>
  );
}
