import { getTranslations, setRequestLocale } from "next-intl/server";
import { contacts } from "@/lib/projects";
import Eyebrow from "@/components/Eyebrow";
import ContactForm from "@/components/ContactForm";
import {
  GitHubIcon,
  TelegramIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";

type Props = { params: Promise<{ locale: string }> };

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  const channels = [
    {
      label: t("githubLabel"),
      value: "github.com/developabduvors",
      href: contacts.github,
      Icon: GitHubIcon,
    },
    {
      label: t("telegramLabel"),
      value: "t.me/abduvo",
      href: contacts.telegram,
      Icon: TelegramIcon,
    },
    {
      label: t("linkedinLabel"),
      value: "linkedin.com/in/abduvoris",
      href: contacts.linkedin,
      Icon: LinkedInIcon,
    },
    {
      label: t("emailLabel"),
      value: contacts.email,
      href: `mailto:${contacts.email}`,
      Icon: MailIcon,
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Eyebrow path="contact" />
      <h1 className="mt-4 font-display text-3xl font-semibold sm:text-5xl">
        {t("title")}
      </h1>
      <p className="mt-4 max-w-xl font-accent text-lg italic text-muted">
        {t("lead")}
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <div className="rounded-lg border border-line bg-surface/50 p-6 shadow-soft sm:p-8">
          <h2 className="font-heading text-xl font-semibold">
            {t("formTitle")}
          </h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        <div className="grid content-start gap-4">
          {channels.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-lg border border-line bg-surface px-5 py-4 shadow-soft transition-colors hover:border-accent/50"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-line bg-elev text-accent shadow-crisp transition-colors group-hover:border-accent/50">
                <c.Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-wide text-muted">
                  {c.label}
                </p>
                <p className="mt-1 text-sm text-ink sm:text-base">{c.value}</p>
              </div>
            </div>
            <span className="font-mono text-accent opacity-0 transition-opacity group-hover:opacity-100">
              →
            </span>
          </a>
          ))}
        </div>
      </div>
    </section>
  );
}
