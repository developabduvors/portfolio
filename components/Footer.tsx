import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { contacts, projects } from "@/lib/projects";
import { GitHubIcon, TelegramIcon, LinkedInIcon, MailIcon } from "./icons";

const navItems = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/projects", key: "projects" },
  { href: "/contact", key: "contact" },
] as const;

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tHero = useTranslations("hero");
  const year = new Date().getFullYear();

  const socials = [
    { label: "GitHub", href: contacts.github, Icon: GitHubIcon },
    { label: "Telegram", href: contacts.telegram, Icon: TelegramIcon },
    { label: "LinkedIn", href: contacts.linkedin, Icon: LinkedInIcon },
    { label: "Email", href: `mailto:${contacts.email}`, Icon: MailIcon },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface/55">
      {/* Subtle top accent highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent"
        aria-hidden
      />
      {/* Ambient teal glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(86,194,176,0.06),transparent_70%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.85fr_0.95fr_1.15fr] lg:gap-8">
          {/* Brand & status */}
          <div>
            <Link
              href="/"
              className="inline-block font-mono text-lg font-bold tracking-tight text-ink transition-colors hover:text-accent"
            >
              <span className="text-accent">&lt;</span>
              abduvoris<span className="text-accent">_</span>dev
              <span className="text-accent">/&gt;</span>
            </Link>
            <p className="mt-3 max-w-xs font-accent text-sm italic leading-relaxed text-muted">
              {t("tagline")}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
              <span className="relative flex h-1.5 w-1.5" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-65" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {tHero("badge")}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-ink/90">
              <span className="text-muted">~/</span>
              {t("navigation")}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center text-sm text-muted transition-colors hover:text-accent"
                  >
                    <span
                      className="w-0 overflow-hidden font-mono text-xs text-accent opacity-0 transition-all group-hover:w-3.5 group-hover:opacity-100"
                      aria-hidden
                    >
                      ›
                    </span>
                    <span>{tNav(item.key)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Live projects */}
          <div>
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-ink/90">
              <span className="text-muted">~/</span>
              {tNav("projects")}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {projects.map((project) => (
                <li key={project.slug}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                  >
                    <span>{project.name}</span>
                    <span
                      className="font-mono text-xs text-muted/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-ink/90">
              <span className="text-muted">~/</span>
              {t("connect")}
            </h2>
            <a
              href={`mailto:${contacts.email}`}
              className="mt-4 inline-block break-all font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              {contacts.email}
            </a>
            <div className="mt-4 flex items-center gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-line bg-bg/50 text-muted shadow-crisp transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
                >
                  <s.Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-line/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted">
            © {year} {tHero("name")}.{" "}
            <span className="hidden sm:inline">{t("rights")}</span>
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
            <span className="font-mono text-[11px] text-muted/80">
              Next.js · TypeScript · Tailwind
            </span>
            <a
              href="#"
              aria-label={t("backToTop")}
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-bg/40 px-2.5 py-1 font-mono text-xs text-muted shadow-crisp transition-all hover:border-accent/50 hover:text-accent"
            >
              <span aria-hidden>↑</span>
              <span>{t("backToTop")}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
