import db from '../config/db.js';

const col = () => db.collection('bookings');

/** Statuses that keep a slot blocked */
export const ACTIVE_STATUSES = ['reserved', 'active'];

const byNewest = (a, b) => new Date(b.bookedAt) - new Date(a.bookedAt);

export const Booking = {
  all: () => col().find().sort(byNewest),
  findById: (id) => col().findById(id),
  count: () => col().countDocuments(),

  create: (data) => col().create(data),
  update: (id, patch) => col().findByIdAndUpdate(id, patch),

  /** Every booking that currently blocks a slot (reserved + active) */
  active: () => col().find({ status: { $in: ACTIVE_STATUSES } }),

  /** All bookings of one user, newest first */
  byUser: (userId) => col().find({ userId }).sort(byNewest),

  /** SMART feature: auto-release reservations that were never
   *  checked-in within the grace window (default 15 minutes). */
  sweepExpired(graceMinutes = 15) {
    const cutoff = Date.now() - graceMinutes * 60_000;
    let released = 0;
    col()
      .find({ status: 'reserved' })
      .forEach((b) => {
        if (new Date(b.bookedAt).getTime() < cutoff) {
          col().findByIdAndUpdate(b._id, {
            status: 'expired',
            expiredAt: new Date().toISOString(),
          });
          released += 1;
        }
      });
    return released;
  },
};
