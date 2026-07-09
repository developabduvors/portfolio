import { useTranslations } from "next-intl";
import { contacts } from "@/lib/projects";
import { GitHubIcon, TelegramIcon, LinkedInIcon, MailIcon } from "./icons";

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  const socials = [
    { label: "GitHub", href: contacts.github, Icon: GitHubIcon },
    { label: "Telegram", href: contacts.telegram, Icon: TelegramIcon },
    { label: "LinkedIn", href: contacts.linkedin, Icon: LinkedInIcon },
    { label: "Email", href: `mailto:${contacts.email}`, Icon: MailIcon },
  ];

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-mono text-base font-bold tracking-tight text-ink">
            <span className="text-accent">&lt;</span>
            abduvoris<span className="text-accent">_</span>dev
            <span className="text-accent">/&gt;</span>
          </p>
          <p className="mt-1 font-accent text-sm italic text-muted">
            {t("tagline")}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted shadow-crisp transition-colors hover:border-accent/50 hover:text-accent"
            >
              <s.Icon className="h-4 w-4" />
            </a>
          ))}
          <span className="ml-2 font-mono text-xs text-muted">© {year}</span>
        </div>
      </div>
    </footer>
  );
}
