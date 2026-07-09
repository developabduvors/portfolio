export default function SkillBadge({ name }: { name: string }) {
  return (
    <span className="rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-sm text-muted shadow-crisp transition-colors hover:border-accent/50 hover:text-ink">
      {name}
    </span>
  );
}
