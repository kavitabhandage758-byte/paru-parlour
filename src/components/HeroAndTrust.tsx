import { ArrowRight, Instagram, Star } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/salonData.ts';
import { AnimatedCounter } from './AnimatedCounter.tsx';
import { ResilientImage } from './ResilientImage.tsx';

export function HeroAndTrust() {
  return (
    <>
      {/* SECTION 1: PREMIUM HERO SECTION */}
      <section
        id="top"
        className="relative overflow-hidden border-b border-[#B69156]/20 bg-[#FAF7F2]"
      >
        <div className="mx-auto grid max-w-[1200px] items-stretch gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#93703B]">
              BEAUTY • STYLE • CONFIDENCE
            </p>

            <h1 className="font-serif-display mt-4 max-w-xl text-[clamp(2.65rem,4.5vw,4.15rem)] leading-[1.06] font-medium tracking-tight text-[#2C1E1A] [text-wrap:balance]">
              Your Beauty, Our Passion.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#66524A] sm:text-lg">
              Discover a beauty experience where every detail is designed to make you feel special.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#appointment"
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#2C1E1A] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors duration-150 hover:bg-[#432E28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156]"
              >
                <span>Book Your Appointment</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#services"
                className="inline-flex min-h-[46px] shrink-0 items-center whitespace-nowrap rounded-lg border border-[#B69156]/45 bg-transparent px-6 py-3 text-sm font-medium text-[#2C1E1A] transition-colors duration-150 hover:bg-[#F2EBE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156]"
              >
                Explore Our Services
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#66524A]">
              <span>{BUSINESS_INFO.shortLocation}</span>
              <span aria-hidden="true">·</span>
              <span>Open until 8:30 PM</span>
              <span aria-hidden="true">·</span>
              <span>Bridal, Hair &amp; Skin Care</span>
            </div>
          </div>

          {/* Right Overlapping Luxury Photography Composition */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            <div className="relative w-full max-w-[500px] pb-8 pl-4 sm:pl-8">
              {/* Primary Portrait */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#B69156]/25 bg-[#EFE7DC]">
                <ResilientImage
                  src={IMAGES.heroBridal}
                  alt="Luxury Indian bridal portrait with jasmine gajra and soft luminous makeup"
                  loading="eager"
                  fetchPriority="high"
                  fallbackLabel="Paru Parlour Bridal"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Overlapping Secondary Inset */}
              <div className="absolute -bottom-2 left-0 hidden w-44 overflow-hidden rounded-xl border-4 border-[#FAF7F2] bg-[#F2EBE1] shadow-sm sm:block md:w-48">
                <div className="aspect-[4/3] w-full">
                  <ResilientImage
                    src={IMAGES.bridalGlam}
                    alt="Bridal makeup finishing touch with soft golden brush"
                    loading="eager"
                    fallbackLabel="Bridal Craft"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Floating Editorial Card 1: Google Rating */}
              <div className="absolute top-6 right-4 rounded-xl border border-[#B69156]/30 bg-[#FAF7F2]/95 px-4 py-3 shadow-sm backdrop-blur-sm sm:-right-4">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-[#B69156] text-[#B69156]" />
                  <span className="tabular-nums text-sm font-semibold text-[#2C1E1A]">
                    4.9 ★ Google Rating
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#66524A] tabular-nums">
                  Based on 260 Google Reviews
                </p>
              </div>

              {/* Floating Editorial Card 2: Instagram Community */}
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-4 bottom-3 rounded-xl border border-[#B69156]/30 bg-[#2C1E1A]/95 px-4 py-3 text-[#FAF7F2] shadow-sm backdrop-blur-sm transition-transform duration-150 hover:-translate-y-0.5 sm:-right-4"
              >
                <div className="flex items-center gap-2">
                  <Instagram className="h-4 w-4 text-[#DFC08D]" />
                  <span className="text-xs font-semibold tracking-wide text-[#FAF7F2]">
                    59K+ Instagram Community
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#E6D7C3]">
                  {BUSINESS_INFO.instagramHandle}
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST AND SOCIAL PROOF */}
      <section
        aria-label="Paru Parlour Key Highlights"
        className="border-b border-[#B69156]/20 bg-[#F2EBE1]/65"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-y divide-[#B69156]/20 px-4 py-8 sm:px-6 md:grid-cols-4 md:divide-x md:divide-y-0 lg:px-8">
          <div className="flex flex-col items-start justify-center px-3 py-4 md:px-6 md:py-2">
            <p className="font-serif-display text-3xl font-semibold text-[#2C1E1A] sm:text-4xl">
              <AnimatedCounter target={4.9} decimals={1} suffix="/5" />
            </p>
            <p className="mt-1 text-xs font-medium tracking-wide text-[#66524A]">
              Google Rating
            </p>
          </div>

          <div className="flex flex-col items-start justify-center px-3 py-4 md:px-6 md:py-2">
            <p className="font-serif-display text-3xl font-semibold text-[#2C1E1A] sm:text-4xl">
              <AnimatedCounter target={260} />
            </p>
            <p className="mt-1 text-xs font-medium tracking-wide text-[#66524A]">
              Google Reviews
            </p>
          </div>

          <div className="flex flex-col items-start justify-center px-3 py-4 md:px-6 md:py-2">
            <p className="font-serif-display text-3xl font-semibold text-[#2C1E1A] sm:text-4xl">
              <AnimatedCounter target={59.3} decimals={1} suffix="K+" />
            </p>
            <p className="mt-1 text-xs font-medium tracking-wide text-[#66524A]">
              Instagram Followers
            </p>
          </div>

          <div className="flex flex-col items-start justify-center px-3 py-4 md:px-6 md:py-2">
            <p className="font-serif-display text-2xl font-semibold text-[#2C1E1A] sm:text-3xl">
              Bridal · Hair · Skin
            </p>
            <p className="mt-1 text-xs font-medium tracking-wide text-[#66524A]">
              Beauty and Styling Services
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
