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
    "w-full rounded-md border border-line bg-surface px-4 py-3 text-sm text-ink shadow-crisp placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none";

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
        className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-bg shadow-glow transition-all hover:-translate-y-0.5 hover:opacity-90 disabled:translate-y-0 disabled:opacity-50"
      >
        {pending ? t("sending") : t("send")}
      </button>

      {state.status === "success" && (
        <p
          role="status"
          className="rounded-md border border-ok/30 bg-ok/10 px-4 py-3 text-sm text-ok"
        >
          {t("success")}
        </p>
      )}
      {state.status === "error" && (
        <p
          role="alert"
          className="rounded-md border border-err/30 bg-err/10 px-4 py-3 text-sm text-err"
        >
          {t("error")}
        </p>
      )}
    </form>
  );
}
