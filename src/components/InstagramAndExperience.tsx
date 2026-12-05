import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import {
  BUSINESS_INFO,
  INSTAGRAM_DEMO_POSTS,
  VERIFIED_EXPERIENCE_SLIDES,
} from '../data/salonData.ts';
import { ResilientImage } from './ResilientImage.tsx';

export function InstagramAndExperience() {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = VERIFIED_EXPERIENCE_SLIDES[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) =>
      (prev - 1 + VERIFIED_EXPERIENCE_SLIDES.length) %
      VERIFIED_EXPERIENCE_SLIDES.length
    );
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % VERIFIED_EXPERIENCE_SLIDES.length);
  };

  return (
    <>
      {/* SECTION 7: INSTAGRAM SHOWCASE */}
      <section
        id="instagram"
        className="border-b border-[#B69156]/20 bg-[#FAF7F2] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#B69156]/25 bg-[#F6EAE6]/55 p-6 sm:p-8 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2C1E1A] text-[#FAF7F2]">
                <Instagram className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#93703B]">
                  INSTAGRAM COMMUNITY
                </p>
                <h2 className="font-serif-display mt-1 text-2xl font-medium text-[#2C1E1A] sm:text-3xl">
                  {BUSINESS_INFO.instagramHandle}
                </h2>
                <p className="mt-1 text-sm text-[#66524A]">
                  <span className="font-semibold text-[#2C1E1A] tabular-nums">
                    {BUSINESS_INFO.instagramFollowersLabel}
                  </span>{' '}
                  Followers · Demo showcase grid below (replace with official salon posts)
                </p>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#2C1E1A] px-5 py-2.5 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#432E28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156]"
            >
              <span>Follow Us on Instagram</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_DEMO_POSTS.map((post) => (
              <a
                key={post.id}
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-xl border border-[#B69156]/25 bg-[#EFE7DC]"
              >
                <ResilientImage
                  src={post.image}
                  alt={post.alt}
                  loading="lazy"
                  fallbackLabel="@paru_parlour_gadag"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#1F1411]/80 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                  <span className="text-[11px] font-medium text-[#FAF7F2]">
                    {post.label}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: CUSTOMER EXPERIENCE */}
      <section
        id="experience"
        className="border-b border-[#B69156]/20 bg-[#2C1E1A] py-16 text-[#FAF7F2] md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#DFC08D]">
                CUSTOMER EXPERIENCE
              </p>
              <h2 className="font-serif-display mt-2 text-3xl font-medium tracking-wide text-[#FAF7F2] sm:text-4xl [text-wrap:balance]">
                Beautiful Experiences, Happy Customers.
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous experience highlight"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DFC08D]/40 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC08D]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="tabular-nums text-xs text-[#E6D7C3]">
                {slideIndex + 1} / {VERIFIED_EXPERIENCE_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next experience highlight"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DFC08D]/40 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC08D]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#DFC08D]/25 bg-[#382722] p-8 sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#DFC08D]">
              <span>{currentSlide.tag}</span>
              <span aria-hidden="true">·</span>
              <span>{currentSlide.verifiedLabel}</span>
            </div>

            <h3 className="font-serif-display mt-4 text-2xl font-medium text-[#FAF7F2] sm:text-3xl">
              {currentSlide.headline}
            </h3>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#EDE3D5]">
              {currentSlide.body}
            </p>

            <p className="mt-6 text-xs tracking-wide text-[#DFC08D]/90">
              {currentSlide.attribution}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
