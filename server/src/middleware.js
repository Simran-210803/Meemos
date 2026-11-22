import jwt from 'jsonwebtoken';
import { User } from './models/index.js';

export const signToken = (user) => jwt.sign({ sub: String(user._id) }, process.env.JWT_SECRET, { expiresIn: '30d' });

/** Loads the user from the database on every request, so suspensions and role changes apply immediately. */
export async function requireAuth(req, res, next) {
  const header = req.headers.authorization ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Please sign in.' });
  let sub;
  try { sub = jwt.verify(token, process.env.JWT_SECRET).sub; } catch { return res.status(401).json({ error: 'Your session has expired. Sign in again.' }); }
  const user = await User.findById(sub);
  if (!user) return res.status(401).json({ error: 'Please sign in.' });
  if (user.suspended) return res.status(403).json({ error: 'This account has been suspended. Contact support if you think this is a mistake.' });
  req.user = user;
  next();
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') return res.status(403).json({ error: 'Admin access required.' });
  next();
}
