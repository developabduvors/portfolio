/* Terminal-path style section label, e.g. "~/projects" */
export default function Eyebrow({ path }: { path: string }) {
  return (
    <p className="font-mono text-sm text-accent">
      <span className="text-muted">~/</span>
      {path}
    </p>
  );
}
