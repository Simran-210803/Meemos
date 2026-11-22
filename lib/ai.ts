import { api } from './api';
import { formatDate, formatFee } from './format';
import { EventItem, EventType, NewListing } from './types';

export interface KeyFacts {
  summary: string;
  deadline: string;
  fee: string;
  eligibility: string[];
  documents: string[];
}

/** Structured key facts straight from the listing fields. */
export function keyFacts(e: EventItem): KeyFacts {
  const sentences = e.description.split(/(?<=\.)\s+/);
  return {
    summary: sentences.slice(0, 2).join(' '),
    deadline: formatDate(e.deadline),
    fee: formatFee(e.fee),
    eligibility: e.eligibility,
    documents: e.documents,
  };
}

/**
 * AI summary from the server (the provider key never ships in the app).
 * If the server has no key configured or the service is down, show a plain extract instead.
 */
export async function summarizeEvent(e: EventItem): Promise<string> {
  try {
    const { summary } = await api<{ summary: string }>(`/events/${e.id}/summarize`, { method: 'POST' });
    if (summary) return summary;
  } catch {}
  return keyFacts(e).summary;
}

export interface AiSearch {
  type?: EventType; city?: string; mode?: 'In person' | 'Online'; free?: boolean; maxFee?: number;
  withinDays?: number; keywords: string[]; help?: string; goto?: string;
}

/** Turns a plain-language request into filters. Throws if the AI service is unavailable. */
export const aiSearch = (query: string) => api<AiSearch>('/ai/search', { method: 'POST', body: { query } });

/** Personalised picks with a reason for each. */
export const aiRecommend = () =>
  api<{ picks: { id: string; reason: string }[]; needsProfile?: boolean }>('/ai/recommend', { method: 'POST' });

/** Reads a pasted announcement and returns the fields it states. */
export const aiExtract = (text: string) => api<Partial<NewListing>>('/ai/extract', { method: 'POST', body: { text } });
