import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  IMAGES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from '../data/salonData.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface AboutAndServicesProps {
  onSelectServiceForBooking: (serviceName: string) => void;
}

export function AboutAndServices({ onSelectServiceForBooking }: AboutAndServicesProps) {
  const [activeService, setActiveService] = useState<ServiceCategory | null>(null);

  const handleBookService = (serviceName: string) => {
    setActiveService(null);
    onSelectServiceForBooking(serviceName);
    const el = document.getElementById('appointment');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 3: ABOUT PARU PARLOUR */}
      <section id="about" className="border-b border-[#B69156]/20 bg-[#FAF7F2] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1200px] items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#B69156]/25 bg-[#F2EBE1]">
              <ResilientImage
                src={IMAGES.salonInterior}
                alt="Serene luxury salon interior with warm ivory walls and arched champagne gold mirrors"
                loading="lazy"
                fallbackLabel="Paru Parlour Studio"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#93703B]">
              ABOUT PARU PARLOUR
            </p>
            <h2 className="font-serif-display mt-3 text-3xl font-medium leading-tight text-[#2C1E1A] sm:text-4xl [text-wrap:balance]">
              A Little More About Your Beauty Destination
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#66524A]">
              Located in Betageri, Gadag-Betageri, Paru Parlour is dedicated to calm, attentive
              beauty care across bridal styling, occasion makeup, hair care, and skin grooming.
              Every visit begins with listening closely to what makes you feel comfortable and
              confident.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#66524A]">
              Whether you are preparing for a wedding celebration, a family occasion, or a quiet
              self-care session after work, our team focuses on thoughtful preparation, clean
              tools, and natural-looking elegance tailored to you.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#2C1E1A] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors duration-150 hover:bg-[#432E28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156]"
              >
                <span>Discover More</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <span className="text-xs text-[#66524A]">
                Gadag-Betageri · Demo imagery shown for preview
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR BEAUTY SERVICES */}
      <section id="services" className="border-b border-[#B69156]/20 bg-[#F6EAE6]/45 py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#93703B]">
                OUR BEAUTY SERVICES
              </p>
              <h2 className="font-serif-display mt-2 text-3xl font-medium text-[#2C1E1A] sm:text-4xl [text-wrap:balance]">
                Thoughtful Beauty &amp; Bridal Care
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#66524A]">
              Suggested service categories prepared for owner verification. Exact treatment lists
              and consultation pricing are confirmed directly with Paru Parlour.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {SERVICE_CATEGORIES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#B69156]/25 bg-[#FAF7F2] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE7DC]">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    fallbackLabel={service.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-[#93703B]">
                    <span className="tabular-nums font-semibold">{service.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>Owner verification pending</span>
                  </div>

                  <h3 className="font-serif-display mt-2 text-2xl font-medium text-[#2C1E1A]">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#66524A]">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#B69156]/15 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center whitespace-nowrap rounded-lg border border-[#B69156]/40 px-3 py-2 text-xs font-medium text-[#2C1E1A] transition-colors hover:bg-[#F2EBE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156]"
                    >
                      Explore Service
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBookService(service.name)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center whitespace-nowrap rounded-lg bg-[#2C1E1A] px-3 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#432E28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156]"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C1E1A]/60 p-4 backdrop-blur-xs"
          onClick={() => setActiveService(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#B69156]/30 bg-[#FAF7F2] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#EFE7DC]">
              <ResilientImage
                src={activeService.image}
                alt={activeService.imageAlt}
                loading="eager"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#2C1E1A] transition-colors hover:bg-[#FAF7F2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-xs font-medium text-[#93703B]">{activeService.subtitle}</p>
              <h3
                id="service-modal-title"
                className="font-serif-display mt-1 text-3xl font-medium text-[#2C1E1A]"
              >
                {activeService.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#66524A]">
                {activeService.description}
              </p>

              <div className="mt-5 border-t border-[#B69156]/20 pt-4">
                <p className="text-xs font-semibold tracking-wider text-[#2C1E1A]">
                  Consultation Checklist
                </p>
                <ul className="mt-2.5 space-y-2 text-sm text-[#66524A]">
                  {activeService.consultationNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#B69156]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="min-h-[42px] rounded-lg border border-[#B69156]/35 px-4 py-2 text-xs font-medium text-[#2C1E1A] hover:bg-[#F2EBE1]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleBookService(activeService.name)}
                  className="min-h-[42px] rounded-lg bg-[#2C1E1A] px-5 py-2 text-xs font-medium text-[#FAF7F2] hover:bg-[#432E28]"
                >
                  Enquire for {activeService.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
