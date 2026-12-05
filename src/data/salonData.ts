export interface ServiceCategory {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  description: string;
  consultationNotes: string[];
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  category: 'Bridal Makeup' | 'Hairstyling' | 'Party Looks' | 'Beauty Care';
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  tall?: boolean;
}

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
}

export const BUSINESS_INFO = {
  name: 'Paru Parlour',
  category: 'Beauty Parlour · Hair · Skin · Bridal Beauty',
  address: 'CJGH+VJC, Betageri, Nalvadagali, Gadag-Betageri, Karnataka 582101, India',
  shortLocation: 'Betageri, Gadag-Betageri, Karnataka',
  phoneDisplay: '+91 97409 15720',
  phoneHref: 'tel:+919740915720',
  whatsappNumber: '919740915720',
  whatsappBaseUrl: 'https://wa.me/919740915720',
  instagramHandle: '@paru_parlour_gadag',
  instagramUrl: 'https://www.instagram.com/paru_parlour_gadag/',
  googleRating: 4.9,
  googleReviewCount: 260,
  instagramFollowersLabel: '59.3K+',
  hoursDisplay: 'Open until 8:30 PM (full weekly hours to be confirmed with owner)',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=CJGH%2BVJC%2C+Betageri%2C+Nalvadagali%2C+Gadag-Betageri%2C+Karnataka+582101%2C+India',
  // Owner should replace this search URL with the exact Google Business Profile "Ask for reviews" short link (e.g. https://g.page/r/.../review)
  googleReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=Paru+Parlour+Betageri+Gadag-Betageri+Karnataka+582101',
};

