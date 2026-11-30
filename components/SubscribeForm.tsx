"use client";

import { useId, useState } from "react";

const CONSENT_TEXT =
  "Abdullah Nurata makaleleri yayınlandıkça tarafıma bilgilendirme amaçlı e-posta gönderilmesini onaylıyorum.";
const EMAIL_ERROR = "ornek@sitem.com gibi bir e-posta adresi girin.";
const CONSENT_ERROR = "Devam etmek için kutuyu işaretleyin.";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Wix Forms newsletter block ("E-posta listesine abone olun").
 * Used on İletişim and at the top of the blog feed.
 */
export default function SubscribeForm({ variant }: { variant: "contact" | "blog" }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; consent?: string; form?: string }>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!EMAIL_RE.test(email.trim())) errs.email = EMAIL_ERROR;
    if (!consent) errs.consent = CONSENT_ERROR;
    setErrors(errs);
    if (errs.email || errs.consent) return;
    setState("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), consent, source: variant }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
    } catch {
      setState("idle");
      setErrors({ form: "Bir hata oluştu. Lütfen daha sonra tekrar deneyin." });
    }
  };

  return (
    <div className={`subscribe subscribe--${variant}`}>
      {state === "done" ? (
        <p className="sub-done" role="status">
          Teşekkürler!
        </p>
      ) : (
        <form noValidate onSubmit={submit} aria-label="E-posta listesine abone olun">
          <p className="sub-title">E-posta listesine abone olun</p>
          <div className="sub-row">
            <div className="sub-field">
              <label htmlFor={`${id}-email`} className="sr-only">
                E-posta
              </label>
              <input
                id={`${id}-email`}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="e-posta adresinizi girin"
                value={email}
                aria-invalid={!!errors.email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <span className="sub-error">{errors.email}</span>}
            </div>
            <button type="submit" className="sub-btn btn btn--dark" disabled={state === "sending"}>
              Abone Ol
            </button>
          </div>
          <label className="sub-check">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span className="sub-box" aria-hidden>
              <svg viewBox="0 0 12 12" width="10" height="10">
                <path d="M1.5 6.2 4.6 9 10.5 2.8" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
            <span className="sub-label">{CONSENT_TEXT}</span>
          </label>
          {errors.consent && <span className="sub-error sub-error--consent">{errors.consent}</span>}
          {errors.form && (
            <span className="sub-error sub-error--consent" role="alert">
              {errors.form}
            </span>
          )}
        </form>
      )}
    </div>
  );
}
