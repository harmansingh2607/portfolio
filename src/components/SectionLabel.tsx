export function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-12 flex items-baseline gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
      <span className="font-semibold text-foreground">{index}</span>
      <span className="h-px flex-1 bg-line" />
      <span>{title}</span>
    </div>
  );
}
