import { useEffect, useState } from 'react';
import { AboutAndServices } from './components/AboutAndServices.tsx';
import { AppointmentAndLocation } from './components/AppointmentAndLocation.tsx';
import { BridalGalleryAndWhyChoose } from './components/BridalGalleryAndWhyChoose.tsx';
import { FloatingActions } from './components/FloatingActions.tsx';
import { HeroAndTrust } from './components/HeroAndTrust.tsx';
import { InstagramAndExperience } from './components/InstagramAndExperience.tsx';
import { Navbar } from './components/Navbar.tsx';
import { ReviewsAndFooter } from './components/ReviewsAndFooter.tsx';

export default function App() {
  const [selectedService, setSelectedService] = useState('Bridal Makeup');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C1E1A]">
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar />

      <main>
        <HeroAndTrust />
        <AboutAndServices onSelectServiceForBooking={setSelectedService} />
        <BridalGalleryAndWhyChoose onBookLook={setSelectedService} />
        <InstagramAndExperience />
        <AppointmentAndLocation
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          mapsQuotaExceeded={mapsQuotaExceeded}
        />
        <ReviewsAndFooter />
      </main>

      <FloatingActions />
    </div>
  );
}
