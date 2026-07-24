export default function SectionLabel({
  sheet,
  title,
  light = false,
}: {
  sheet: string;
  title: string;
  light?: boolean;
}) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-3 mb-3">
        <span
          className={`sheet-label text-[11px] uppercase ${
            light ? "text-safety-orange-dim" : "text-caution-yellow"
          }`}
        >
          {sheet}
        </span>
        <span
          className={`h-px flex-1 max-w-[64px] ${
            light ? "bg-steel-gray/40" : "bg-blueprint-line/50"
          }`}
        />
      </div>
      <h2
        className={`font-display font-semibold text-3xl sm:text-4xl tracking-tight ${
          light ? "text-ink" : "text-paper"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
