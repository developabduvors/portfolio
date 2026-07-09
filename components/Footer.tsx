import { useTranslations } from "next-intl";
import { contacts } from "@/lib/projects";

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-mono text-sm text-ink">
            abduvoris<span className="text-accent">_</span>dev
          </p>
          <p className="mt-1 text-xs text-muted">{t("tagline")}</p>
        </div>
        <div className="flex items-center gap-4 font-mono text-xs text-muted">
          <a
            href={contacts.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={contacts.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            Telegram
          </a>
          <a
            href={contacts.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <span>© {year}</span>
        </div>
      </div>
    </footer>
  );
}
