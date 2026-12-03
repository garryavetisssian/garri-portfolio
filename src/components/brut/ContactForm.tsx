"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ActionButton } from "@/components/ui/ActionButton";
import ViceIcon from "@/components/ui/ViceIcon";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "sent" | "error";
type ErrorKey = "formError" | "formErrorSend" | "formNotConfigured";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initial: FormData = { name: "", email: "", subject: "", message: "" };

function isValidEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export default function ContactForm() {
  const { t } = useLanguage();
  const [data, setData] = useState<FormData>(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [errorKey, setErrorKey] = useState<ErrorKey | undefined>();
  const [errorDetail, setErrorDetail] = useState<string | undefined>();
  const [copied, setCopied] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Public-safe key — Web3Forms keys only forward to the email address
  // they're bound to, so exposing them client-side is by design.
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  const update =
    (k: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setData((d) => ({ ...d, [k]: e.target.value }));
      if (status === "error") {
        setStatus("idle");
        setErrorKey(undefined);
        setErrorDetail(undefined);
      }
    };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!data.name.trim() || !data.message.trim() || !isValidEmail(data.email)) {
      setStatus("error");
      setErrorKey("formError");
      setErrorDetail(undefined);
      if (!data.name.trim()) nameRef.current?.focus();
      else if (!isValidEmail(data.email)) emailRef.current?.focus();
      else messageRef.current?.focus();
      return;
    }
    if (!accessKey) {
      setStatus("error");
      setErrorKey("formNotConfigured");
      setErrorDetail("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY missing");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: data.name.trim(),
          email: data.email.trim(),
          subject:
            data.subject.trim() || `Portfolio inquiry from ${data.name.trim()}`,
          message: data.message.trim(),
          from_name: "garri.design contact form",
        }),
      });

      const body = await res.json().catch(() => ({}));

      if (res.ok && body?.success === true) {
        setStatus("sent");
        setData(initial);
        setErrorDetail(undefined);
        return;
      }

      const detail =
        typeof body?.message === "string"
          ? body.message
          : `HTTP ${res.status}`;
      console.error("[contact] Web3Forms returned:", detail, body);
      setStatus("error");
      setErrorKey("formErrorSend");
      setErrorDetail(detail);
    } catch (err) {
      const detail = err instanceof Error ? err.message : "network error";
      console.error("[contact] fetch threw:", detail);
      setStatus("error");
      setErrorKey("formErrorSend");
      setErrorDetail(detail);
    }
  }

  async function handleCopy() {
    const fullText = `From: ${data.name} <${data.email}>\nSubject: ${data.subject || `Portfolio inquiry from ${data.name}`}\n\n${data.message}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked — silent */
    }
  }

  const statusLine = (() => {
    if (status === "sent") return { tone: "ok" as const, text: t.contact.formSubmitDone };
    if (status === "sending")
      return { tone: "info" as const, text: t.contact.formSubmitSending };
    if (status === "error") {
      const message =
        errorKey === "formError"
          ? t.contact.formError
          : errorKey === "formNotConfigured"
          ? t.contact.formNotConfigured
          : t.contact.formErrorSend;
      return { tone: "warn" as const, text: message };
    }
    return null;
  })();

  const isPending = status === "sending";

  return (
    <form
      onSubmit={submit}
      className={styles.form}
      noValidate
    >
      <div className={styles.twoColumns}>
        <Field label={t.contact.formName} required invalid={status === "error" && errorKey === "formError" && !data.name.trim()}>
          <input
            ref={nameRef}
            type="text"
            value={data.name}
            onChange={update("name")}
            placeholder={t.contact.formNamePlaceholder}
            className="form-input"
            autoComplete="name"
            aria-required="true"
            aria-describedby="contact-form-status"
            aria-invalid={status === "error" && errorKey === "formError" && !data.name.trim()}
            disabled={isPending}
          />
        </Field>
        <Field label={t.contact.formEmail} required invalid={status === "error" && errorKey === "formError" && !isValidEmail(data.email)}>
          <input
            ref={emailRef}
            type="email"
            value={data.email}
            onChange={update("email")}
            placeholder={t.contact.formEmailPlaceholder}
            className="form-input"
            autoComplete="email"
            aria-required="true"
            aria-describedby="contact-form-status"
            aria-invalid={status === "error" && errorKey === "formError" && !isValidEmail(data.email)}
            disabled={isPending}
          />
        </Field>
      </div>

      <Field label={t.contact.formSubject}>
        <input
          type="text"
          value={data.subject}
          onChange={update("subject")}
          placeholder={t.contact.formSubjectPlaceholder}
          className="form-input"
          disabled={isPending}
        />
      </Field>

      <Field label={t.contact.formMessage} required invalid={status === "error" && errorKey === "formError" && !data.message.trim()}>
        <textarea
          ref={messageRef}
          value={data.message}
          onChange={update("message")}
          placeholder={t.contact.formMessagePlaceholder}
          rows={7}
          aria-required="true"
          aria-describedby="contact-form-status"
          aria-invalid={status === "error" && errorKey === "formError" && !data.message.trim()}
          className="form-input resize-y min-h-[150px]"
          disabled={isPending}
        />
      </Field>

      <div className={styles.footer}>
        <div id="contact-form-status" className={styles.status} aria-live="polite">
          {statusLine ? (
            <span
              role={statusLine.tone === "warn" ? "alert" : "status"}
              className={`${styles.statusMessage} ${styles[statusLine.tone]}`}
            >
              <ViceIcon name={statusLine.tone === "ok" ? "check" : statusLine.tone === "warn" ? "warning" : "spark"} size={21} />
              {statusLine.text}
            </span>
          ) : (
            <span className="text-ink-mute opacity-0">·</span>
          )}
          {errorDetail && status === "error" && (
            <span className={styles.detail}>{errorDetail}</span>
          )}
        </div>

        <div className={styles.actions}>
          <ActionButton
            type="button"
            variant="secondary"
            onClick={handleCopy}
            disabled={isPending}
            trailing={<ViceIcon name="copy" size={18} />}
          >
            {copied ? t.contact.formCopied : t.contact.formCopy}
          </ActionButton>
          <ActionButton
            type="submit"
            variant="primary"
            loading={isPending}
          >
            {isPending ? t.contact.formSubmitSending : t.contact.formSubmit}
          </ActionButton>
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  required,
  invalid,
  children,
}: {
  label: string;
  required?: boolean;
  invalid?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={styles.field} data-invalid={invalid || undefined}>
      <span className={styles.fieldLabel}>
        {label}
        {required && <span aria-hidden="true">*</span>}
      </span>
      {children}
    </label>
  );
}
