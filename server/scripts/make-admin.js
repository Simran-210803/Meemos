// Usage: npm run make-admin -- you@example.com
// Sign up in the app first, then run this once to make yourself the first admin.
import 'dotenv/config';
import mongoose from 'mongoose';
import { User } from '../src/models/index.js';

const email = (process.argv[2] ?? '').trim().toLowerCase();
if (!email) { console.error('Usage: npm run make-admin -- you@example.com'); process.exit(1); }

await mongoose.connect(process.env.MONGODB_URI);
const user = await User.findOneAndUpdate({ email }, { role: 'admin', verified: true }, { returnDocument: "after" });
console.log(user ? `${user.email} is now an admin.` : `No account found for ${email}. Sign up in the app first.`);
await mongoose.disconnect();
