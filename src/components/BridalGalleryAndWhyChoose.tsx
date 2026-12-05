import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  WHY_CHOOSE_FEATURES,
  type GalleryItem,
} from '../data/salonData.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface BridalGalleryAndWhyChooseProps {
  onBookLook: (serviceName: string) => void;
}

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Bridal Makeup',
  'Hairstyling',
  'Party Looks',
  'Beauty Care',
];

export function BridalGalleryAndWhyChoose({
  onBookLook,
}: BridalGalleryAndWhyChooseProps) {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const mapCategoryToService = (category: GalleryItem['category']): string => {
    if (category === 'Hairstyling') return 'Hair Styling & Haircuts';
    if (category === 'Party Looks') return 'Party Makeup';
    if (category === 'Beauty Care') return 'Skin Care';
    return 'Bridal Makeup';
  };

  return (
    <>
      {/* SECTION 5: BRIDAL BEAUTY GALLERY */}
      <section
        id="gallery"
        className="border-b border-[#B69156]/20 bg-[#FAF7F2] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#93703B]">
                BRIDAL &amp; BEAUTY GALLERY
              </p>
              <h2 className="font-serif-display mt-2 max-w-xl text-3xl font-medium text-[#2C1E1A] sm:text-4xl [text-wrap:balance]">
                Every Bride Deserves Her Special Moment.
              </h2>
              <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#66524A]">
                Replaceable demo editorial photography shown for preview. Actual Paru Parlour
                bridal transformations and client looks will be added upon owner approval.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter gallery looks"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#B69156]/25 bg-[#F2EBE1]/70 p-1.5"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={filter === category}
                  onClick={() => {
                    setFilter(category);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    filter === category
                      ? 'bg-[#2C1E1A] text-[#FAF7F2]'
                      : 'text-[#66524A] hover:text-[#2C1E1A]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Asymmetric Editorial Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden rounded-2xl border border-[#B69156]/25 bg-[#EFE7DC] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156] ${
                  item.tall && filter === 'All' ? 'sm:row-span-2' : ''
                }`}
              >
                <div
                  className={`w-full overflow-hidden ${
                    item.tall && filter === 'All'
                      ? 'aspect-[3/4] sm:h-full sm:min-h-[440px]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    fallbackLabel={item.title}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Measured Contrast Scrim */}
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#1F1411]/85 via-[#1F1411]/20 to-transparent p-5 opacity-95 transition-opacity">
                  <div className="flex justify-end">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#2C1E1A] opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium tracking-wider text-[#E6D7C3]">
                      {item.category}
                    </p>
                    <h3 className="font-serif-display mt-1 text-xl font-medium text-[#FAF7F2]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-[#E6D7C3]/90">{item.caption}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110E]/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#B69156]/30 bg-[#FAF7F2] md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex-1 bg-[#2C1E1A]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                loading="eager"
                className="max-h-[60vh] w-full object-contain md:max-h-[85vh]"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous gallery photograph"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#2C1E1A] hover:bg-[#FAF7F2]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next gallery photograph"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#2C1E1A] hover:bg-[#FAF7F2]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex w-full flex-col justify-between p-6 md:w-80">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-medium text-[#93703B]">
                    {activeItem.category}
                  </span>
                  <button
                    type="button"
                    aria-label="Close lightbox"
                    onClick={() => setLightboxIndex(null)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#B69156]/30 text-[#2C1E1A] hover:bg-[#F2EBE1]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="font-serif-display mt-3 text-2xl font-medium text-[#2C1E1A]">
                  {activeItem.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#66524A]">
                  {activeItem.caption}
                </p>
              </div>

              <div className="mt-6 border-t border-[#B69156]/20 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const service = mapCategoryToService(activeItem.category);
                    setLightboxIndex(null);
                    onBookLook(service);
                    document
                      .getElementById('appointment')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full min-h-[44px] rounded-lg bg-[#2C1E1A] px-4 py-2.5 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#432E28]"
                >
                  Enquire About This Look
                </button>
                <p className="mt-2 text-center text-[11px] text-[#66524A] tabular-nums">
                  Look {lightboxIndex + 1} of {filteredItems.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 6: WHY CHOOSE PARU PARLOUR? */}
      <section
        id="why-choose"
        className="border-b border-[#B69156]/20 bg-[#F2EBE1]/55 py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#93703B]">
              WHY CHOOSE PARU PARLOUR
            </p>
            <h2 className="font-serif-display mt-2 text-3xl font-medium text-[#2C1E1A] sm:text-4xl [text-wrap:balance]">
              Thoughtful Care, Every Single Visit
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_FEATURES.map((feature) => (
              <div
                key={feature.index}
                className="rounded-2xl border border-[#B69156]/25 bg-[#FAF7F2] p-7 transition-colors duration-150 hover:border-[#B69156]/55"
              >
                <span className="tabular-nums text-xs font-semibold tracking-widest text-[#93703B]">
                  {feature.index}
                </span>
                <h3 className="font-serif-display mt-3 text-2xl font-medium text-[#2C1E1A]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#66524A]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
