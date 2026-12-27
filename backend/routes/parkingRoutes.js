import { Router } from 'express';
import { Slot } from '../models/Slot.js';
import { Booking } from '../models/Booking.js';
import { authRequired, adminRequired, authOptional } from '../middleware/auth.js';
import { MAX_HOURS } from '../models/feeCalculator.js';

const router = Router();
const GRACE = () => Number(process.env.RESERVATION_GRACE_MINUTES) || 15;

/** Merge a raw slot with its live booking state -> "decorated" slot */
function decorate(slot, actives, viewer) {
  if (slot.maintenance) return { ...slot, status: 'maintenance', booking: null };

  const b = actives.find((x) => x.slotId === slot._id);
  if (b) {
    const out = {
      ...slot,
      status: b.status === 'active' ? 'occupied' : 'reserved',
      bookingId: b._id,
      booking: null,
    };
    // Only admins or the booking owner may see WHO is parked
    if (viewer && (viewer.role === 'admin' || viewer._id === b.userId)) {
      out.booking = {
        id: b._id,
        vehicleNumber: b.vehicleNumber,
        userEmail: b.userEmail,
        status: b.status,
      };
    }
    return out;
  }
  return { ...slot, status: 'available', booking: null };
}

// GET /api/parking/slots — public live availability
router.get('/slots', authOptional, (req, res) => {
  Booking.sweepExpired(GRACE()); // free expired reservations first

  const actives = Booking.active();
  const slots = Slot.all().map((s) => decorate(s, actives, req.user));

  const summary = {
    total: slots.length,
    available: 0,
    reserved: 0,
    occupied: 0,
    maintenance: 0,
    byType: {},
  };
  slots.forEach((s) => {
    summary[s.status] += 1;
    summary.byType[s.type] = (summary.byType[s.type] || 0) + 1;
  });

  res.json({ slots, summary });
});

// POST /api/parking/slots — add one slot, or many via { slots: [...] }
router.post('/slots', authRequired, adminRequired, (req, res) => {
  const body = req.body || {};
  const list = Array.isArray(body.slots) ? body.slots : [body];

  const created = [];
  try {
    for (const s of list) {
      const { code, zone, type, ratePerHour } = s;
      if (!code?.trim() || !zone?.trim()) {
        return res.status(400).json({ message: 'Slot code and zone are required' });
      }
      if (!['standard', 'bike', 'ev', 'handicap'].includes(type)) {
        return res.status(400).json({ message: 'Slot type must be standard | bike | ev | handicap' });
      }
      const rate = Number(ratePerHour);
      if (!Number.isFinite(rate) || rate < 0) {
        return res.status(400).json({ message: 'Rate per hour must be 0 or more' });
      }
      created.push(
        Slot.create({
          code: String(code).trim().toUpperCase(),
          zone: String(zone).trim().toUpperCase(),
          type,
          ratePerHour: Math.round(rate),
        })
      );
    }
  } catch (e) {
    return res.status(e.status || 500).json({ message: e.message });
  }
  res.status(201).json({ slots: created, message: `${created.length} slot(s) added` });
});

// PUT /api/parking/slots/:id — admin edits
router.put('/slots/:id', authRequired, adminRequired, (req, res) => {
  const slot = Slot.findById(req.params.id);
  if (!slot) return res.status(404).json({ message: 'Slot not found' });

  const patch = {};
  if (req.body.ratePerHour !== undefined) {
    const rate = Number(req.body.ratePerHour);
    if (!Number.isFinite(rate) || rate < 0) {
      return res.status(400).json({ message: 'Rate per hour must be 0 or more' });
    }
    patch.ratePerHour = Math.round(rate);
  }
  if (req.body.maintenance !== undefined) patch.maintenance = Boolean(req.body.maintenance);
  if (req.body.type !== undefined) {
    if (!['standard', 'bike', 'ev', 'handicap'].includes(req.body.type)) {
      return res.status(400).json({ message: 'Invalid slot type' });
    }
    patch.type = req.body.type;
  }

  const updated = Slot.update(slot._id, patch);
  res.json({ slot: updated, message: `Slot ${updated.code} updated` });
});

// DELETE /api/parking/slots/:id — only when nobody is parked/reserved
router.delete('/slots/:id', authRequired, adminRequired, (req, res) => {
  const slot = Slot.findById(req.params.id);
  if (!slot) return res.status(404).json({ message: 'Slot not found' });

  const clash = Booking.active().find((b) => b.slotId === slot._id);
  if (clash) {
    return res.status(409).json({
      message: `Slot ${slot.code} currently has a ${clash.status} booking — release it first`,
    });
  }
  Slot.remove(slot._id);
  res.json({ message: `Slot ${slot.code} deleted` });
});

export default router;
