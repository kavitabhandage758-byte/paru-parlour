import { useEffect, useState, type FormEvent } from 'react';
import { ExternalLink, Instagram, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData.ts';

interface WebsiteReview {
  id: string;
  customerName: string;
  rating: number;
  feedback: string;
  createdAt: string;
}

interface GoogleReviewItem {
  id: string;
  reviewerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export function ReviewsAndFooter() {
  const [googleConfigured, setGoogleConfigured] = useState(false);
  const [googleReviews, setGoogleReviews] = useState<GoogleReviewItem[]>([]);
  const [googleNote, setGoogleNote] = useState<string>('');

  const [websiteReviews, setWebsiteReviews] = useState<WebsiteReview[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  const [customerName, setCustomerName] = useState('');
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadReviews() {
      try {
        const [siteRes, googleRes] = await Promise.all([
          fetch('/api/reviews'),
          fetch('/api/google-reviews'),
        ]);

        if (
          active &&
          siteRes.ok &&
          siteRes.headers.get('content-type')?.includes('application/json')
        ) {
          const siteData = (await siteRes.json()) as { reviews?: WebsiteReview[] };
          setWebsiteReviews(siteData.reviews || []);
        } else if (active) {
          try {
            const cached = localStorage.getItem('paru_parlour_website_reviews');
            if (cached) {
              const parsed = JSON.parse(cached) as WebsiteReview[];
              if (Array.isArray(parsed)) setWebsiteReviews(parsed);
            }
          } catch {
            // ignore storage errors
          }
        }

        if (
          active &&
          googleRes.ok &&
          googleRes.headers.get('content-type')?.includes('application/json')
        ) {
          const gData = (await googleRes.json()) as {
            configured?: boolean;
            reviews?: GoogleReviewItem[];
            note?: string;
          };
          setGoogleConfigured(Boolean(gData.configured));
          setGoogleReviews(gData.reviews || []);
          setGoogleNote(gData.note || '');
        }
      } catch (err) {
        console.error('Failed to load review sections:', err);
      } finally {
        if (active) setLoadingReviews(false);
      }
    }

    loadReviews();
    return () => {
      active = false;
    };
  }, []);

  const handleFeedbackSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitMessage(null);

    if (customerName.trim().length < 2) {
      setSubmitError('Please enter your name (at least 2 characters).');
      return;
    }
    if (feedback.trim().length < 5) {
      setSubmitError('Please share at least a short sentence of feedback.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          rating,
          feedback: feedback.trim(),
        }),
      });

      const isJson = response.headers
        .get('content-type')
        ?.includes('application/json');

      if (!isJson) {
        // Static deployment fallback (no /api server running)
        const localReview: WebsiteReview = {
          id: `rev_${Date.now()}`,
          customerName: customerName.trim(),
          rating,
          feedback: feedback.trim(),
          createdAt: new Date().toISOString(),
        };
        setWebsiteReviews((prev) => {
          const next = [localReview, ...prev];
          try {
            localStorage.setItem(
              'paru_parlour_website_reviews',
              JSON.stringify(next)
            );
          } catch {
            // ignore storage errors
          }
          return next;
        });
        setCustomerName('');
        setRating(5);
        setFeedback('');
        setSubmitMessage(
          'Thank you for sharing your feedback on our website! Connect a backend database (such as Supabase) in production to share visitor feedback across devices.'
        );
        return;
      }

      const data = (await response.json()) as {
        review?: WebsiteReview;
        error?: string;
      };

      if (!response.ok || !data.review) {
        setSubmitError(data.error || 'Could not submit feedback right now.');
      } else {
        setWebsiteReviews((prev) => [data.review!, ...prev]);
        setCustomerName('');
        setRating(5);
        setFeedback('');
        setSubmitMessage(
          'Thank you for sharing your feedback on our website! This is stored in our website feedback database separately from Google Reviews.'
        );
      }
    } catch {
      setSubmitError('Network error while saving feedback. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* SECTION 11: CUSTOMER REVIEWS – FINAL WEBSITE SECTION */}
      <section
        id="reviews"
        className="border-b border-[#B69156]/20 bg-[#F2EBE1]/65 py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#93703B]">
                CUSTOMER REVIEWS
              </p>
              <h2 className="font-serif-display mt-2 text-3xl font-medium text-[#2C1E1A] sm:text-4xl [text-wrap:balance]">
                Your Experience Matters to Us.
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[#66524A]">
                Have you visited Paru Parlour? Share your experience and help others discover us.
              </p>
            </div>

            {/* Google Summary Card */}
            <div className="flex items-center gap-4 rounded-2xl border border-[#B69156]/30 bg-[#FAF7F2] px-6 py-4">
              <div>
                <p className="font-serif-display text-3xl font-semibold text-[#2C1E1A] tabular-nums">
                  4.9/5
                </p>
                <div className="mt-1 flex items-center gap-0.5" aria-label="4.9 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-3.5 w-3.5 fill-[#B69156] text-[#B69156]"
                    />
                  ))}
                </div>
              </div>
              <div className="border-l border-[#B69156]/20 pl-4">
                <p className="text-sm font-semibold text-[#2C1E1A]">Google Rating</p>
                <p className="text-xs text-[#66524A] tabular-nums">
                  {BUSINESS_INFO.googleReviewCount} Google Reviews
                </p>
              </div>
            </div>
          </div>

          {/* Google Reviews Display Area (Honest API vs Demo Preview) */}
          <div className="mt-10 rounded-2xl border border-[#B69156]/25 bg-[#FAF7F2] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#B69156]/15 pb-4">
              <div>
                <h3 className="font-serif-display text-2xl font-medium text-[#2C1E1A]">
                  Google Reviews Area
                </h3>
                <p className="mt-1 text-xs text-[#66524A]">
                  {googleConfigured
                    ? 'Verified Google Business Profile reviews retrieved via authorised server integration.'
                    : googleNote ||
                      'Demo review integration area — connect authorised Google Business Profile API credentials on the server to display live Google reviews.'}
                </p>
              </div>
              <span className="text-xs font-medium text-[#93703B]">
                {googleConfigured ? 'Connected via Server API' : 'Demo Review Preview'}
              </span>
            </div>

            {googleConfigured && googleReviews.length > 0 ? (
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {googleReviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="rounded-xl border border-[#B69156]/20 bg-[#F2EBE1]/40 p-5"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-[#2C1E1A]">
                        {rev.reviewerName}
                      </p>
                      <span className="text-xs font-medium text-[#93703B] tabular-nums">
                        {rev.rating}/5 ★
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#66524A]">
                      {rev.comment || 'Rated on Google.'}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-dashed border-[#B69156]/40 bg-[#F6EAE6]/40 p-6 text-center">
                <p className="text-sm font-medium text-[#2C1E1A]">
                  4.9/5 Average Rating across 260 Google Reviews
                </p>
                <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-[#66524A]">
                  Individual Google review cards are intentionally not fabricated here. Once
                  Paru Parlour connects authorised Google Business Profile API credentials on the
                  backend, eligible customer reviews will render in this section automatically.
                </p>
              </div>
            )}
          </div>

          {/* Two Separate Review Options */}
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* OPTION A: WRITE A GOOGLE REVIEW */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#B69156]/25 bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#93703B]">
                  OPTION A · GOOGLE BUSINESS PROFILE
                </p>
                <h3 className="font-serif-display mt-2 text-2xl font-medium text-[#2C1E1A]">
                  Write a Google Review
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#66524A]">
                  To publish an official review on Google Search and Google Maps, please submit it
                  directly through Google&apos;s own review interface.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#66524A]">
                  Owner note: Confirm and replace the target URL with Paru Parlour&apos;s exact
                  Google Business Profile review link before public launch.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href={BUSINESS_INFO.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#2C1E1A] px-5 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#432E28]"
                >
                  <span>Review Us on Google</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* OPTION B: SHARE FEEDBACK ON OUR WEBSITE */}
            <div className="rounded-2xl border border-[#B69156]/25 bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#93703B]">
                OPTION B · WEBSITE FEEDBACK
              </p>
              <h3 className="font-serif-display mt-2 text-2xl font-medium text-[#2C1E1A]">
                Share Feedback on Our Website
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#66524A]">
                Website feedback is saved in our own database and remains separate from Google&apos;s
                verified review count (it does not automatically publish to Google).
              </p>

              <form onSubmit={handleFeedbackSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="feedback-name"
                      className="block text-xs font-semibold tracking-wide text-[#2C1E1A]"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="feedback-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#B69156]/35 bg-white px-3.5 py-2 text-sm text-[#2C1E1A] focus:border-[#93703B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold tracking-wide text-[#2C1E1A]">
                      Star Rating *
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Star rating"
                      className="mt-1.5 flex min-h-[44px] items-center gap-1.5"
                    >
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={rating === value}
                          aria-label={`${value} star${value > 1 ? 's' : ''}`}
                          onClick={() => setRating(value)}
                          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#B69156]/30 bg-white transition-colors hover:bg-[#F2EBE1]"
                        >
                          <Star
                            className={`h-5 w-5 ${
                              value <= rating
                                ? 'fill-[#B69156] text-[#B69156]'
                                : 'text-[#D6C7B8]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="feedback-text"
                    className="block text-xs font-semibold tracking-wide text-[#2C1E1A]"
                  >
                    Written Feedback *
                  </label>
                  <textarea
                    id="feedback-text"
                    rows={3}
                    required
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Tell us about your beauty or bridal experience..."
                    className="mt-1.5 w-full rounded-lg border border-[#B69156]/35 bg-white px-3.5 py-2.5 text-sm text-[#2C1E1A] focus:border-[#93703B] focus:outline-none"
                  />
                </div>

                {submitError && (
                  <p className="rounded-lg border border-[#9E3B33]/30 bg-[#FDF2F2] px-4 py-2 text-xs text-[#8C2D25]">
                    {submitError}
                  </p>
                )}

                {submitMessage && (
                  <p className="rounded-lg border border-[#5C7A4B]/30 bg-[#F3F8F1] px-4 py-2 text-xs text-[#3C562F]">
                    {submitMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2C1E1A] px-6 py-2.5 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#432E28] disabled:opacity-60"
                >
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>

              {/* Stored Website Feedback List */}
              <div className="mt-6 border-t border-[#B69156]/20 pt-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-wide text-[#2C1E1A]">
                    Recent Website Visitor Feedback
                  </p>
                  <span className="text-xs text-[#66524A] tabular-nums">
                    {websiteReviews.length} submitted
                  </span>
                </div>

                {loadingReviews ? (
                  <p className="mt-3 text-xs text-[#66524A]">Loading website feedback...</p>
                ) : websiteReviews.length === 0 ? (
                  <p className="mt-3 text-xs text-[#66524A]">
                    No website feedback submitted yet. Be the first visitor to share your
                    experience above.
                  </p>
                ) : (
                  <div className="mt-3 space-y-3">
                    {websiteReviews.slice(0, 4).map((item) => (
                      <article
                        key={item.id}
                        className="rounded-xl border border-[#B69156]/20 bg-[#F2EBE1]/45 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-[#2C1E1A]">
                            {item.customerName}
                          </p>
                          <span className="text-xs font-medium text-[#93703B] tabular-nums">
                            {item.rating}/5 ★ · Website Feedback
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#66524A]">
                          {item.feedback}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET LUXURY FOOTER */}
      <footer className="bg-[#2C1E1A] py-12 text-[#EDE3D5]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-b border-[#DFC08D]/20 pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif-display text-2xl font-semibold text-[#FAF7F2]">
                {BUSINESS_INFO.name}
              </p>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#D8C9B8]">
                Beauty Parlour · Hair · Skin · Bridal Beauty in Gadag-Betageri, Karnataka.
              </p>
              <p className="mt-3 text-[11px] leading-relaxed text-[#D8C9B8]/80">
                Owner verification note: Confirm final service menu, full operating hours,
                official Google Review URL, and replace demo photography before public launch.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold tracking-wider text-[#DFC08D]">
                EXPLORE
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a href="#about" className="hover:text-[#FAF7F2]">
                    About Paru Parlour
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#FAF7F2]">
                    Our Beauty Services
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#FAF7F2]">
                    Bridal Beauty Gallery
                  </a>
                </li>
                <li>
                  <a href="#appointment" className="hover:text-[#FAF7F2]">
                    Request Appointment
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-[#FAF7F2]">
                    Customer Reviews
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-[#DFC08D]">
                CONTACT &amp; LOCATION
              </p>
              <ul className="mt-3 space-y-2.5 text-xs">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DFC08D]" />
                  <span>{BUSINESS_INFO.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#DFC08D]" />
                  <a href={BUSINESS_INFO.phoneHref} className="hover:text-[#FAF7F2] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#DFC08D]" />
                  <a
                    href={BUSINESS_INFO.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAF7F2]"
                  >
                    WhatsApp Enquiry
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Instagram className="h-3.5 w-3.5 shrink-0 text-[#DFC08D]" />
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAF7F2]"
                  >
                    {BUSINESS_INFO.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 text-[11px] text-[#D8C9B8]/80 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Paru Parlour, Gadag-Betageri. All rights reserved.</p>
            <p>
              Integrates Google Maps Platform (subject to Google Maps End User Terms &amp; Privacy
              Policy).
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
