// Usage: npm run list-users
// Shows which database you are connected to and which accounts exist in it.
import 'dotenv/config';
import mongoose from 'mongoose';
import { User } from '../src/models/index.js';

await mongoose.connect(process.env.MONGODB_URI);
console.log(`Database: ${mongoose.connection.name}`);
const users = await User.find().sort({ createdAt: 1 });
if (!users.length) console.log('No accounts yet. Sign up in the app first.');
for (const u of users) console.log(`- ${u.email}  (${u.role})`);
await mongoose.disconnect();
