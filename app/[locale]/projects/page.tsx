import { getTranslations, setRequestLocale } from "next-intl/server";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import Eyebrow from "@/components/Eyebrow";
import GitHubRepos from "@/components/GitHubRepos";

type Props = { params: Promise<{ locale: string }> };

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects");

  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Eyebrow path="projects" />
      <h1 className="mt-4 font-display text-3xl font-semibold sm:text-5xl">
        {t("title")}
      </h1>
      <p className="mt-4 max-w-xl font-accent text-lg italic text-muted">
        {t("lead")}
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      <GitHubRepos locale={locale} />
    </section>
  );
}
