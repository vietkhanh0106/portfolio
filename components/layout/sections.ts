import { User, GraduationCap, Disc3, Zap, Briefcase, Award, Mail } from "lucide-react";
import profile from "@/data/profile.json";

export const SECTION_ORDER = [
  { id: "about", label: "About", icon: User, meta: "Bio" },
  { id: "education", label: "Education", icon: GraduationCap, meta: `${profile.education.items.length} entries` },
  { id: "projects", label: "Projects", icon: Disc3, meta: `${profile.projects.items.length} albums` },
  { id: "skills", label: "Skills", icon: Zap, meta: `${profile.skills.categories.flatMap((c) => c.skills).length} tracks` },
  { id: "experience", label: "Experience", icon: Briefcase, meta: `${profile.experience.items.length} role` },
  { id: "certifications", label: "Certifications", icon: Award, meta: `${profile.certifications.items.length} awards` },
  { id: "contact", label: "Contact", icon: Mail, meta: "Open" },
] as const;

export const SECTION_IDS = SECTION_ORDER.map((s) => s.id);
