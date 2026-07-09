import { getTranslations, setRequestLocale } from "next-intl/server";
import { skills } from "@/lib/projects";
import SkillBadge from "@/components/SkillBadge";
import Eyebrow from "@/components/Eyebrow";

type Props = { params: Promise<{ locale: string }> };

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const th = await getTranslations("home");

  const stats = [
    { value: "3+", label: th("statsProjects") },
    { value: "10", label: th("statsTech") },
    { value: "3", label: th("statsLangs") },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Eyebrow path="about" />
      <h1 className="mt-4 font-display text-3xl font-semibold sm:text-5xl">
        {t("title")}
      </h1>
      <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
        <p>{t("p1")}</p>
        <p>{t("p2")}</p>
      </div>

      <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-line bg-surface px-4 py-6 text-center transition-colors hover:border-accent/50"
          >
            <p className="font-display text-3xl font-semibold text-accent">
              {s.value}
            </p>
            <p className="mt-2 text-xs text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-16 font-display text-xl font-semibold sm:text-2xl">
        {t("skillsTitle")}
      </h2>
      <div className="mt-6 flex max-w-2xl flex-wrap gap-2.5">
        {skills.map((s) => (
          <SkillBadge key={s} name={s} />
        ))}
      </div>
    </section>
  );
}
