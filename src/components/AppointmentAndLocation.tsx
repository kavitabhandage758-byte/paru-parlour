import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICE_CATEGORIES } from '../data/salonData.ts';

interface AppointmentAndLocationProps {
  selectedService: string;
  onServiceChange: (serviceName: string) => void;
  mapsQuotaExceeded: boolean;
}

const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '1:00 PM',
  '3:00 PM',
  '4:30 PM',
  '6:00 PM',
  '7:30 PM',
];

export function AppointmentAndLocation({
  selectedService,
  onServiceChange,
  mapsQuotaExceeded,
}: AppointmentAndLocationProps) {
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [service, setService] = useState(selectedService || 'Bridal Makeup');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('11:30 AM');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = customerName.trim();
    const digitsOnly = mobileNumber.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!preferredDate) {
      setFormError('Please choose a preferred appointment date.');
      return;
    }

    const whatsappText = [
      'Hello Paru Parlour,',
      'I would like to request an appointment enquiry:',
      `Name: ${trimmedName}`,
      `Mobile: ${mobileNumber.trim()}`,
      `Service: ${service}`,
      `Preferred Date: ${preferredDate}`,
      `Preferred Time: ${preferredTime}`,
      message.trim() ? `Notes: ${message.trim()}` : null,
      '',
      'Please let me know if this slot is available.',
    ]
      .filter(Boolean)
      .join('\n');

    const url = `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
      whatsappText
    )}`;
    setSubmittedWhatsAppUrl(url);

    // Trigger anchor navigation cleanly without window.open popup blocking
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim() || '';
  const mapQuery = encodeURIComponent(
    `Paru Parlour, ${BUSINESS_INFO.address}`
  );
  const embedSrc = mapsApiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        mapsApiKey
      )}&q=${mapQuery}&zoom=16&language=en&region=IN&solution_id=gmp_mcp_codeassist_v1_aistudio`
    : '';

  return (
    <>
      {/* SECTION 9: APPOINTMENT BOOKING SYSTEM */}
      <section
        id="appointment"
        className="border-b border-[#B69156]/20 bg-[#F6EAE6]/55 py-16 md:py-24"
      >
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#93703B]">
              APPOINTMENT ENQUIRY
            </p>
            <h2 className="font-serif-display mt-3 text-3xl font-medium text-[#2C1E1A] sm:text-4xl [text-wrap:balance]">
              Reserve Your Visit at Paru Parlour
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#66524A]">
              Share your preferred service, date, and time below. Submitting opens WhatsApp with
              your pre-filled details ready so you only need to press Send.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#B69156]/25 bg-[#FAF7F2] p-6">
              <h3 className="font-serif-display text-xl font-medium text-[#2C1E1A]">
                How Appointment Requests Work
              </h3>
              <ul className="space-y-2.5 text-sm text-[#66524A]">
                <li>1. Fill in your preferred service and date.</li>
                <li>2. Tap Request My Appointment to launch WhatsApp.</li>
                <li>
                  3. Press Send in WhatsApp — Paru Parlour will confirm your exact slot
                  availability directly.
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#B69156]/25 bg-[#FAF7F2] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold tracking-wide text-[#2C1E1A]"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#B69156]/35 bg-white px-3.5 py-2 text-sm text-[#2C1E1A] placeholder:text-[#66524A]/60 focus:border-[#93703B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-mobile"
                    className="block text-xs font-semibold tracking-wide text-[#2C1E1A]"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="booking-mobile"
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#B69156]/35 bg-white px-3.5 py-2 text-sm text-[#2C1E1A] placeholder:text-[#66524A]/60 focus:border-[#93703B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-semibold tracking-wide text-[#2C1E1A]"
                  >
                    Select Service *
                  </label>
                  <select
                    id="booking-service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      onServiceChange(e.target.value);
                    }}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#B69156]/35 bg-white px-3.5 py-2 text-sm text-[#2C1E1A] focus:border-[#93703B] focus:outline-none"
                  >
                    {SERVICE_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                    <option value="General Beauty Consultation">
                      General Beauty Consultation
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-semibold tracking-wide text-[#2C1E1A]"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    min={todayStr}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#B69156]/35 bg-white px-3.5 py-2 text-sm text-[#2C1E1A] focus:border-[#93703B] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-time"
                    className="block text-xs font-semibold tracking-wide text-[#2C1E1A]"
                  >
                    Preferred Time *
                  </label>
                  <select
                    id="booking-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#B69156]/35 bg-white px-3.5 py-2 text-sm text-[#2C1E1A] focus:border-[#93703B] focus:outline-none"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-message"
                    className="block text-xs font-semibold tracking-wide text-[#2C1E1A]"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share event timing, bridal look preferences, or questions..."
                    className="mt-1.5 w-full rounded-lg border border-[#B69156]/35 bg-white px-3.5 py-2.5 text-sm text-[#2C1E1A] placeholder:text-[#66524A]/60 focus:border-[#93703B] focus:outline-none"
                  />
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg border border-[#9E3B33]/30 bg-[#FDF2F2] px-4 py-2.5 text-xs font-medium text-[#8C2D25]"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#2C1E1A] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#432E28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69156]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Request My Appointment</span>
              </button>

              {submittedWhatsAppUrl && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#B69156]/40 bg-[#F2EBE1] p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5C7A4B]" />
                    <div>
                      <p className="text-sm font-semibold text-[#2C1E1A]">
                        Enquiry Ready — Please Press Send in WhatsApp
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#66524A]">
                        Your appointment enquiry has been prepared for Paru Parlour. Please note
                        that appointments are not final until the parlour confirms slot
                        availability directly on WhatsApp.
                      </p>
                      <a
                        href={submittedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2C1E1A] px-4 py-2 text-xs font-medium text-[#FAF7F2] hover:bg-[#432E28]"
                      >
                        <span>Open WhatsApp Enquiry</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* SECTION 10: LOCATION AND CONTACT */}
      <section
        id="location"
        className="border-b border-[#B69156]/20 bg-[#FAF7F2] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#93703B]">
              LOCATION &amp; CONTACT
            </p>
            <h2 className="font-serif-display mt-2 text-3xl font-medium text-[#2C1E1A] sm:text-4xl [text-wrap:balance]">
              Visit Paru Parlour in Gadag-Betageri
            </h2>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-2xl border border-[#B69156]/25 bg-[#F2EBE1]/55 p-7 lg:col-span-5">
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif-display text-2xl font-medium text-[#2C1E1A]">
                    {BUSINESS_INFO.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#66524A]">{BUSINESS_INFO.category}</p>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#93703B]" />
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[#2C1E1A]">
                      Address (Confirm with Owner)
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#66524A]">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#93703B]" />
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[#2C1E1A]">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1 inline-block text-sm font-medium text-[#2C1E1A] underline-offset-4 hover:underline tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#93703B]" />
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[#2C1E1A]">
                      Business Hours
                    </p>
                    <p className="mt-1 text-sm text-[#66524A]">
                      {BUSINESS_INFO.hoursDisplay}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#B69156]/20 pt-6">
                <a
                  href={`${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
                    'Hello Paru Parlour, I have an enquiry.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2C1E1A] px-4 py-2 text-xs font-medium text-[#FAF7F2] hover:bg-[#432E28]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#B69156]/45 px-4 py-2 text-xs font-medium text-[#2C1E1A] hover:bg-[#FAF7F2]"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#B69156]/45 px-4 py-2 text-xs font-medium text-[#2C1E1A] hover:bg-[#FAF7F2]"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            <div className="min-h-[360px] overflow-hidden rounded-2xl border border-[#B69156]/25 bg-[#EFE7DC] lg:col-span-7">
              {embedSrc && !mapsQuotaExceeded ? (
                <iframe
                  title="Paru Parlour Gadag-Betageri Location Map"
                  src={embedSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '360px' }}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center p-8 text-center">
                  <MapPin className="h-8 w-8 text-[#93703B]" />
                  <h3 className="font-serif-display mt-3 text-2xl font-medium text-[#2C1E1A]">
                    Paru Parlour — Gadag-Betageri
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#66524A]">
                    {BUSINESS_INFO.address}
                  </p>
                  <a
                    href={BUSINESS_INFO.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2C1E1A] px-5 py-2.5 text-xs font-medium text-[#FAF7F2] hover:bg-[#432E28]"
                  >
                    <span>Open Location in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
