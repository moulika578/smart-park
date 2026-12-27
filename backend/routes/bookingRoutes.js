import { Router } from 'express';
import { Booking } from '../models/Booking.js';
import { Slot } from '../models/Slot.js';
import { authRequired, adminRequired } from '../middleware/auth.js';
import { estimateFee, finalFee, durationHours, MAX_HOURS } from '../models/feeCalculator.js';

const router = Router();
const GRACE = () => Number(process.env.RESERVATION_GRACE_MINUTES) || 15;

/** Owner or admin may touch a booking */
function canManage(booking, user) {
  return user.role === 'admin' || booking.userId === user._id;
}

// POST /api/bookings — reserve an available slot
router.post('/', authRequired, (req, res) => {
  const { slotId, vehicleNumber, hours } = req.body || {};
  Booking.sweepExpired(GRACE());

  const slot = Slot.findById(slotId);
  if (!slot) return res.status(404).json({ message: 'Slot not found' });
  if (slot.maintenance) {
    return res.status(409).json({ message: `Slot ${slot.code} is under maintenance` });
  }

  const veh = String(vehicleNumber || '').trim().toUpperCase();
  if (!/^[A-Z0-9\- ]{4,15}$/.test(veh)) {
    return res.status(400).json({ message: 'Enter a valid vehicle number (4-15 letters/digits)' });
  }

  const hrs = Number(hours);
  if (!Number.isFinite(hrs) || hrs < 1 || hrs > MAX_HOURS) {
    return res.status(400).json({ message: `Duration must be between 1 and ${MAX_HOURS} hours` });
  }

  const clash = Booking.active().find((b) => b.slotId === slotId);
  if (clash) {
    return res.status(409).json({ message: `Slot ${slot.code} is already taken` });
  }

  const booking = Booking.create({
    userId: req.user._id,
    userName: req.user.name,
    userEmail: req.user.email,
    slotId: slot._id,
    slotCode: slot.code,
    slotType: slot.type,
    ratePerHour: slot.ratePerHour,
    vehicleNumber: veh,
    hours: hrs,
    status: 'reserved',
    bookedAt: new Date().toISOString(),
    checkinAt: null,
    checkoutAt: null,
    expectedFee: estimateFee(slot.type, hrs),
    finalFee: 0,
  });

  res.status(201).json({
    booking,
    message: `Slot ${slot.code} reserved for ${veh} — check in within ${GRACE()} min or it auto-expires`,
  });
});

// GET /api/bookings/mine — current user's bookings (newest first)
router.get('/mine', authRequired, (req, res) => {
  Booking.sweepExpired(GRACE());
  res.json({ bookings: Booking.byUser(req.user._id) });
});

// GET /api/bookings?search= — admin monitor desk
router.get('/', authRequired, adminRequired, (req, res) => {
  Booking.sweepExpired(GRACE());
  let list = Booking.all();

  const q = String(req.query.search || '').trim().toLowerCase();
  if (q) {
    list = list.filter((b) =>
      [b.vehicleNumber, b.slotCode, b.userEmail, b.userName]
        .some((v) => String(v || '').toLowerCase().includes(q))
    );
  }
  res.json({ bookings: list });
});

// POST /api/bookings/:id/checkin
router.post('/:id/checkin', authRequired, (req, res) => {
  const booking = Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  if (!canManage(booking, req.user)) return res.status(403).json({ message: 'Not your booking' });
  if (booking.status !== 'reserved') {
    return res.status(409).json({ message: `Only a reserved booking can be checked in (current: ${booking.status})` });
  }

  const updated = Booking.update(booking._id, {
    status: 'active',
    checkinAt: new Date().toISOString(),
  });
  res.json({ booking: updated, message: `Checked in at slot ${booking.slotCode}. Meter running!` });
});

// POST /api/bookings/:id/checkout — stops the meter and bills
router.post('/:id/checkout', authRequired, (req, res) => {
  const booking = Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  if (!canManage(booking, req.user)) return res.status(403).json({ message: 'Not your booking' });
  if (booking.status !== 'active') {
    return res.status(409).json({ message: 'Only an active (checked-in) booking can be checked out' });
  }

  const checkoutAt = new Date().toISOString();
  const fee = finalFee(booking.slotType, booking.checkinAt, checkoutAt);
  const updated = Booking.update(booking._id, {
    status: 'completed',
    checkoutAt,
    finalFee: fee,
    duration: durationHours(booking.checkinAt, checkoutAt),
  });

  res.json({
    booking: updated,
    message: `Checked out from ${booking.slotCode} — payable ${fee}`,
  });
});

// POST /api/bookings/:id/extend — { hours: 1..6 }
router.post('/:id/extend', authRequired, (req, res) => {
  const booking = Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  if (!canManage(booking, req.user)) return res.status(403).json({ message: 'Not your booking' });
  if (!['reserved', 'active'].includes(booking.status)) {
    return res.status(409).json({ message: 'Only running bookings can be extended' });
  }

  const extra = Number(req.body?.hours);
  if (!Number.isInteger(extra) || extra < 1 || extra > 6) {
    return res.status(400).json({ message: 'Extend by 1 to 6 hours' });
  }
  const total = booking.hours + extra;
  if (total > MAX_HOURS) {
    return res.status(400).json({ message: `Total duration cannot exceed ${MAX_HOURS} hours` });
  }

  const updated = Booking.update(booking._id, {
    hours: total,
    expectedFee: estimateFee(booking.slotType, total),
  });
  res.json({ booking: updated, message: `Booking extended to ${total} hours` });
});

// POST /api/bookings/:id/cancel — free cancellation before check-in
router.post('/:id/cancel', authRequired, (req, res) => {
  const booking = Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  if (!canManage(booking, req.user)) return res.status(403).json({ message: 'Not your booking' });
  if (booking.status !== 'reserved') {
    return res.status(409).json({
      message: booking.status === 'active'
        ? 'Booking already checked in — use Check-out instead'
        : `Cannot cancel a ${booking.status} booking`,
    });
  }

  const updated = Booking.update(booking._id, {
    status: 'cancelled',
    cancelledAt: new Date().toISOString(),
    finalFee: 0,
  });
  res.json({ booking: updated, message: `Booking cancelled — slot ${booking.slotCode} released (no charge)` });
});

export default router;