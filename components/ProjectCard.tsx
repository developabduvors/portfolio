import { useTranslations } from "next-intl";
import type { Project } from "@/lib/projects";

/* Signature element: each live project rendered as a browser window,
   real URL in the title bar — the design itself says "this is shipped". */
export default function ProjectCard({ project }: { project: Project }) {
  const t = useTranslations("projects");

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_20px_60px_-20px_rgba(245,165,36,0.3)]"
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-line bg-elev px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <i className="h-2.5 w-2.5 rounded-full bg-line" />
          <i className="h-2.5 w-2.5 rounded-full bg-line" />
          <i className="h-2.5 w-2.5 rounded-full bg-line" />
        </span>
        <span className="truncate rounded-md bg-bg px-3 py-1 font-mono text-xs text-muted">
          {project.displayUrl}
        </span>
      </div>

      {/* Placeholder "viewport" until a real screenshot is added */}
      <div
        className={`relative flex h-44 items-end overflow-hidden bg-linear-to-br p-4 ${project.gradient}`}
      >
        <span
          className="pointer-events-none absolute -right-6 -top-8 font-display text-[120px] font-bold leading-none text-ink/4 transition-transform duration-500 group-hover:scale-110"
          aria-hidden
        >
          {project.name.charAt(0)}
        </span>
        <span className="font-display text-3xl font-semibold text-ink/90 transition-transform duration-300 group-hover:-translate-y-1">
          {project.name}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-sm leading-relaxed text-muted">
          {t(`${project.slug}.description`)}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="shrink-0 font-mono text-xs text-accent opacity-0 transition-opacity group-hover:opacity-100">
            {t("visit")} →
          </span>
        </div>
      </div>
    </a>
  );
}
