import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { projects, skills, contacts } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import SkillBadge from "@/components/SkillBadge";
import Eyebrow from "@/components/Eyebrow";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("hero");
  const th = await getTranslations("home");

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6 sm:pt-32">
        <Eyebrow path="home" />
        <p className="mt-6 text-lg text-muted">{t("greeting")}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold leading-tight sm:text-6xl">
          {t("name")}
        </h1>
        <p className="caret mt-4 font-mono text-lg text-accent sm:text-xl">
          {t("role")}
        </p>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {t("lead")}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-85"
          >
            {t("ctaProjects")}
          </Link>
          <Link
            href="/contact"
            className="rounded-lg border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent/60"
          >
            {t("ctaContact")}
          </Link>
        </div>
      </section>

      {/* Skills strip */}
      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <Eyebrow path="skills" />
          <div className="mt-5 flex flex-wrap gap-2.5">
            {skills.map((s) => (
              <SkillBadge key={s} name={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Eyebrow path="projects" />
        <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
          {th("featuredTitle")}
        </h2>
        <p className="mt-3 max-w-xl text-muted">{th("featuredLead")}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/projects"
            className="font-mono text-sm text-accent hover:underline"
          >
            {th("viewAll")} →
          </Link>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            {th("ctaTitle")}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted">{th("ctaLead")}</p>
          <a
            href={`mailto:${contacts.email}`}
            className="mt-8 inline-block rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-85"
          >
            {th("ctaButton")}
          </a>
        </div>
      </section>
    </>
  );
}
