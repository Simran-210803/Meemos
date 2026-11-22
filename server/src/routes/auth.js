import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { Router } from 'express';
import { z } from 'zod';
import { sendMail } from '../mail.js';
import { requireAuth, signToken } from '../middleware.js';
import { User } from '../models/index.js';
import { me } from '../serialize.js';

const router = Router();

const email = z.string().trim().toLowerCase().email('Enter a valid email address.');
const password = z.string().min(8, 'Use a password with at least 8 characters.').max(200);
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 12);
const BAD_LOGIN = 'Email or password is incorrect.';

const session = (user) => ({ token: signToken(user), user: me(user) });

router.post('/signup', async (req, res) => {
  const body = z.object({ name: z.string().trim().min(2, 'Enter your full name.').max(100), email, password }).parse(req.body);
  if (await User.exists({ email: body.email })) return res.status(409).json({ error: 'An account with this email already exists. Sign in instead.' });
  const user = await User.create({ name: body.name, email: body.email, passwordHash: await bcrypt.hash(body.password, 12) });
  res.status(201).json(session(user));
});

async function login(req, res, adminOnly) {
  const body = z.object({ email, password: z.string().min(1, 'Enter your password.') }).parse(req.body);
  const user = await User.findOne({ email: body.email }).select('+passwordHash');
  const ok = await bcrypt.compare(body.password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !ok) return res.status(401).json({ error: BAD_LOGIN });
  if (user.suspended) return res.status(403).json({ error: 'This account has been suspended. Contact support if you think this is a mistake.' });
  if (adminOnly && user.role !== 'admin') return res.status(403).json({ error: 'This account does not have admin access.' });
  res.json(session(user));
}
router.post('/login', (req, res) => login(req, res, false));
router.post('/admin-login', (req, res) => login(req, res, true));

// Admin accounts can only be created with the team's invite code (ADMIN_INVITE_CODE in server/.env).
router.post('/admin-signup', async (req, res) => {
  const body = z.object({
    name: z.string().trim().min(2, 'Enter your full name.').max(100), email, password,
    inviteCode: z.string().min(1, 'Enter the invite code.').max(200),
  }).parse(req.body);
  const expected = process.env.ADMIN_INVITE_CODE ?? '';
  if (expected.length < 12) return res.status(403).json({ error: 'Admin sign-up is not enabled.' });
  const a = Buffer.from(body.inviteCode);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.status(403).json({ error: 'That invite code is not valid.' });
  if (await User.exists({ email: body.email })) return res.status(409).json({ error: 'An account with this email already exists. Sign in instead.' });
  const user = await User.create({ name: body.name, email: body.email, role: 'admin', verified: true, passwordHash: await bcrypt.hash(body.password, 12) });
  res.status(201).json(session(user));
});

router.get('/me', requireAuth, (req, res) => res.json({ user: me(req.user) }));

// Always answers 200 so the endpoint can't be used to discover which emails have accounts.
router.post('/forgot', async (req, res) => {
  const body = z.object({ email }).parse(req.body);
  const user = await User.findOne({ email: body.email });
  if (user && !user.suspended) {
    const token = crypto.randomBytes(32).toString('hex');
    user.resetTokenHash = crypto.createHash('sha256').update(token).digest('hex');
    user.resetTokenExpires = new Date(Date.now() + 60 * 60 * 1000);
    await user.save();
    const link = `${process.env.APP_URL ?? 'http://localhost:8081'}/reset-password?token=${token}`;
    await sendMail({
      to: user.email,
      subject: 'Reset your Meemos password',
      text: `Hi ${user.name},\n\nUse this link to choose a new password. It works for one hour.\n\n${link}\n\nIf you did not ask for this, ignore this email.`,
    });
  }
  res.json({ ok: true });
});

router.post('/reset', async (req, res) => {
  const body = z.object({ token: z.string().min(10), password }).parse(req.body);
  const hash = crypto.createHash('sha256').update(body.token).digest('hex');
  const user = await User.findOne({ resetTokenHash: hash, resetTokenExpires: { $gt: new Date() } }).select('+resetTokenHash +resetTokenExpires');
  if (!user) return res.status(400).json({ error: 'This reset link is invalid or has expired. Request a new one.' });
  user.passwordHash = await bcrypt.hash(body.password, 12);
  user.resetTokenHash = undefined;
  user.resetTokenExpires = undefined;
  await user.save();
  res.json({ ok: true });
});

export default router;
