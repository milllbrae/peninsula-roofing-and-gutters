import { mapEmbedUrl, siteConfig } from "@/lib/siteConfig";

export function ServiceArea() {
  const cities = siteConfig.serviceAreaKnown.join(", ");

  return (
    <section
      id="service-area"
      aria-labelledby="service-area-heading"
      className="bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <div>
            <h2
              id="service-area-heading"
              className="font-display text-3xl font-bold uppercase tracking-tight text-navy sm:text-4xl"
            >
              SF Peninsula
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-ink-muted sm:text-xl">
              {cities}, and surrounding cities.
            </p>

            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              If you&apos;re not sure we&apos;re in your city, call and ask:{" "}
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
              .
            </p>
          </div>

          <div className="overflow-hidden border border-ink-line bg-paper-warm">
            <iframe
              title="Map of Peninsula Roofing and Gutters Systems service area on the SF Peninsula"
              src={mapEmbedUrl}
              className="h-72 w-full sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
