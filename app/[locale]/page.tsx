import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { projects, skills, contacts } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import SkillBadge from "@/components/SkillBadge";
import Eyebrow from "@/components/Eyebrow";
import CodeWindow from "@/components/CodeWindow";
import ContactForm from "@/components/ContactForm";
import {
  GitHubIcon,
  TelegramIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("hero");
  const th = await getTranslations("home");
  const tc = await getTranslations("contact");

  const socials = [
    { label: "GitHub", href: contacts.github, Icon: GitHubIcon },
    { label: "Telegram", href: contacts.telegram, Icon: TelegramIcon },
    { label: "LinkedIn", href: contacts.linkedin, Icon: LinkedInIcon },
    { label: "Email", href: `mailto:${contacts.email}`, Icon: MailIcon },
  ];

  const stats = [
    { value: "3+", label: th("statsProjects") },
    { value: String(skills.length), label: th("statsTech") },
    { value: "3", label: th("statsLangs") },
  ];

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-20 sm:px-6 sm:pt-28 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 font-mono text-xs text-accent">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {t("badge")}
          </span>

          <p className="mt-8 animate-fade-up font-accent text-lg italic text-muted [animation-delay:80ms]">
            {t("greeting")}
          </p>
          <h1 className="mt-2 animate-fade-up font-display text-4xl font-semibold leading-tight [animation-delay:140ms] sm:text-6xl">
            {t("name")}
          </h1>
          <p className="caret mt-4 animate-fade-up font-mono text-lg text-accent [animation-delay:200ms] sm:text-xl">
            {t("role")}
          </p>
          <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-muted [animation-delay:260ms] sm:text-lg">
            {t("lead")}
          </p>

          <div className="mt-10 flex animate-fade-up flex-wrap gap-4 [animation-delay:320ms]">
            <Link
              href="/projects"
              className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-bg shadow-glow transition-all hover:-translate-y-0.5 hover:opacity-90"
            >
              {t("ctaProjects")}
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-line bg-surface/60 px-6 py-3 text-sm font-semibold text-ink shadow-crisp backdrop-blur transition-all hover:-translate-y-0.5 hover:border-accent/60"
            >
              {t("ctaContact")}
            </Link>
          </div>

          <dl className="mt-12 flex animate-fade-up gap-10 [animation-delay:380ms]">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold text-ink">
                  {s.value}
                </dd>
                <dd className="mt-1 text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hidden animate-fade-up [animation-delay:300ms] lg:block">
          <CodeWindow />
        </div>
      </section>

      {/* Skills */}
      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <Eyebrow path="skills" />
          <h2 className="mt-4 font-heading text-xl font-semibold sm:text-2xl">
            {th("skillsTitle")}
          </h2>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {skills.map((s) => (
              <SkillBadge key={s} name={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <Eyebrow path="projects" />
        <h2 className="mt-4 font-heading text-2xl font-semibold sm:text-3xl">
          {th("featuredTitle")}
        </h2>
        <p className="mt-3 max-w-xl font-accent text-lg italic text-muted">
          {th("featuredLead")}
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/projects"
            className="font-mono text-sm text-accent transition-colors hover:text-ink"
          >
            {th("viewAll")} →
          </Link>
        </div>
      </section>

      {/* Contact form panel */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-xl border border-line bg-surface shadow-lift">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_50%_-20%,rgba(86,194,176,0.1),transparent_65%)]"
            aria-hidden
          />
          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="font-mono text-sm text-accent">
                <span className="text-muted">~/</span>contact
              </p>
              <h2 className="mt-4 font-heading text-2xl font-semibold sm:text-3xl">
                {tc("formTitle")}
              </h2>
              <p className="mt-4 max-w-md font-accent text-lg italic text-muted">
                {tc("lead")}
              </p>
              <div className="mt-8 flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-line text-muted shadow-crisp transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <s.Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
