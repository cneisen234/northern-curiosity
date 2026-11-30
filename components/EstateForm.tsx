"use client";

// "Tell us about the estate": a short form for people who want an estate sale.
// DEMO: the site has no email service yet, so nothing is sent anywhere. On
// submit it checks the fields and shows the thank-you, the way the live form
// will. No demo wording shows on the page (Chris's rule); it's flagged here.

import { useState, type FormEvent } from "react";
import Glass from "@/components/Glass";

type Errors = Partial<Record<"name" | "contact", string>>;

export default function EstateForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sentTo, setSentTo] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const next: Errors = {};
    if (!name) next.name = "Please add your name.";
    if (!phone && !email) next.contact = "Please add a phone number or an email so we can reach you.";
    setErrors(next);
    if (Object.keys(next).length) return;
    // DEMO: nothing is sent. The live form will email the shop here.
    setSentTo(name.split(" ")[0]);
  }

  if (sentTo) {
    return (
      <div className="form-card text-center" role="status">
        <Glass className="mx-auto h-14 w-14 text-ember-ink" />
        <h3 className="heading mt-4 text-[2rem]">Thanks, {sentTo}!</h3>
        <p className="mt-2 text-muted">We got your note about the estate. We&apos;ll be in touch.</p>
        <button type="button" onClick={() => setSentTo(null)} className="btn btn-line label mt-6">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <h2 className="heading text-[clamp(1.9rem,3.6vw,2.4rem)]">Tell us about the estate</h2>

      <div className="mt-6 grid gap-5">
        <label className="field">
          <span>Your name</span>
          <input name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
          {errors.name ? (
            <em id="err-name" className="field-error">
              {errors.name}
            </em>
          ) : null}
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="field">
            <span>Phone</span>
            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!errors.contact} aria-describedby={errors.contact ? "err-contact" : undefined} />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" aria-invalid={!!errors.contact} aria-describedby={errors.contact ? "err-contact" : undefined} />
          </label>
        </div>
        {errors.contact ? (
          <em id="err-contact" className="field-error -mt-2">
            {errors.contact}
          </em>
        ) : null}

        <label className="field">
          <span>Where is the estate?</span>
          <input name="where" placeholder="Town" autoComplete="address-level2" />
        </label>

        <label className="field">
          <span>Tell us about it</span>
          <textarea name="message" rows={5} />
        </label>
      </div>

      <button type="submit" className="btn label mt-7 w-full sm:w-auto">
        Send
      </button>
    </form>
  );
}
