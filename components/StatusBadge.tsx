export function StatusBadge({ status }: { status: string }) {
  return (
    <span className="font-mono text-[11px] tracking-[0.08em] text-ink-muted uppercase">
      {status}
    </span>
  );
}
