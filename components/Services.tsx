import { services } from "@/lib/siteConfig";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="services-heading"
          className="font-display text-3xl font-bold uppercase tracking-tight text-navy sm:text-4xl"
        >
          What we do
        </h2>

        <ul className="mt-10 divide-y divide-ink-line border-y border-ink-line">
          {services.map((service) => (
            <li
              key={service.name}
              className="grid gap-2 py-5 transition-colors sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] sm:gap-8 sm:py-6"
            >
              <h3 className="font-display text-xl font-bold uppercase tracking-tight text-navy sm:text-2xl">
                {service.name}
              </h3>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
