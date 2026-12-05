# Paru Parlour — Luxury Beauty Salon & Bridal Studio Website

A luxury, conversion-focused website for **Paru Parlour** in Gadag-Betageri, Karnataka, India.

---

## 1. Local Development Setup

```bash
npm install
npm run dev
```

The development server runs Express + Vite on `http://localhost:3000`.

### Production Build Check

```bash
npm run lint
npm run build
npm start
```

---

## 2. Vercel Deployment Instructions

This project uses **Vite** (`vite build`) and outputs the production bundle to `dist/`.

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository into **Vercel**.
3. Set the Vercel Project Settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add `VITE_GOOGLE_MAPS_API_KEY` under **Project Settings → Environment Variables** in Vercel (restricted by HTTP referrer in Google Cloud Console).
5. **Backend Persistence on Vercel**:
   - In local/Node server mode (`server.ts`), `/api/reviews` and `/api/google-reviews` run directly on Express and persist website feedback to Supabase (when configured) or `data/reviews.json`.
   - For serverless Vercel deployments, add a `vercel` serverless function or connect Supabase directly via `/api/reviews.ts` and `/api/google-reviews.ts` with `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and Google Business Profile API environment variables.

---

## 3. Owner Details & API Credentials Required for Production

Before making the website public, confirm and configure the following with the business owner:

1. **Exact Business Address & Operating Hours**:
   - Confirm `CJGH+VJC, Betageri, Nalvadagali, Gadag-Betageri, Karnataka 582101, India`
   - Confirm full weekly opening and closing hours (currently listed as *Open until 8:30 PM*).
2. **Final Service Menu & Consultation Pricing**:
   - Verify all 6 suggested categories (`Hair Styling & Haircuts`, `Bridal Makeup`, `Party Makeup`, `Skin Care`, `Hair Treatments`, `Beauty & Grooming`) and add/remove services as approved by the owner.
3. **Official Google Business Profile Review Link**:
   - Replace `googleReviewUrl` in `src/data/salonData.ts` with the official Google Business Profile short link (e.g., `https://g.page/r/.../review`).
4. **Google Maps Platform API Key** (`VITE_GOOGLE_MAPS_API_KEY`):
   - Enable **Maps Embed API** and restrict the key to your production domain(s) via HTTP referrer restrictions in Google Cloud Console.
5. **Supabase Database (Optional for Website Feedback Form)**:
   - Create a `website_reviews` table in Supabase (`id text primary key`, `customer_name text`, `rating int`, `feedback text`, `created_at timestamptz`).
   - Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in server environment variables.
6. **Google Business Profile API Credentials (Optional for Live Google Reviews)**:
   - Set `GOOGLE_BUSINESS_ACCOUNT_ID`, `GOOGLE_BUSINESS_LOCATION_ID`, and `GOOGLE_OAUTH_ACCESS_TOKEN` on the server only. Never expose these in client-side code.

---

## 4. Demo Content to Replace with Actual Parlour Content

- **Hero & Service Photography (`src/assets/images/*`)**: Demo luxury beauty editorial images must be replaced with real photographs of Paru Parlour's bridal work, hair styling, skin care, and salon interior.
- **Bridal Beauty Gallery (`GALLERY_ITEMS` in `src/data/salonData.ts`)**: Replace demo editorial looks with actual client transformations (with client permission).
- **Instagram Showcase Grid (`INSTAGRAM_DEMO_POSTS` in `src/data/salonData.ts`)**: Replace demo thumbnails with selected posts/reels from `@paru_parlour_gadag`.
- **Customer Experience Slider (`VERIFIED_EXPERIENCE_SLIDES` in `src/data/salonData.ts`)**: Replace placeholder review slots with owner-approved verified client testimonials.
