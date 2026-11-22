import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { ZodError } from 'zod';
import authRoutes from './routes/auth.js';
import dataRoutes from './routes/data.js';

const app = express();
app.set('trust proxy', 1);
app.use(helmet());

const origins = [process.env.APP_URL, ...(process.env.CORS_ORIGINS ?? 'http://localhost:8081').split(',')]
  .filter(Boolean).map((s) => s.trim());
// Native apps send no Origin header; browsers must come from an allowed website.
app.use(cors({ origin: (origin, cb) => cb(null, !origin || origins.includes(origin)) }));
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 40, standardHeaders: true, legacyHeaders: false }), authRoutes);
app.use('/api', dataRoutes);

app.use((_req, res) => res.status(404).json({ error: 'Not found.' }));
app.use((err, _req, res, _next) => {
  if (err instanceof ZodError) return res.status(400).json({ error: err.issues[0]?.message ?? 'Invalid input.' });
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid request.' });
  if (err?.name === 'CastError') return res.status(404).json({ error: 'Not found.' });
  console.error(err);
  res.status(500).json({ error: 'Server error. Try again.' });
});

export default app;
