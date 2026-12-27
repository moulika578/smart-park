import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from './models/User.js';

const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
const password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

await mongoose.connect(process.env.MONGO_URI);

await User.updateOne(
  { email },
  { $set: { name: 'Admin', email, password, role: 'admin' } },
  { upsert: true }
);

console.log('Admin ready:', email, '| DB:', mongoose.connection.host, mongoose.connection.name);
await mongoose.disconnect();