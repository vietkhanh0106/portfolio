"use client";

import { useState, useEffect } from "react";
import { Music2, X, ChevronRight } from "lucide-react";
import { SECTION_ORDER } from "./sections";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

export function Sidebar({ isOpen, onClose, activeSection }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed left-0 top-0 z-40 flex flex-col bg-black
          w-[260px] transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
        style={{ bottom: "var(--player-height, 90px)" }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <a href="#hero" className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: "var(--accent)" }}
            >
              <Music2 size={16} color="#000" />
            </div>
            <span className="font-black text-white text-lg tracking-tight">
              KYLE<span style={{ color: "var(--accent)" }}>.FM</span>
            </span>
          </a>
          <button
            onClick={onClose}
            className="md:hidden p-1 rounded-full text-[#b3b3b3] hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Library header */}
        <div className="px-6 pt-4 pb-2 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-widest text-[#b3b3b3]">
            Your Library
          </span>
          <ChevronRight size={14} className="text-[#6a6a6a]" />
        </div>

        {/* Nav items — styled as playlist entries */}
        <nav className="flex-1 overflow-y-auto px-3 space-y-0.5">
          {SECTION_ORDER.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-150 group ${
                  isActive
                    ? "bg-[#1f1f1f]"
                    : "hover:bg-[#1a1a1a]"
                }`}
              >
                <div
                  className="w-10 h-10 rounded flex items-center justify-center shrink-0"
                  style={{
                    background: isActive ? "var(--accent-dim)" : "#282828",
                  }}
                >
                  <Icon
                    size={16}
                    style={{ color: isActive ? "var(--accent)" : "#b3b3b3" }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-semibold leading-tight truncate"
                    style={{ color: isActive ? "#ffffff" : "#b3b3b3" }}
                  >
                    {item.label}
                  </p>
                  <p className="text-xs truncate" style={{ color: "#6a6a6a" }}>
                    {item.meta}
                  </p>
                </div>
                {isActive && (
                  <div
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: "var(--accent)" }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Bottom — languages */}
        <div className="px-5 py-4 border-t border-[#282828]">
          <p className="text-xs leading-relaxed" style={{ color: "#6a6a6a" }}>
            Data Analyst · Available in&nbsp;
            <span style={{ color: "#b3b3b3" }}>Exeter & Remote</span>
          </p>
        </div>
      </aside>
    </>
  );
}
