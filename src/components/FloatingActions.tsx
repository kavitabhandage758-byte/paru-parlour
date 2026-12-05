import { useEffect, useState } from 'react';
import { ArrowUp, Calendar, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData.ts';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      aria-label="Quick Actions"
      className="fixed right-4 bottom-4 z-30 flex items-center gap-2 sm:right-6 sm:bottom-6"
    >
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B69156]/40 bg-[#FAF7F2]/95 text-[#2C1E1A] shadow-md backdrop-blur-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <a
        href="#appointment"
        aria-label="Book Appointment"
        className="inline-flex h-11 items-center gap-2 rounded-full border border-[#B69156]/40 bg-[#2C1E1A] px-4 text-xs font-medium text-[#FAF7F2] shadow-md transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156]"
      >
        <Calendar className="h-4 w-4 text-[#DFC08D]" />
        <span className="hidden sm:inline">Book Appointment</span>
      </a>

      <a
        href={`${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
          'Hello Paru Parlour, I would like to enquire about an appointment.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#256D4F] text-white shadow-md transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156]"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}
