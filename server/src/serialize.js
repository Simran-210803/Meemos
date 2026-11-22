// Shapes sent to the app. Never include passwordHash, reset tokens or emails of other members.
const id = (v) => (v ? String(v._id ?? v) : null);

export const person = (u) => ({
  id: id(u), name: u.name, roles: u.roles, city: u.city, skills: u.skills, interests: u.interests,
  bio: u.bio, role: u.role, verified: u.verified, suspended: u.suspended,
});

export const me = (u) => ({ id: id(u), fullName: u.name, email: u.email, role: u.role, suspended: u.suspended });

export const event = (e) => ({
  id: id(e), title: e.title, type: e.type, organizer: e.organizer, city: e.city, country: e.country || 'India', source: e.source || 'community', sourceUrl: e.sourceUrl || '', mode: e.mode,
  startDate: e.startDate || e.deadline, deadline: e.deadline, fee: e.feeInr, eligibility: e.eligibility,
  documents: e.documents, tags: e.tags, description: e.description, status: e.status, postedBy: id(e.postedBy),
});

export const application = (a) => ({
  id: id(a), eventId: id(a.event), note: a.note, status: a.status, createdAt: a.createdAt.toISOString(),
});

export const project = (p) => ({
  id: id(p), ownerId: id(p.owner), title: p.title, kind: p.kind, year: p.year ?? 0, synopsis: p.synopsis,
  credits: p.credits.map((c) => ({ personId: c.person ? id(c.person) : '', name: c.name, role: c.role })),
});

export const report = (r) => ({
  id: id(r), targetType: r.targetType, targetId: r.targetId, reporterId: id(r.reporter), reason: r.reason, status: r.status,
});
