export type EventType = 'audition' | 'festival' | 'competition' | 'workshop' | 'job';
export type ListingStatus = 'live' | 'pending' | 'removed';

export interface EventItem {
  id: string;
  title: string;
  type: EventType;
  organizer: string;
  city: string;
  country: string;
  source: 'admin' | 'community' | 'ai_discovered';
  sourceUrl?: string;
  mode: 'In person' | 'Online';
  startDate: string;
  deadline: string;
  fee: number;
  eligibility: string[];
  documents: string[];
  tags: string[];
  description: string;
  status: ListingStatus;
  postedBy: string | null;
}

export interface Person {
  id: string;
  name: string;
  roles: string[];
  city: string;
  skills: string[];
  interests: string[];
  bio: string;
  role: 'user' | 'admin';
  verified: boolean;
  suspended: boolean;
}

export interface Credit { personId: string; name: string; role: string }

export interface Project {
  id: string;
  ownerId: string | null;
  title: string;
  kind: string;
  year: number;
  synopsis: string;
  credits: Credit[];
}

export interface ReportItem {
  id: string;
  targetType: 'event' | 'person';
  targetId: string;
  reporterId: string | null;
  reason: string;
  status: 'open' | 'resolved';
}

export interface Application {
  id: string;
  eventId: string;
  note: string;
  status: string;
  createdAt: string;
}

export interface NewListing {
  title: string;
  type: EventType;
  organizer: string;
  city: string;
  country?: string;
  source?: 'admin' | 'community' | 'ai_discovered';
  sourceUrl?: string;
  mode: 'In person' | 'Online';
  fee: number;
  startDate: string;
  deadline: string;
  eligibility: string[];
  documents: string[];
  description: string;
}

export interface NewProject {
  title: string;
  kind: string;
  year: number;
  synopsis: string;
  myRole: string;
  otherCredits: { name: string; role: string }[];
}
