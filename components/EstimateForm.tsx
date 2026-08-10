"use client";

import { useState, type FormEvent } from "react";
import { primaryPhone, serviceOptions, siteConfig } from "@/lib/siteConfig";

type Status = "idle" | "loading" | "success" | "error";

const fieldClasses =
  "w-full border border-ink-line bg-white px-3.5 py-3 text-base text-ink " +
  "placeholder:text-ink-soft transition-colors hover:border-ink-muted " +
  "focus:border-signal focus:outline-none";

const labelClasses = "mb-1.5 block text-sm font-semibold text-ink";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EstimateForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function validate(form: HTMLFormElement) {
    const data = new FormData(form);
    const errors: Record<string, string> = {};

    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();
    const serviceNeeded = String(data.get("serviceNeeded") ?? "").trim();
    const description = String(data.get("description") ?? "").trim();

    if (!name) errors.name = "Name is required.";
    if (!phone) errors.phone = "Phone is required.";
    if (!email) {
      errors.email = "Email is required.";
    } else if (!emailPattern.test(email)) {
      errors.email = "Enter a valid email address.";
    }
    if (!city) errors.city = "City is required.";
    if (!serviceNeeded) errors.serviceNeeded = "Select what you need.";

    return {
      errors,
      payload: { name, phone, email, city, serviceNeeded, description },
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const { errors, payload } = validate(form);

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        `Something went wrong. Call ${primaryPhone.label} or email ${siteConfig.email}.`
      );
    }
  }

  return (
    <section
      id="estimate"
      aria-labelledby="estimate-heading"
      className="border-b border-ink-line bg-paper-warm py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:items-start">
          <div>
            <h2
              id="estimate-heading"
              className="font-display text-3xl font-bold uppercase tracking-tight text-navy sm:text-4xl"
            >
              Get a written estimate before any work starts
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
              Tell us what you need and where you are. You&apos;ll get pricing in
              writing before work begins.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-ink-muted">
              Prefer to talk now?{" "}
              <a
                href={siteConfig.phones[0].href}
                className="font-semibold text-signal hover:text-signal-deep"
              >
                {siteConfig.phones[0].label}
              </a>{" "}
              or{" "}
              <a
                href={siteConfig.phones[1].href}
                className="font-semibold text-signal hover:text-signal-deep"
              >
                {siteConfig.phones[1].label}
              </a>
              <br />
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-signal hover:text-signal-deep"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>

          <div className="border border-ink-line bg-paper p-5 sm:p-7">
            {status === "success" ? (
              <div role="status" aria-live="polite">
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-navy">
                  Request received
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  Thanks. We&apos;ll follow up with written pricing. If you need
                  someone sooner, call {primaryPhone.label}.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 inline-flex bg-navy px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-soft"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
                aria-label="Request a written estimate"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClasses}>
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? "name-error" : undefined
                      }
                      className={fieldClasses}
                    />
                    {fieldErrors.name ? (
                      <p
                        id="name-error"
                        className="mt-1 text-sm text-signal"
                        role="alert"
                      >
                        {fieldErrors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="phone" className={labelClasses}>
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      required
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={
                        fieldErrors.phone ? "phone-error" : undefined
                      }
                      className={fieldClasses}
                    />
                    {fieldErrors.phone ? (
                      <p
                        id="phone-error"
                        className="mt-1 text-sm text-signal"
                        role="alert"
                      >
                        {fieldErrors.phone}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className={labelClasses}>
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "email-error" : undefined
                      }
                      className={fieldClasses}
                    />
                    {fieldErrors.email ? (
                      <p
                        id="email-error"
                        className="mt-1 text-sm text-signal"
                        role="alert"
                      >
                        {fieldErrors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="city" className={labelClasses}>
                      City
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      required
                      aria-invalid={Boolean(fieldErrors.city)}
                      aria-describedby={
                        fieldErrors.city ? "city-error" : undefined
                      }
                      className={fieldClasses}
                    />
                    {fieldErrors.city ? (
                      <p
                        id="city-error"
                        className="mt-1 text-sm text-signal"
                        role="alert"
                      >
                        {fieldErrors.city}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label htmlFor="serviceNeeded" className={labelClasses}>
                    What do you need?
                  </label>
                  <select
                    id="serviceNeeded"
                    name="serviceNeeded"
                    required
                    defaultValue=""
                    aria-invalid={Boolean(fieldErrors.serviceNeeded)}
                    aria-describedby={
                      fieldErrors.serviceNeeded
                        ? "serviceNeeded-error"
                        : undefined
                    }
                    className={fieldClasses}
                  >
                    <option value="" disabled>
                      Select one
                    </option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.serviceNeeded ? (
                    <p
                      id="serviceNeeded-error"
                      className="mt-1 text-sm text-signal"
                      role="alert"
                    >
                      {fieldErrors.serviceNeeded}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="description" className={labelClasses}>
                    Brief description{" "}
                    <span className="font-normal text-ink-soft">(optional)</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    className={`${fieldClasses} resize-y`}
                  />
                </div>

                {status === "error" ? (
                  <p className="text-sm text-signal" role="alert">
                    {errorMessage}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-signal px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-signal-deep disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "loading" ? "Sending…" : "Send my request"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
