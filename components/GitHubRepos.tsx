import { getTranslations } from "next-intl/server";
import { GitHubIcon } from "./icons";
import { contacts } from "@/lib/projects";

type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  fork: boolean;
};

const langColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572a5",
  HTML: "#e34c26",
  CSS: "#663399",
};

/* Repos hidden from the portfolio (owner's choice) — compare lowercase */
const hiddenRepos = new Set([
  "ielts-pro",
  "odontohub",
  "econur-frontend",
  "econur-backend",
  "gullar",
]);

/* Server component: repos are fetched at build time and refreshed
   hourly via ISR — no client JS, no API key needed for public repos. */
export default async function GitHubRepos({ locale }: { locale: string }) {
  const t = await getTranslations("projects");

  let repos: Repo[] = [];
  try {
    const res = await fetch(
      "https://api.github.com/users/developabduvors/repos?sort=pushed&per_page=12",
      { next: { revalidate: 3600 } },
    );
    if (res.ok) repos = await res.json();
  } catch {
    /* GitHub unreachable — section simply doesn't render */
  }

  const visible = repos
    .filter((r) => !r.fork && !hiddenRepos.has(r.name.toLowerCase()))
    .slice(0, 6);
  if (visible.length === 0) return null;

  const dateFmt = new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
  });

  return (
    <section className="mt-20">
      <p className="font-mono text-sm text-accent">
        <span className="text-muted">~/</span>github
      </p>
      <h2 className="mt-4 font-heading text-xl font-semibold sm:text-2xl">
        {t("githubTitle")}
      </h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((r) => (
          <a
            key={r.id}
            href={r.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-3 rounded-lg border border-line bg-surface p-5 shadow-soft transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-lift"
          >
            <div className="flex items-center gap-2.5">
              <GitHubIcon className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
              <span className="truncate font-mono text-sm text-ink">
                {r.name}
              </span>
            </div>
            {r.description && (
              <p className="line-clamp-2 text-sm text-muted">{r.description}</p>
            )}
            <div className="mt-auto flex items-center gap-4 pt-1 font-mono text-xs text-muted">
              {r.language && (
                <span className="flex items-center gap-1.5">
                  <i
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: langColors[r.language] ?? "#92a5a1",
                    }}
                    aria-hidden
                  />
                  {r.language}
                </span>
              )}
              <span>{dateFmt.format(new Date(r.pushed_at))}</span>
            </div>
          </a>
        ))}
      </div>
      <div className="mt-8">
        <a
          href={contacts.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-sm text-accent transition-colors hover:text-ink"
        >
          {t("githubViewAll")} →
        </a>
      </div>
    </section>
  );
}
