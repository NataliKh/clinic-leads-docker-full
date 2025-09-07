import bcrypt from 'bcryptjs';
import { connectDB } from '../db/mongoose.js';
import { env } from '../config/env.js';
import User from '../models/User.js';

const run = async () => {
  if (!env.mongo) throw new Error('MONGO_URI missing');
  await connectDB(env.mongo);
  const email = env.seedEmail;
  const password = env.seedPassword;
  const passwordHash = await bcrypt.hash(password, 10);
  const existing = await User.findOne({ email });
  if (existing) {
    existing.passwordHash = passwordHash;
    await existing.save();
    console.log('Updated operator credentials:', email);
  } else {
    await User.create({ email, passwordHash });
    console.log('Seeded operator:', email);
  }
  process.exit(0);
};
run().catch(e => { console.error(e); process.exit(1); });
