import type { IconName } from './kit';

export type Screen =
  | 'auth' | 'onboarding' | 'home' | 'discover' | 'events' | 'opportunities' | 'profile' | 'professional'
  | 'event' | 'opportunity' | 'create' | 'settings' | 'activity' | 'saved' | 'applications' | 'project'
  | 'applicants' | 'apply' | 'organization' | 'editProfile' | 'portfolio' | 'organizationCreate'
  | 'network' | 'chat' | 'community' | 'ai';
export type Nav = (s: Screen) => void;

export const photos = {
  hero: 'https://images.unsplash.com/photo-1529229504105-4ea795dcbf59?auto=format&fit=crop&w=1200&q=88',
  theatre: 'https://images.unsplash.com/photo-1637275075469-08fa9f2e511f?auto=format&fit=crop&w=1000&q=88',
  dance: 'https://images.unsplash.com/photo-1541904845547-0eaf866de232?auto=format&fit=crop&w=900&q=88',
  film: 'https://images.unsplash.com/photo-1770341565335-0eb5b2465529?auto=format&fit=crop&w=800&q=88',
  director: 'https://images.unsplash.com/photo-1788988050886-d597db4c9a3f?auto=format&fit=crop&w=800&q=88',
  portrait: 'https://images.unsplash.com/photo-1766332458302-5404dbb8a71a?auto=format&fit=crop&w=800&q=88',
  stage: 'https://images.unsplash.com/photo-1550026593-cb89847b168d?auto=format&fit=crop&w=1100&q=88',
  production: 'https://images.unsplash.com/photo-1612544409025-e1f6a56c1152?auto=format&fit=crop&w=1100&q=88',
  music: 'https://images.unsplash.com/photo-1499364615650-ec38552f4f34?auto=format&fit=crop&w=1100&q=88',
  audience: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1100&q=88',
  rehearsal: 'https://images.unsplash.com/photo-1630050525402-06c617847d27?auto=format&fit=crop&w=1100&q=88',
  community: 'https://images.unsplash.com/photo-1638545818407-ac7a54b544fd?auto=format&fit=crop&w=1100&q=88',
};

export const navItems: { id: Screen; label: string; icon: IconName }[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'discover', label: 'Discover', icon: 'search' },
  { id: 'events', label: 'Events', icon: 'calendar' },
  { id: 'opportunities', label: 'Openings', icon: 'briefcase' },
  { id: 'profile', label: 'Profile', icon: 'user' },
];

export const professionals = [
  { name: 'Amara Okafor', role: 'Director · Playwright', city: 'London', image: photos.director, match: '94%' },
  { name: 'Luca Ferri', role: 'Cinematographer', city: 'Milan', image: photos.film, match: '89%' },
  { name: 'Nadia Sayeed', role: 'Movement Director', city: 'Berlin', image: photos.portrait, match: '87%' },
];

export const opportunities = [
  { title: 'Lead performer for “Salt / Water”', org: 'Northlight Theatre Co.', meta: 'Paid · London · Rehearsals in June', tags: ['Actor', 'Physical theatre'] },
  { title: 'Director of Photography', org: 'Afterimage Films', meta: '€4,800 · Lisbon · 12 days', tags: ['Film', '35mm'] },
  { title: 'Movement artists: open call', org: 'Bodies in Transit', meta: 'Paid · Rotterdam · Aug 18–26', tags: ['Dance', 'International'] },
];
