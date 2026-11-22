import { daysLeft } from './format';
import { EventItem, EventType, Person } from './types';

/**
 * "Smart search" - STARTER VERSION.
 * Parses a natural-language query into filters + keywords locally so the UI works offline.
 * To upgrade: send the query to a Supabase Edge Function that asks Claude to return the same
 * ParsedQuery shape (see lib/ai.ts -> parseQueryWithAI) and add pgvector similarity on top.
 */
export interface ParsedQuery {
  type?: EventType;
  city?: string;
  free?: boolean;
  withinDays?: number;
  mode?: 'In person' | 'Online';
  maxFee?: number;
  keywords: string[];
  chips: string[]; // human readable "what I understood"
}

const TYPE_WORDS: Record<string, EventType> = {
  audition: 'audition', auditions: 'audition', casting: 'audition',
  festival: 'festival', festivals: 'festival',
  competition: 'competition', competitions: 'competition', contest: 'competition', prize: 'competition',
  workshop: 'workshop', workshops: 'workshop', training: 'workshop',
  job: 'job', jobs: 'job', hiring: 'job', vacancy: 'job',
};

const STOP = new Set(['in', 'near', 'for', 'a', 'an', 'the', 'this', 'that', 'me', 'find', 'show', 'with', 'and', 'of', 'to', 'month', 'week', 'free', 'open']);

export function parseQuery(q: string, cities: string[] = []): ParsedQuery {
  const known = cities.map((c) => c.toLowerCase());
  const words = q.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, ' ').split(/\s+/).filter(Boolean);
  const out: ParsedQuery = { keywords: [], chips: [] };

  for (const w of words) {
    if (TYPE_WORDS[w]) out.type = TYPE_WORDS[w];
    else if (known.includes(w)) out.city = cities[known.indexOf(w)];
    else if (w === 'free') out.free = true;
    else if (!STOP.has(w)) out.keywords.push(w);
  }
  if (/this month/.test(q.toLowerCase())) out.withinDays = 30;
  if (/this week/.test(q.toLowerCase())) out.withinDays = 7;

  if (out.type) out.chips.push(out.type[0].toUpperCase() + out.type.slice(1));
  if (out.city) out.chips.push(out.city);
  if (out.free) out.chips.push('Free');
  if (out.withinDays) out.chips.push(`Deadline within ${out.withinDays} days`);
  out.keywords.forEach((k) => out.chips.push(`"${k}"`));
  return out;
}

/** Builds the same shape from an AI-interpreted search. */
export function fromAi(a: { type?: EventType; city?: string; free?: boolean; withinDays?: number; mode?: 'In person' | 'Online'; maxFee?: number; keywords: string[] }): ParsedQuery {
  const out: ParsedQuery = { type: a.type, city: a.city, free: a.free, withinDays: a.withinDays, mode: a.mode, maxFee: a.maxFee, keywords: a.keywords, chips: [] };
  if (a.type) out.chips.push(a.type[0].toUpperCase() + a.type.slice(1));
  if (a.city) out.chips.push(a.city);
  if (a.mode) out.chips.push(a.mode);
  if (a.free) out.chips.push('Free');
  if (a.maxFee !== undefined && !a.free) out.chips.push(`Up to ₹${a.maxFee}`);
  if (a.withinDays) out.chips.push(`Deadline within ${a.withinDays} days`);
  a.keywords.forEach((k) => out.chips.push(`"${k}"`));
  return out;
}

const haystack = (e: EventItem) =>
  `${e.title} ${e.description} ${e.tags.join(' ')} ${e.organizer}`.toLowerCase();

export function searchEvents(p: ParsedQuery, events: EventItem[]): EventItem[] {
  return events
    .filter((e) => daysLeft(e.deadline) >= 0)
    .filter((e) => !p.type || e.type === p.type)
    .filter((e) => !p.city || e.city === p.city)
    .filter((e) => !p.free || e.fee === 0)
    .filter((e) => !p.mode || e.mode === p.mode)
    .filter((e) => p.maxFee === undefined || e.fee <= p.maxFee)
    .filter((e) => !p.withinDays || daysLeft(e.deadline) <= p.withinDays)
    .map((e) => ({ e, score: p.keywords.filter((k) => haystack(e).includes(k)).length }))
    .filter((x) => p.keywords.length === 0 || x.score > 0)
    .sort((a, b) => b.score - a.score || daysLeft(a.e.deadline) - daysLeft(b.e.deadline))
    .map((x) => x.e);
}

export function searchPeople(q: string, people: Person[], role?: string): Person[] {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  return people.filter((p) => {
    const text = `${p.name} ${p.roles.join(' ')} ${p.skills.join(' ')} ${p.city} ${p.bio}`.toLowerCase();
    const okText = terms.every((t) => text.includes(t));
    const okRole = !role || p.roles.some((r) => r.toLowerCase().includes(role.toLowerCase()));
    return okText && okRole;
  });
}

/** "For you" ranking with a plain-language reason. Replace with embedding similarity later. */
export function recommend(me: Person, events: EventItem[]): { event: EventItem; reason: string }[] {
  return events
    .filter((e) => daysLeft(e.deadline) >= 0)
    .map((e) => {
      const hits = me.interests.filter((i) => haystack(e).includes(i.toLowerCase()));
      let score = hits.length * 2;
      const reasons: string[] = [];
      if (hits.length) reasons.push(`Matches ${hits.slice(0, 2).join(', ')}`);
      if (e.city === me.city) { score += 3; reasons.push(`In ${me.city}`); }
      if (e.fee === 0) score += 1;
      if (daysLeft(e.deadline) <= 10) score += 1;
      return { event: e, score, reason: reasons.join(' · ') || 'Popular this month' };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(({ event, reason }) => ({ event, reason }));
}
