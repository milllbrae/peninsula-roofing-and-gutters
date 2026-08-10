import { siteConfig } from "@/lib/siteConfig";

export function Hours() {
  return (
    <section
      id="hours"
      aria-labelledby="hours-heading"
      className="border-y border-ink-line bg-paper-warm py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2
          id="hours-heading"
          className="font-display text-3xl font-bold uppercase tracking-tight text-navy sm:text-4xl"
        >
          Hours
        </h2>
        <p className="mt-6 font-display text-3xl font-bold uppercase tracking-tight text-navy sm:text-4xl">
          {siteConfig.hours.weekdays}
        </p>
        <p className="mt-3 text-lg text-ink-muted sm:text-xl">
          {siteConfig.hours.sunday}
        </p>
      </div>
    </section>
  );
}
