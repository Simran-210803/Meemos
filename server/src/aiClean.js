// Validation of everything the model returns. Model output is treated as untrusted input.
import { z } from 'zod';

export const TYPES = ['audition', 'festival', 'competition', 'workshop', 'job'];
export const GOTO = ['new-listing', 'edit-profile', 'new-project', 'opportunities', 'discover'];
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const list = (max, len) => z.array(z.string().trim().min(1).max(len)).max(max);

export function cleanSearch(raw, knownCities) {
  const s = z.object({
    type: z.enum(TYPES).optional(),
    city: z.string().optional(),
    mode: z.enum(['In person', 'Online']).optional(),
    free: z.boolean().optional(),
    maxFee: z.number().int().min(0).optional(),
    withinDays: z.number().int().min(1).max(365).optional(),
    keywords: list(5, 40).default([]),
    help: z.string().trim().max(400).optional(),
    goto: z.enum(GOTO).optional(),
  }).safeParse(raw);
  if (!s.success) return null;
  const v = s.data;
  const city = v.city ? knownCities.find((c) => c.toLowerCase() === v.city.toLowerCase()) : undefined;
  return {
    type: v.type, city, mode: v.mode, free: v.free || undefined, maxFee: v.maxFee, withinDays: v.withinDays,
    keywords: v.keywords.map((k) => k.toLowerCase()), help: v.help || undefined, goto: v.help ? v.goto : undefined,
  };
}

export function cleanPicks(raw, validIds) {
  const s = z.object({ picks: z.array(z.object({ id: z.string(), reason: z.string().trim().min(1).max(140) })).max(12) }).safeParse(raw);
  if (!s.success) return null;
  const seen = new Set();
  return s.data.picks.filter((p) => validIds.has(p.id) && !seen.has(p.id) && seen.add(p.id)).slice(0, 8);
}

export function cleanExtract(raw) {
  const s = z.object({
    title: z.string().trim().max(160).optional(),
    type: z.enum(TYPES).optional(),
    organizer: z.string().trim().max(120).optional(),
    city: z.string().trim().max(80).optional(),
    mode: z.enum(['In person', 'Online']).optional(),
    fee: z.number().int().min(0).max(1000000).optional(),
    startDate: date.optional(),
    deadline: date.optional(),
    eligibility: list(20, 200).optional(),
    documents: list(20, 200).optional(),
  }).safeParse(raw);
  return s.success ? s.data : null;
}
