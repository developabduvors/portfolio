import { getTranslations, setRequestLocale } from "next-intl/server";
import { skillGroups, skills } from "@/lib/projects";
import SkillBadge from "@/components/SkillBadge";
import Eyebrow from "@/components/Eyebrow";

type Props = { params: Promise<{ locale: string }> };

const timelineSteps = ["1", "2", "3", "4"] as const;
const processSteps = ["1", "2", "3", "4"] as const;
const languageKeys = ["uz", "ru", "en"] as const;

const groupLabels = {
  Frontend: "groupFrontend",
  Backend: "groupBackend",
  Tools: "groupTools",
} as const;

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const th = await getTranslations("home");

  const stats = [
    { value: "3+", label: th("statsProjects") },
    { value: String(skills.length), label: th("statsTech") },
    { value: "3", label: th("statsLangs") },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Eyebrow path="about" />
      <h1 className="mt-4 font-display text-3xl font-semibold sm:text-5xl">
        {t("title")}
      </h1>
      <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
        <p className="font-accent text-lg italic sm:text-xl">{t("p1")}</p>
        <p>{t("p2")}</p>
      </div>

      <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-line bg-surface px-4 py-6 text-center shadow-soft transition-colors hover:border-accent/50"
          >
            <p className="font-display text-3xl font-semibold text-accent">
              {s.value}
            </p>
            <p className="mt-2 text-xs text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <h2 className="mt-20 font-heading text-xl font-semibold sm:text-2xl">
        {t("timelineTitle")}
      </h2>
      <ol className="mt-8 max-w-2xl">
        {timelineSteps.map((step, i) => (
          <li key={step} className="relative flex gap-6 pb-10 last:pb-0">
            {/* Rail: dot + connecting line */}
            <span className="flex flex-col items-center" aria-hidden>
              <span className="mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-accent bg-bg" />
              {i < timelineSteps.length - 1 && (
                <span className="mt-2 w-px flex-1 bg-line" />
              )}
            </span>
            <div>
              <p className="font-mono text-sm text-sand">
                {t(`timeline.${step}.year`)}
              </p>
              <p className="mt-1 font-heading text-base font-semibold">
                {t(`timeline.${step}.title`)}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t(`timeline.${step}.text`)}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* Process */}
      <h2 className="mt-20 font-heading text-xl font-semibold sm:text-2xl">
        {t("processTitle")}
      </h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step) => (
          <div
            key={step}
            className="rounded-lg border border-line bg-surface p-5 shadow-soft transition-colors hover:border-accent/50"
          >
            <p className="font-mono text-sm text-sand">0{step}</p>
            <p className="mt-3 font-heading text-base font-semibold">
              {t(`process.${step}.title`)}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {t(`process.${step}.text`)}
            </p>
          </div>
        ))}
      </div>

      {/* Skills, grouped */}
      <h2 className="mt-20 font-heading text-xl font-semibold sm:text-2xl">
        {t("skillsTitle")}
      </h2>
      <div className="mt-8 grid max-w-3xl gap-8">
        {skillGroups.map((group) => (
          <div key={group.key}>
            <p className="font-mono text-xs uppercase tracking-wide text-muted">
              {t(groupLabels[group.key])}
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {group.items.map((s) => (
                <SkillBadge key={s} name={s} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Languages */}
      <h2 className="mt-20 font-heading text-xl font-semibold sm:text-2xl">
        {t("langsTitle")}
      </h2>
      <div className="mt-8 grid max-w-2xl gap-4 sm:grid-cols-3">
        {languageKeys.map((key) => (
          <div
            key={key}
            className="rounded-lg border border-line bg-surface px-5 py-5 shadow-soft transition-colors hover:border-accent/50"
          >
            <p className="font-heading text-base font-semibold">
              {t(`langs.${key}.name`)}
            </p>
            <p className="mt-1 font-mono text-xs text-accent">
              {t(`langs.${key}.level`)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
