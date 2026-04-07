"use client";

import { useState, useEffect } from "react";
import profile from "@/data/profile.json";

type CheckResult = { label: string; status: "ok" | "warn" | "error"; detail?: string };

function runChecks(): CheckResult[] {
  const results: CheckResult[] = [];

  // Required fields
  const required: Array<[string, unknown]> = [
    ["personal.name", profile.personal.name],
    ["personal.email", profile.personal.email],
    ["personal.title", profile.personal.title],
    ["personal.linkedin", profile.personal.linkedin],
    ["personal.github", profile.personal.github],
  ];

  for (const [key, val] of required) {
    if (!val || String(val).includes("PLACEHOLDER")) {
      results.push({ label: key, status: "warn", detail: "Placeholder or missing — update profile.json" });
    } else {
      results.push({ label: key, status: "ok" });
    }
  }

  // Projects
  const noGithub = profile.projects.items.filter((p) => !p.githubUrl && !p.liveUrl);
  if (noGithub.length > 0) {
    results.push({
      label: "projects without links",
      status: "warn",
      detail: noGithub.map((p) => p.title).join(", "),
    });
  }

  // Certifications credential URLs
  const noCred = profile.certifications.items.filter((c) => !c.credentialUrl);
  if (noCred.length > 0) {
    results.push({
      label: "certs without credentialUrl",
      status: "warn",
      detail: noCred.map((c) => c.name).join(", "),
    });
  }

  return results;
}

export function DevDebugPanel() {
  const [open, setOpen] = useState(false);
  const [checks, setChecks] = useState<CheckResult[]>([]);

  useEffect(() => {
    const results = runChecks();
    setChecks(results);
    const warnings = results.filter((r) => r.status !== "ok");
    if (warnings.length > 0) {
      console.warn("[Portfolio Dev] Config warnings:", warnings);
    }
  }, []);

  const warnings = checks.filter((c) => c.status !== "ok");

  return (
    <div className="fixed bottom-4 left-4 z-[9999] font-mono text-xs">
      <button
        onClick={() => setOpen((v) => !v)}
        className="px-3 py-1.5 rounded-lg text-white text-xs font-bold shadow-lg"
        style={{
          background: warnings.length > 0 ? "#f59e0b" : "#10b981",
        }}
      >
        🛠 Dev {warnings.length > 0 ? `· ${warnings.length} warn` : "· All OK"}
      </button>

      {open && (
        <div
          className="mt-2 w-80 rounded-xl border shadow-2xl overflow-hidden"
          style={{ background: "#0d1630", borderColor: "#1e293b" }}
        >
          <div className="px-4 py-3 border-b" style={{ borderColor: "#1e293b" }}>
            <p className="font-bold text-white">Profile Config Status</p>
            <p className="text-[#94a3b8]">Only visible in dev mode</p>
          </div>
          <div className="max-h-64 overflow-y-auto p-3 space-y-1.5">
            {checks.map((c, i) => (
              <div key={i} className="flex items-start gap-2">
                <span>
                  {c.status === "ok" ? "✅" : c.status === "warn" ? "⚠️" : "❌"}
                </span>
                <div>
                  <span style={{ color: "#f1f5f9" }}>{c.label}</span>
                  {c.detail && (
                    <p style={{ color: "#94a3b8" }} className="mt-0.5">
                      {c.detail}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
