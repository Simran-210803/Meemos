import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, ApiError } from './api';
import { useAuth } from './auth';
import { Application, EventItem, ListingStatus, NewListing, NewProject, Person, Project, ReportItem } from './types';

type Err = string | null;
const msg = (e: unknown): string => (e instanceof ApiError ? e.message : 'Something went wrong. Try again.');
const act = async (fn: () => Promise<void>): Promise<Err> => { try { await fn(); return null; } catch (e) { return msg(e); } };

interface Store {
  ready: boolean;
  error: string;
  aiEnabled: boolean;
  me: Person | undefined;
  events: EventItem[];
  people: Person[];
  projects: Project[];
  reports: ReportItem[];
  applications: Application[];
  savedIds: string[];
  reload: () => Promise<void>;
  createEvent: (v: NewListing, publishNow: boolean) => Promise<Err>;
  setEventStatus: (id: string, status: ListingStatus) => Promise<Err>;
  patchPerson: (id: string, patch: Partial<Pick<Person, 'verified' | 'suspended' | 'role'>>) => Promise<Err>;
  updateMyProfile: (v: Pick<Person, 'name' | 'roles' | 'city' | 'bio' | 'skills' | 'interests'>) => Promise<Err>;
  apply: (eventId: string, note: string) => Promise<Err>;
  toggleSave: (eventId: string) => Promise<Err>;
  submitReport: (targetType: 'event' | 'person', targetId: string, reason: string) => Promise<Err>;
  resolveReport: (id: string) => Promise<Err>;
  addProject: (v: NewProject) => Promise<Err>;
}

const Ctx = createContext<Store>(null as unknown as Store);
const replace = <T extends { id: string }>(list: T[], item: T) => list.map((x) => (x.id === item.id ? item : x));

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { profile } = useAuth();
  const uid = profile?.id;

  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [aiEnabled, setAiEnabled] = useState(false);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [people, setPeople] = useState<Person[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const reload = useCallback(async () => {
    if (!uid) {
      setReady(false); setEvents([]); setPeople([]); setProjects([]); setReports([]); setApplications([]); setSavedIds([]);
      return;
    }
    try {
      const d = await api('/bootstrap');
      setEvents(d.events); setPeople(d.people); setProjects(d.projects);
      setApplications(d.applications); setSavedIds(d.savedIds); setReports(d.reports); setAiEnabled(Boolean(d.aiEnabled));
      setError('');
    } catch (e) {
      setError(msg(e));
    }
    setReady(true);
  }, [uid]);

  useEffect(() => { reload(); }, [reload]);

  const me = people.find((p) => p.id === uid);

  const value: Store = {
    ready, error, aiEnabled, me, events, people, projects, reports, applications, savedIds, reload,

    createEvent: (v, publishNow) => act(async () => {
      const { event } = await api('/events', { method: 'POST', body: { ...v, publishNow } });
      setEvents((l) => [event, ...l]);
    }),

    setEventStatus: (id, status) => act(async () => {
      const { event } = await api(`/events/${id}/status`, { method: 'PATCH', body: { status } });
      setEvents((l) => replace(l, event));
    }),

    patchPerson: (id, patch) => act(async () => {
      const { person } = await api(`/people/${id}`, { method: 'PATCH', body: patch });
      setPeople((l) => replace(l, person));
    }),

    updateMyProfile: (v) => act(async () => {
      const { person } = await api('/me/profile', { method: 'PATCH', body: v });
      setPeople((l) => replace(l, person));
    }),

    apply: (eventId, note) => act(async () => {
      const { application } = await api(`/events/${eventId}/apply`, { method: 'POST', body: { note } });
      setApplications((l) => [application, ...l]);
    }),

    toggleSave: (eventId) => act(async () => {
      const saved = savedIds.includes(eventId);
      await api(`/events/${eventId}/save`, { method: saved ? 'DELETE' : 'PUT' });
      setSavedIds((l) => (saved ? l.filter((x) => x !== eventId) : [...l, eventId]));
    }),

    submitReport: (targetType, targetId, reason) => act(async () => {
      await api('/reports', { method: 'POST', body: { targetType, targetId, reason } });
    }),

    resolveReport: (id) => act(async () => {
      const { report } = await api(`/reports/${id}/resolve`, { method: 'PATCH' });
      setReports((l) => replace(l, report));
    }),

    addProject: (v) => act(async () => {
      const { project } = await api('/projects', { method: 'POST', body: v });
      setProjects((l) => [project, ...l]);
    }),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
