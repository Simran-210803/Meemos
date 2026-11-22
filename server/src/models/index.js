import mongoose from 'mongoose';

const { Schema } = mongoose;
const ref = (name) => ({ type: Schema.Types.ObjectId, ref: name });

const userSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  roles: { type: [String], default: [] },
  city: { type: String, default: '', maxlength: 80 },
  bio: { type: String, default: '', maxlength: 600 },
  skills: { type: [String], default: [] },
  interests: { type: [String], default: [] },
  verified: { type: Boolean, default: false },
  suspended: { type: Boolean, default: false },
  savedEvents: [ref('Event')],
  resetTokenHash: { type: String, select: false },
  resetTokenExpires: { type: Date, select: false },
}, { timestamps: true });

const eventSchema = new Schema({
  postedBy: ref('User'),
  title: { type: String, required: true, trim: true, maxlength: 160 },
  type: { type: String, required: true, enum: ['audition', 'festival', 'competition', 'workshop', 'job'] },
  organizer: { type: String, default: '', maxlength: 120 },
  country: { type: String, default: 'India', maxlength: 80 },
  source: { type: String, enum: ['admin', 'community', 'ai_discovered'], default: 'community' },
  sourceUrl: { type: String, default: '', maxlength: 500 },
  city: { type: String, default: '', maxlength: 80 },
  mode: { type: String, enum: ['In person', 'Online'], default: 'In person' },
  startDate: { type: String },   // YYYY-MM-DD
  deadline: { type: String, required: true },   // YYYY-MM-DD
  feeInr: { type: Number, default: 0, min: 0 },
  eligibility: { type: [String], default: [] },
  documents: { type: [String], default: [] },
  tags: { type: [String], default: [] },
  description: { type: String, default: '', maxlength: 5000 },
  status: { type: String, enum: ['live', 'pending', 'removed'], default: 'pending' },
  summary: { type: String, default: '' },
}, { timestamps: true });
eventSchema.index({ status: 1, deadline: 1 });

const applicationSchema = new Schema({
  event: { ...ref('Event'), required: true },
  user: { ...ref('User'), required: true },
  note: { type: String, default: '', maxlength: 2000 },
  status: { type: String, default: 'submitted' },
}, { timestamps: true });
applicationSchema.index({ event: 1, user: 1 }, { unique: true });

const projectSchema = new Schema({
  owner: ref('User'),
  title: { type: String, required: true, trim: true, maxlength: 160 },
  kind: { type: String, default: '' },
  year: Number,
  synopsis: { type: String, default: '', maxlength: 3000 },
  credits: [{ person: ref('User'), name: { type: String, required: true }, role: { type: String, required: true }, _id: false }],
}, { timestamps: true });

const reportSchema = new Schema({
  reporter: ref('User'),
  targetType: { type: String, enum: ['event', 'person'], required: true },
  targetId: { type: String, required: true },
  reason: { type: String, required: true, maxlength: 1000 },
  status: { type: String, enum: ['open', 'resolved'], default: 'open' },
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);
export const Event = mongoose.model('Event', eventSchema);
export const Application = mongoose.model('Application', applicationSchema);
export const Project = mongoose.model('Project', projectSchema);
export const Report = mongoose.model('Report', reportSchema);
