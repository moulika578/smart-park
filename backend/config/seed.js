import db from './db.js';
import bcrypt from 'bcryptjs';

export function seedIfEmpty() {
  const users = db.collection('users');
  const slots = db.collection('slots');
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@park.com').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';

  if (users.countDocuments() === 0) {
    users.create({
      name: 'Admin',
      email: adminEmail,
      password: bcrypt.hashSync(adminPassword, 10),
      role: 'admin',
    });
    users.create({
      name: 'Demo User',
      email: 'demo@park.com',
      password: bcrypt.hashSync('Demo@123', 10),
      role: 'user',
    });
    console.log(`[seed] Admin account configured for ${adminEmail}; demo user demo@park.com created`);
  }

  const admin = users.findOne({ role: 'admin' });
  if (admin && (process.env.ADMIN_EMAIL || process.env.ADMIN_PASSWORD)) {
    const targetEmail = adminEmail;
    const emailOwner = users.findOne({ email: targetEmail });
    if (emailOwner && emailOwner._id !== admin._id) {
      throw new Error(`Cannot configure admin email ${targetEmail}; it belongs to another account`);
    }

    const patch = {};
    if (admin.email !== targetEmail) patch.email = targetEmail;
    if (!bcrypt.compareSync(adminPassword, admin.password)) {
      patch.password = bcrypt.hashSync(adminPassword, 10);
    }
    if (Object.keys(patch).length) {
      users.findByIdAndUpdate(admin._id, patch);
      console.log(`[seed] Admin account configured for ${targetEmail}`);
    }
  }

  if (slots.countDocuments() === 0) {
    const zone = (prefix, count, type, rate) =>
      Array.from({ length: count }, (_, index) => ({
        code: `${prefix}-${String(index + 1).padStart(2, '0')}`,
        zone: prefix,
        type,
        ratePerHour: rate,
        maintenance: false,
      }));

    const seedSlots = [
      ...zone('A', 10, 'standard', 20),
      ...zone('B', 6, 'bike', 10),
      ...zone('C', 4, 'ev', 35),
      ...zone('D', 2, 'handicap', 15),
    ];
    seedSlots.forEach((slot) => slots.create(slot));
    console.log(`[seed] Slots -> ${seedSlots.length} parking bays created`);
  }
}
