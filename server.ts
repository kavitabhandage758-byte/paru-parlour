import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');

interface WebsiteReview {
  id: string;
  customerName: string;
  rating: number;
  feedback: string;
  createdAt: string;
  source: 'website';
}

function ensureLocalStore(): WebsiteReview[] {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(REVIEWS_FILE)) {
    fs.writeFileSync(REVIEWS_FILE, JSON.stringify([], null, 2), 'utf-8');
    return [];
  }
  try {
    const raw = fs.readFileSync(REVIEWS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalReview(review: WebsiteReview): void {
  const existing = ensureLocalStore();
  const updated = [review, ...existing].slice(0, 100);
  fs.writeFileSync(REVIEWS_FILE, JSON.stringify(updated, null, 2), 'utf-8');
}

async function fetchReviewsFromDatabase(): Promise<{
  reviews: WebsiteReview[];
  storage: 'supabase' | 'local';
}> {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (supabaseUrl && supabaseKey) {
    try {
      const response = await fetch(
        `${supabaseUrl.replace(/\/$/, '')}/rest/v1/website_reviews?select=id,customer_name,rating,feedback,created_at&order=created_at.desc&limit=50`,
        {
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
          },
        }
      );
      if (response.ok) {
        const rows = (await response.json()) as Array<{
          id: string;
          customer_name: string;
          rating: number;
          feedback: string;
          created_at: string;
        }>;
        return {
          storage: 'supabase',
          reviews: rows.map((row) => ({
            id: String(row.id),
            customerName: row.customer_name,
            rating: Number(row.rating),
            feedback: row.feedback,
            createdAt: row.created_at,
            source: 'website',
          })),
        };
      }
    } catch (error) {
      console.error('Supabase fetch failed, falling back to local store:', error);
    }
  }

  return {
    storage: 'local',
    reviews: ensureLocalStore(),
  };
}

async function persistReviewToDatabase(review: WebsiteReview): Promise<'supabase' | 'local'> {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (supabaseUrl && supabaseKey) {
    try {
      const response = await fetch(
        `${supabaseUrl.replace(/\/$/, '')}/rest/v1/website_reviews`,
        {
          method: 'POST',
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal',
          },
          body: JSON.stringify({
            id: review.id,
            customer_name: review.customerName,
            rating: review.rating,
            feedback: review.feedback,
            created_at: review.createdAt,
          }),
        }
      );
      if (response.ok) {
        return 'supabase';
      }
    } catch (error) {
      console.error('Supabase insert failed, saving locally:', error);
    }
  }

  saveLocalReview(review);
  return 'local';
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/reviews', async (_req, res) => {
    try {
      const data = await fetchReviewsFromDatabase();
      res.json(data);
    } catch (error) {
      console.error('Error loading reviews:', error);
      res.status(500).json({ error: 'Unable to load website feedback right now.' });
    }
  });

  app.post('/api/reviews', async (req, res) => {
    const rawName = typeof req.body?.customerName === 'string' ? req.body.customerName.trim() : '';
    const rawFeedback = typeof req.body?.feedback === 'string' ? req.body.feedback.trim() : '';
    const ratingNum = Number(req.body?.rating);

    if (rawName.length < 2 || rawName.length > 80) {
      return res.status(400).json({ error: 'Please enter your name (2 to 80 characters).' });
    }
    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      return res.status(400).json({ error: 'Please select a star rating between 1 and 5.' });
    }
    if (rawFeedback.length < 5 || rawFeedback.length > 800) {
      return res.status(400).json({ error: 'Please share feedback between 5 and 800 characters.' });
    }

    const review: WebsiteReview = {
      id: `rev_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      customerName: rawName.replace(/\s+/g, ' '),
      rating: ratingNum,
      feedback: rawFeedback.replace(/\s+/g, ' '),
      createdAt: new Date().toISOString(),
      source: 'website',
    };

    try {
      const storage = await persistReviewToDatabase(review);
      res.status(201).json({ review, storage });
    } catch (error) {
      console.error('Error saving review:', error);
      res.status(500).json({ error: 'Unable to save your feedback right now.' });
    }
  });

  app.get('/api/google-reviews', async (_req, res) => {
    const accountId = process.env.GOOGLE_BUSINESS_ACCOUNT_ID?.trim();
    const locationId = process.env.GOOGLE_BUSINESS_LOCATION_ID?.trim();
    const accessToken = process.env.GOOGLE_OAUTH_ACCESS_TOKEN?.trim();

    if (!accountId || !locationId || !accessToken) {
      return res.json({
        configured: false,
        reviews: [],
        note: 'Demo review integration preview. Connect authorised Google Business Profile API credentials on the server to display live Google reviews.',
      });
    }

    try {
      const apiUrl = `https://mybusiness.googleapis.com/v4/accounts/${encodeURIComponent(accountId)}/locations/${encodeURIComponent(locationId)}/reviews?pageSize=6`;
      const response = await fetch(apiUrl, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        return res.status(502).json({
          configured: true,
          reviews: [],
          note: 'Unable to fetch Google Business Profile reviews with current credentials.',
        });
      }

      const payload = (await response.json()) as {
        reviews?: Array<{
          reviewId?: string;
          reviewer?: { displayName?: string };
          starRating?: string;
          comment?: string;
          createTime?: string;
        }>;
      };

      const ratingMap: Record<string, number> = {
        ONE: 1,
        TWO: 2,
        THREE: 3,
        FOUR: 4,
        FIVE: 5,
      };

      const sanitized = (payload.reviews || []).map((item, idx) => ({
        id: item.reviewId || `gbp_${idx}`,
        reviewerName: item.reviewer?.displayName || 'Google Reviewer',
        rating: ratingMap[item.starRating || 'FIVE'] || 5,
        comment: item.comment || '',
        createdAt: item.createTime || '',
      }));

      res.json({
        configured: true,
        reviews: sanitized,
      });
    } catch (error) {
      console.error('Error fetching Google Business Profile reviews:', error);
      res.status(502).json({
        configured: true,
        reviews: [],
        note: 'Temporary error retrieving Google Business Profile reviews.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Paru Parlour server running on http://localhost:${PORT}`);
  });
}

startServer();
