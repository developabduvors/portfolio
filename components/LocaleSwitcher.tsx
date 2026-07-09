"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const labels: Record<(typeof routing.locales)[number], string> = {
  uz: "O'zbekcha",
  ru: "Русский",
  en: "English",
};

export default function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <span className="relative inline-block">
      <select
        value={locale}
        aria-label="Til / Язык / Language"
        onChange={(e) =>
          router.replace(pathname, {
            locale: e.target.value as (typeof routing.locales)[number],
          })
        }
        className="cursor-pointer appearance-none rounded-md border border-line bg-surface py-2 pl-3 pr-8 font-mono text-xs text-ink shadow-crisp transition-colors hover:border-accent/50 focus:border-accent focus:outline-none"
      >
        {routing.locales.map((l) => (
          <option key={l} value={l} className="bg-surface text-ink">
            {labels[l]}
          </option>
        ))}
      </select>
      <span
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-muted"
        aria-hidden
      >
        ▼
      </span>
    </span>
  );
}