export const IMAGES = {
  heroBridal: '/src/assets/images/hero_bridal_portrait_1796382119152.jpg',
  salonInterior: '/src/assets/images/salon_luxury_interior_1796382120214.jpg',
  bridalGlam: '/src/assets/images/service_bridal_glam_1796382120577.jpg',
  hairArtistry: '/src/assets/images/service_hair_artistry_1796382121632.jpg',
  skincareRitual: '/src/assets/images/service_skincare_ritual_1796382121920.jpg',
  eveningReception: '/src/assets/images/gallery_evening_reception_1796382121484.jpg',
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'hair-styling',
    index: '01',
    name: 'Hair Styling & Haircuts',
    subtitle: 'Suggested Category · Confirm Menu with Owner',
    description:
      'Precision cuts, soft blow-dries, classic buns, and occasion hairstyling tailored to your hair texture and outfit.',
    consultationNotes: [
      'Discuss preferred haircut shape, layering, or event hairstyle during your enquiry.',
      'Bring saree, lehenga, or floral hair accessory preferences for occasion styling.',
      'Final service availability and consultation pricing are confirmed directly with Paru Parlour.',
    ],
    image: IMAGES.hairArtistry,
    imageAlt: 'Editorial dark hair styled in a braided updo with pearl and gold hairpins',
  },
  {
    id: 'bridal-makeup',
    index: '02',
    name: 'Bridal Makeup',
    subtitle: 'Suggested Category · Confirm Menu with Owner',
    description:
      'Timeless bridal looks designed to look luminous in person and in wedding photography across ceremonies.',
    consultationNotes: [
      'Share wedding ceremony dates, Muhurtham timings, and reception schedule.',
      'Confirm bridal trial availability, saree draping, and floral gajra styling needs.',
      'Package inclusions and booking advance terms are confirmed directly with Paru Parlour.',
    ],
    image: IMAGES.heroBridal,
    imageAlt: 'Editorial South Asian bridal portrait with jasmine gajra and antique gold jewellery',
  },
  {
    id: 'party-makeup',
    index: '03',
    name: 'Party Makeup',
    subtitle: 'Suggested Category · Confirm Menu with Owner',
    description:
      'Refined evening and festive makeup for engagements, receptions, family celebrations, and special gatherings.',
    consultationNotes: [
      'Choose between soft natural radiance or defined evening glamour.',
      'Let the team know your event timing and outfit tones when sending your enquiry.',
      'Final service options are confirmed directly with Paru Parlour.',
    ],
    image: IMAGES.eveningReception,
    imageAlt: 'Editorial evening reception makeup portrait with soft rose-gold glow',
  },
  {
    id: 'skin-care',
    index: '04',
    name: 'Skin Care',
    subtitle: 'Suggested Category · Confirm Menu with Owner',
    description:
      'Calming facial rituals and routine skin care sessions aimed at refreshing your complexion before big days.',
    consultationNotes: [
      'Share any skin sensitivities or pre-bridal timelines ahead of your visit.',
      'Confirm available facial and clean-up treatments directly with the parlour.',
      'Personalised recommendations are provided after an in-person consultation.',
    ],
    image: IMAGES.skincareRitual,
    imageAlt: 'Luxury botanical skincare serum bottle with rose quartz and warm ivory towels',
  },
  {
    id: 'hair-treatments',
    index: '05',
    name: 'Hair Treatments',
    subtitle: 'Suggested Category · Confirm Menu with Owner',
    description:
      'Nourishing hair care rituals focused on softness, manageability, and healthy-looking shine.',
    consultationNotes: [
      'Enquire about nourishing spa rituals or smoothing treatments suited to your hair type.',
      'Confirm session duration and recommended maintenance directly with the team.',
      'All treatment options are verified by Paru Parlour during booking.',
    ],
    image: IMAGES.salonInterior,
    imageAlt: 'Serene luxury beauty salon interior with warm ivory walls and arched gold mirrors',
  },
  {
    id: 'beauty-grooming',
    index: '06',
    name: 'Beauty & Grooming',
    subtitle: 'Suggested Category · Confirm Menu with Owner',
    description:
      'Essential everyday grooming and finishing touches delivered in a calm, welcoming environment.',
    consultationNotes: [
      'Include your preferred grooming appointments in a single WhatsApp enquiry.',
      'Available until 8:30 PM — confirm exact daily slot availability with the owner.',
      'Service list and rates are confirmed directly by Paru Parlour.',
    ],
    image: IMAGES.bridalGlam,
    imageAlt: 'Close-up editorial makeup finishing touch with soft golden brush',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'Bridal Makeup',
    title: 'Classic South Indian Bridal Radiance',
    caption: 'Demo Editorial Look · Replace with Paru Parlour Bridal Photography',
    image: IMAGES.heroBridal,
    imageAlt: 'Editorial bridal look featuring jasmine flowers and antique gold jewellery',
    tall: true,
  },
  {
    id: 'gal-2',
    category: 'Hairstyling',
    title: 'Braided Pearl & Gold Chignon',
    caption: 'Demo Editorial Look · Replace with Paru Parlour Hair Styling Work',
    image: IMAGES.hairArtistry,
    imageAlt: 'Editorial braided hair updo with pearl floral hairpins',
  },
  {
    id: 'gal-3',
    category: 'Bridal Makeup',
    title: 'Champagne Gold Finishing Glow',
    caption: 'Demo Editorial Look · Replace with Paru Parlour Bridal Close-Up',
    image: IMAGES.bridalGlam,
    imageAlt: 'Close-up of luminous champagne gold bridal eye makeup',
  },
  {
    id: 'gal-4',
    category: 'Party Looks',
    title: 'Soft Blush Reception Glamour',
    caption: 'Demo Editorial Look · Replace with Paru Parlour Party Look',
    image: IMAGES.eveningReception,
    imageAlt: 'Evening reception makeup portrait in pastel blush silk saree',
    tall: true,
  },
  {
    id: 'gal-5',
    category: 'Beauty Care',
    title: 'Calm Botanical Pre-Event Ritual',
    caption: 'Demo Editorial Look · Replace with Paru Parlour Skin Care Visuals',
    image: IMAGES.skincareRitual,
    imageAlt: 'Botanical facial care setup on travertine stone',
  },
  {
    id: 'gal-6',
    category: 'Beauty Care',
    title: 'Serene Salon & Vanity Experience',
    caption: 'Demo Editorial Look · Replace with Paru Parlour Interior Photo',
    image: IMAGES.salonInterior,
    imageAlt: 'Warm ivory and champagne gold beauty parlour interior',
  },
];

