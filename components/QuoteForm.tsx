"use client";

import { useState } from "react";
import { site, services } from "@/lib/site";

type Errors = { name?: boolean; email?: boolean; details?: boolean };

export default function QuoteForm() {
  const hasEndpoint = site.quoteFormEndpoint.trim().length > 0;
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [successNote, setSuccessNote] = useState("");

  function validate(form: HTMLFormElement): boolean {
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const details = (form.elements.namedItem("details") as HTMLTextAreaElement).value.trim();
    const next: Errors = {
      name: !name,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      details: !details,
    };
    setErrors(next);
    return !next.name && !next.email && !next.details;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("idle");
    if (!validate(form)) {
      (form.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus();
      return;
    }
    if (!hasEndpoint) {
      setSuccessNote(
        "This is a demo confirmation — no form endpoint is configured yet, so nothing was sent. Add one in lib/site.ts (quoteFormEndpoint) to receive real submissions."
      );
      setStatus("success");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch(site.quoteFormEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("bad status");
      setSuccessNote("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="success-panel">
        <div className="success-icon">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2>Request received.</h2>
        <p>
          {successNote || (
            <>
              Thanks — we&apos;ll get back to you with next steps. In the meantime, feel free to send photos to{" "}
              <a className="link-underline" style={{ color: "var(--ink)" }} href={`mailto:${site.email}`}>{site.email}</a>.
            </>
          )}
        </p>
      </div>
    );
  }

  return (
    <div>
      {!hasEndpoint && (
        <div className="notice" style={{ marginBottom: "2rem" }}>
          <strong style={{ fontWeight: 600 }}>Setup note (remove before launch):</strong> no form
          endpoint set yet. Add one in <code>lib/site.ts</code> from Formspree or Netlify. Until
          then, submitting shows a demo confirmation without sending.
        </div>
      )}

      <form className="form-space" method="POST" noValidate onSubmit={onSubmit}>
        <div className="field-row">
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" required autoComplete="name" aria-invalid={errors.name || undefined}
              onInput={() => setErrors((e) => ({ ...e, name: false }))} />
            {errors.name && <p className="err dim" style={{ color: "var(--brick-ink)" }}>Please add your name.</p>}
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" aria-invalid={errors.email || undefined}
              onInput={() => setErrors((e) => ({ ...e, email: false }))} />
            {errors.email && <p className="err dim" style={{ color: "var(--brick-ink)" }}>Enter a valid email.</p>}
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="phone">Phone <span className="optional">(optional)</span></label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" />
          </div>
          <div className="field">
            <label htmlFor="location">Project location</label>
            <input id="location" name="location" type="text" placeholder="City / neighbourhood" />
          </div>
        </div>

        <fieldset>
          <legend>What do you need? <span className="optional">(pick any)</span></legend>
          <div className="chip-row">
            {services.map((s) => (
              <label key={s.slug} className="chip">
                <input type="checkbox" name="services" value={s.title} className="sr-only" /> {s.title}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field">
          <label htmlFor="details">Project details</label>
          <textarea id="details" name="details" rows={5} required
            placeholder="Room, rough dimensions, the look you're after, timeline…"
            aria-invalid={errors.details || undefined}
            onInput={() => setErrors((e) => ({ ...e, details: false }))} />
          {errors.details && <p className="err dim" style={{ color: "var(--brick-ink)" }}>Tell us a little about the project.</p>}
        </div>

        {/* honeypot */}
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />

        <button type="submit" className="btn btn-primary btn-lg" disabled={status === "loading"}>
          <span className="btn-label">{status === "loading" ? "Sending…" : "Send request"}</span>
          {status === "loading" && (
            <svg className="spinner" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ width: "1rem", height: "1rem" }}>
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.3" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </form>

      {status === "error" && (
        <div className="notice" style={{ marginTop: "1.5rem" }}>
          Something went wrong sending the form. Please email us at{" "}
          <a className="link-underline" style={{ fontWeight: 600 }} href={`mailto:${site.email}`}>{site.email}</a>.
        </div>
      )}
    </div>
  );
}
