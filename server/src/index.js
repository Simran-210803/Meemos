import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

for (const key of ['MONGODB_URI', 'JWT_SECRET']) {
  if (!process.env[key]) { console.error(`Missing ${key}. Copy .env.example to .env and fill it in.`); process.exit(1); }
}
if (process.env.JWT_SECRET.length < 32) { console.error('JWT_SECRET must be at least 32 characters.'); process.exit(1); }

await mongoose.connect(process.env.MONGODB_URI);
console.log('Connected to MongoDB');

const port = Number(process.env.PORT ?? 4000);
app.listen(port, '0.0.0.0', () => console.log(`Meemos API listening on port ${port}`));