export const WHY_CHOOSE_FEATURES: WhyChooseItem[] = [
  {
    index: '01',
    title: 'Customer-Focused Service',
    description:
      'Rated 4.9/5 across 260 Google reviews by visitors in Gadag-Betageri who value attentive, unhurried care.',
  },
  {
    index: '02',
    title: 'Beauty & Styling Expertise',
    description:
      'Dedicated focus across bridal looks, occasion makeup, hair styling, and everyday grooming under one roof.',
  },
  {
    index: '03',
    title: 'Personalised Beauty Experience',
    description:
      'Every look is discussed around your outfit, comfort level, skin tone, and celebration schedule.',
  },
  {
    index: '04',
    title: 'Convenient Appointment Enquiries',
    description:
      'Send your preferred service, date, and timing directly to Paru Parlour via WhatsApp in moments.',
  },
  {
    index: '05',
    title: 'Strong Online Community',
    description:
      'Followed by 59.3K+ beauty enthusiasts on Instagram at @paru_parlour_gadag for regular style inspiration.',
  },
  {
    index: '06',
    title: 'A Welcoming Beauty Destination',
    description:
      'Conveniently located in Betageri, Gadag-Betageri with evening availability until 8:30 PM.',
  },
];

export const INSTAGRAM_DEMO_POSTS = [
  {
    id: 'ig-1',
    image: IMAGES.heroBridal,
    label: 'Bridal Inspiration · Demo Photo',
    alt: 'Demo bridal styling visual for @paru_parlour_gadag showcase',
  },
  {
    id: 'ig-2',
    image: IMAGES.bridalGlam,
    label: 'Soft Gold Shimmer · Demo Photo',
    alt: 'Demo makeup finishing touch visual for @paru_parlour_gadag showcase',
  },
  {
    id: 'ig-3',
    image: IMAGES.hairArtistry,
    label: 'Occasion Hairdo · Demo Photo',
    alt: 'Demo occasion hairstyling visual for @paru_parlour_gadag showcase',
  },
  {
    id: 'ig-4',
    image: IMAGES.eveningReception,
    label: 'Evening Glow · Demo Photo',
    alt: 'Demo reception makeup visual for @paru_parlour_gadag showcase',
  },
  {
    id: 'ig-5',
    image: IMAGES.skincareRitual,
    label: 'Skin Prep Ritual · Demo Photo',
    alt: 'Demo skincare flatlay visual for @paru_parlour_gadag showcase',
  },
  {
    id: 'ig-6',
    image: IMAGES.salonInterior,
    label: 'Studio Ambience · Demo Photo',
    alt: 'Demo salon interior visual for @paru_parlour_gadag showcase',
  },
];

export interface ExperienceSlide {
  id: string;
  tag: string;
  headline: string;
  body: string;
  attribution: string;
  verifiedLabel: string;
}

export const VERIFIED_EXPERIENCE_SLIDES: ExperienceSlide[] = [
  {
    id: 'exp-1',
    tag: 'Verified Google Rating',
    headline: '4.9 out of 5 across 260 Google Reviews',
    body: 'Paru Parlour maintains a 4.9-star public Google rating in Gadag-Betageri. Connect your Google Business Profile API or add owner-approved customer quotes here before public launch.',
    attribution: 'Public Google Business Listing Metric',
    verifiedLabel: 'Verified Listing Data',
  },
  {
    id: 'exp-2',
    tag: 'Verified Instagram Presence',
    headline: '59.3K+ followers at @paru_parlour_gadag',
    body: 'A thriving regional beauty community following Paru Parlour on Instagram for bridal looks, hairstyling showcases, and beauty inspiration across Karnataka.',
    attribution: 'Instagram Profile @paru_parlour_gadag',
    verifiedLabel: 'Verified Public Profile',
  },
  {
    id: 'exp-3',
    tag: 'Owner Testimonial Slot',
    headline: 'Ready for your verified client stories',
    body: 'To uphold complete authenticity, no fabricated customer quotes are displayed here. Once verified client quotes are shared by the owner, they will appear in this slider.',
    attribution: 'Reserved for Owner-Verified Client Feedback',
    verifiedLabel: 'Placeholder for Owner Review',
  },
];
