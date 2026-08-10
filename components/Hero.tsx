import Image from "next/image";
import { primaryPhone, siteConfig } from "@/lib/siteConfig";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[min(92vh,820px)] overflow-hidden bg-navy text-white"
    >
      <Image
        src="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=2400&q=70"
        alt="Residential roof with asphalt shingles under open sky"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy/80 to-navy/45"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[min(92vh,820px)] max-w-6xl flex-col justify-end px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28">
        <h1
          id="hero-heading"
          className="animate-fade-up font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight text-balance sm:text-6xl lg:text-7xl"
        >
          {siteConfig.name}
        </h1>

        <p className="animate-fade-up mt-4 font-display text-2xl font-semibold uppercase tracking-[0.12em] text-signal sm:text-3xl [animation-delay:120ms]">
          {siteConfig.tagline}
        </p>

        <p className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg [animation-delay:200ms]">
          Roof replacement, metal roofing, gutters, skylights, and emergency
          repair on the SF Peninsula. Owner-operated.
        </p>

        <div className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center [animation-delay:280ms]">
          <a
            href={primaryPhone.href}
            className="inline-flex items-center justify-center bg-signal px-6 py-3.5 text-center text-base font-bold text-white transition-colors hover:bg-signal-deep"
          >
            Call {primaryPhone.label}
          </a>
          <a
            href="#estimate"
            className="inline-flex items-center justify-center border border-white/35 bg-white/5 px-6 py-3.5 text-center text-base font-bold text-white backdrop-blur-[2px] transition-colors hover:border-white hover:bg-white/10"
          >
            Request a written estimate
          </a>
        </div>

        <p className="animate-fade-up mt-5 text-sm font-semibold text-white/75 [animation-delay:360ms]">
          Open {siteConfig.hours.weekdays}. {siteConfig.hours.sunday}.
        </p>
      </div>
    </section>
  );
}
