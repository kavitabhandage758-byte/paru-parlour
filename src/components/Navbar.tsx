import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#location' },
  { label: 'Reviews', href: '#reviews' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#B69156]/25 bg-[#FAF7F2]/95 backdrop-blur-md'
          : 'border-b border-[#B69156]/15 bg-[#FAF7F2]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-serif-display shrink-0 whitespace-nowrap text-2xl font-semibold tracking-tight text-[#2C1E1A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69156]"
        >
          Paru Parlour
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#66524A] underline-offset-4 transition-colors duration-150 hover:text-[#2C1E1A] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69156]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#appointment"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#2C1E1A] px-4 py-2 text-xs font-medium tracking-wide text-[#FAF7F2] transition-colors duration-150 hover:bg-[#432E28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156] sm:inline-flex"
          >
            Book Appointment
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#B69156]/30 text-[#2C1E1A] transition-colors hover:bg-[#F2EBE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156] md:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#B69156]/20 bg-[#FAF7F2] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#2C1E1A] transition-colors hover:bg-[#F2EBE1]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#appointment"
              onClick={() => setIsOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#2C1E1A] px-4 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#432E28]"
            >
              Book Appointment
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
