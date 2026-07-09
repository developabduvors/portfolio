"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import {
  sendContactMessage,
  type ContactState,
} from "@/app/actions/contact";

const initialState: ContactState = { status: "idle" };

export default function ContactForm() {
  const t = useTranslations("contact.form");
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState,
  );

  const inputCls =
    "w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none";

  return (
    <form action={formAction} className="grid gap-4">
      <label className="grid gap-2">
        <span className="font-mono text-xs uppercase tracking-wide text-muted">
          {t("name")} *
        </span>
        <input name="name" required maxLength={100} className={inputCls} />
      </label>

      <label className="grid gap-2">
        <span className="font-mono text-xs uppercase tracking-wide text-muted">
          {t("contact")}
        </span>
        <input name="contact" maxLength={200} className={inputCls} />
      </label>

      <label className="grid gap-2">
        <span className="font-mono text-xs uppercase tracking-wide text-muted">
          {t("message")} *
        </span>
        <textarea
          name="message"
          required
          maxLength={2000}
          rows={5}
          className={`${inputCls} resize-y`}
        />
      </label>

      {/* Honeypot — hidden from humans, bots fill it */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-bg shadow-[0_10px_35px_-10px_rgba(245,165,36,0.55)] transition-all hover:-translate-y-0.5 hover:opacity-90 disabled:translate-y-0 disabled:opacity-50"
      >
        {pending ? t("sending") : t("send")}
      </button>

      {state.status === "success" && (
        <p
          role="status"
          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
        >
          {t("success")}
        </p>
      )}
      {state.status === "error" && (
        <p
          role="alert"
          className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          {t("error")}
        </p>
      )}
    </form>
  );
}
