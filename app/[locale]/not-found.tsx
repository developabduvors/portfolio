import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFoundPage() {
  const t = useTranslations("notFound");

  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center px-4 py-32 text-center sm:px-6">
      <p className="font-mono text-sm text-accent">
        <span className="text-muted">~/</span>404
      </p>
      <h1 className="mt-6 font-display text-6xl font-semibold text-ink sm:text-8xl">
        404
      </h1>
      <p className="mt-4 font-display text-xl font-semibold sm:text-2xl">
        {t("title")}
      </p>
      <p className="mt-3 max-w-md text-muted">{t("lead")}</p>
      <Link
        href="/"
        className="mt-10 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-bg shadow-[0_10px_35px_-10px_rgba(245,165,36,0.55)] transition-all hover:-translate-y-0.5 hover:opacity-90"
      >
        {t("back")}
      </Link>
    </section>
  );
}
