#!/usr/bin/env node
/**
 * Pre-deploy checker — run before every deployment.
 * Catches common issues before they hit the build server.
 *
 * Usage: node scripts/pre-deploy-check.js
 *        npm run pre-deploy
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
let errors = 0;
let warnings = 0;

function ok(msg) { console.log(`  ✅  ${msg}`); }
function warn(msg) { console.warn(`  ⚠️   ${msg}`); warnings++; }
function fail(msg) { console.error(`  ❌  ${msg}`); errors++; }
function header(title) { console.log(`\n── ${title} ${"─".repeat(Math.max(0, 50 - title.length))}`); }

// ── 1. profile.json ──────────────────────────────────────────────────────────
header("Checking data/profile.json");

const profilePath = path.join(ROOT, "data", "profile.json");
if (!fs.existsSync(profilePath)) {
  fail("data/profile.json not found");
} else {
  let profile;
  try {
    profile = JSON.parse(fs.readFileSync(profilePath, "utf8"));
    ok("profile.json is valid JSON");
  } catch (e) {
    fail(`profile.json parse error: ${e.message}`);
    process.exit(1);
  }

  const REQUIRED = [
    ["personal.name", profile?.personal?.name],
    ["personal.email", profile?.personal?.email],
    ["personal.title", profile?.personal?.title],
    ["personal.linkedin", profile?.personal?.linkedin],
    ["personal.github", profile?.personal?.github],
    ["seo.title", profile?.seo?.title],
    ["seo.description", profile?.seo?.description],
  ];

  for (const [key, val] of REQUIRED) {
    if (!val) {
      fail(`Missing required field: ${key}`);
    } else if (String(val).includes("PLACEHOLDER")) {
      warn(`${key} still has a PLACEHOLDER value — update before going live`);
    } else {
      ok(`${key} is set`);
    }
  }

  const projects = profile?.projects?.items ?? [];
  if (projects.length === 0) {
    warn("No projects found in profile.json");
  } else {
    ok(`${projects.length} project(s) found`);
    for (const p of projects) {
      if (!p.title) fail(`Project missing title: ${JSON.stringify(p)}`);
      if (!p.tags || p.tags.length === 0) warn(`Project "${p.title}" has no tags`);
    }
  }
}

// ── 2. Required files ─────────────────────────────────────────────────────────
header("Checking required files");

const REQUIRED_FILES = [
  "app/layout.tsx",
  "app/page.tsx",
  "app/globals.css",
  "components/layout/Header.tsx",
  "components/layout/Footer.tsx",
  "components/sections/Hero.tsx",
  "components/sections/About.tsx",
  "components/sections/Projects.tsx",
  "components/sections/Skills.tsx",
  "components/sections/Experience.tsx",
  "components/sections/Education.tsx",
  "components/sections/Certifications.tsx",
  "components/sections/Contact.tsx",
  "tailwind.config.ts",
  "next.config.ts",
  "tsconfig.json",
  "package.json",
];

for (const file of REQUIRED_FILES) {
  const full = path.join(ROOT, file);
  if (fs.existsSync(full)) {
    ok(file);
  } else {
    fail(`Missing: ${file}`);
  }
}

// Check for resume PDF in public/
const resumePath = path.join(ROOT, "public", "resume.pdf");
if (!fs.existsSync(resumePath)) {
  warn("public/resume.pdf not found — CV download link will be broken. Copy your PDF there.");
} else {
  ok("public/resume.pdf exists");
}

// ── 3. package.json ───────────────────────────────────────────────────────────
header("Checking package.json");

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const REQUIRED_DEPS = ["next", "react", "react-dom", "framer-motion", "lucide-react"];
for (const dep of REQUIRED_DEPS) {
  if (pkg.dependencies?.[dep]) {
    ok(`${dep} in dependencies`);
  } else {
    fail(`Missing dependency: ${dep}`);
  }
}

// ── 4. Import case-sensitivity ────────────────────────────────────────────────
header("Checking import paths for case issues");

function walkFiles(dir, exts, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== "node_modules" && entry.name !== ".next") {
      walkFiles(full, exts, results);
    } else if (exts.some((e) => entry.name.endsWith(e))) {
      results.push(full);
    }
  }
  return results;
}

const tsFiles = walkFiles(ROOT, [".ts", ".tsx"]);
let caseIssues = 0;
for (const file of tsFiles) {
  const content = fs.readFileSync(file, "utf8");
  const importLines = content.match(/from ["']@\/[^"']+["']/g) ?? [];
  for (const imp of importLines) {
    const importPath = imp.replace(/from ["']@\//, "").replace(/["']$/, "");
    const resolved = path.join(ROOT, importPath);
    const withTs = resolved + ".tsx";
    const withIndex = path.join(resolved, "index.tsx");
    if (
      !fs.existsSync(resolved) &&
      !fs.existsSync(withTs) &&
      !fs.existsSync(resolved + ".ts") &&
      !fs.existsSync(withIndex)
    ) {
      warn(`Possible broken import in ${path.relative(ROOT, file)}: ${imp}`);
      caseIssues++;
    }
  }
}
if (caseIssues === 0) ok("No obvious broken imports detected");

// ── 5. Summary ────────────────────────────────────────────────────────────────
console.log(`\n${"═".repeat(54)}`);
console.log(`  Pre-deploy check complete`);
console.log(`  Errors:   ${errors}`);
console.log(`  Warnings: ${warnings}`);
console.log(`${"═".repeat(54)}\n`);

if (errors > 0) {
  console.error("🚫  Fix errors above before deploying.\n");
  process.exit(1);
} else if (warnings > 0) {
  console.warn("⚠️   Warnings found — review before going live.\n");
  process.exit(0);
} else {
  console.log("🚀  All checks passed. Ready to deploy!\n");
  process.exit(0);
}
