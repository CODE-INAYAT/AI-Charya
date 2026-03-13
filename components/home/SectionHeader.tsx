type SectionHeaderProps = {
  badge: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeader({
  badge,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const alignment = align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`flex flex-col gap-3 ${alignment} ${className}`.trim()}>
      <p className="section-kicker">{badge}</p>
      <h2 className="section-title">{title}</h2>
      <p className="max-w-2xl text-base leading-relaxed text-[color:var(--muted)] md:text-lg">{description}</p>
    </div>
  );
}
