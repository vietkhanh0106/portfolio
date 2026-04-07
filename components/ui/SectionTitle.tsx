interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div
          className="w-8 h-0.5 rounded-full"
          style={{ background: "var(--accent)" }}
        />
        <h2 className="section-title">{title}</h2>
      </div>
      {subtitle && (
        <p className="section-subtitle pl-11">{subtitle}</p>
      )}
    </div>
  );
}
