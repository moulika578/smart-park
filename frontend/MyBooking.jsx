import { useCallback, useEffect, useState } from 'react';
import { api, money, timeFmt } from '../api/apiClient.js';
import { useToast } from '../context/ToastContext.jsx';

const STATUS_CLASS = {
  reserved: 'st-amber',
  active: 'st-blue',
  completed: 'st-green',
  cancelled: 'st-gray',
  expired: 'st-red',
};

export default function MyBookings() {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await api('/bookings/mine');
      setBookings(data.bookings);
    } catch (err) {
      showToast('error', 'Could not load bookings', err.message);
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    load();
  }, [load]);

  /** generic action caller: POST /bookings/:id/<action> */
  const act = async (booking, action, confirmText = null) => {
    if (confirmText && !window.confirm(confirmText)) return;
    try {
      const data = await api(`/bookings/${booking._id}/${action}`, { method: 'POST' });
      showToast('success', action.replace(/^\w/, (c) => c.toUpperCase()), data.message);
      load();
    } catch (err) {
      showToast('error', 'Action failed', err.message);
    }
  };

  const extend = async (booking, hours) => {
    try {
      const data = await api(`/bookings/${booking._id}/extend`, {
        method: 'POST',
        body: { hours },
      });
      showToast('success', 'Extended', data.message);
      load();
    } catch (err) {
      showToast('error', 'Extend failed', err.message);
    }
  };

  // active = reserved or active; rest goes to history
  const active = bookings.filter((b) => ['reserved', 'active'].includes(b.status));
  const history = bookings
    .filter((b) => !['reserved', 'active'].includes(b.status))
    .filter((b) =>
      [b.vehicleNumber, b.slotCode].some((v) =>
        String(v || '').toLowerCase().includes(search.toLowerCase())
      )
    );

  return (
    <div className="container">
      <div className="page-head">
        <div>
          <h1><i className="fas fa-receipt" /> My Bookings</h1>
          <p>Manage your active parking sessions and view history</p>
        </div>
        <button className="btn btn-ghost" onClick={load}>
          <i className="fas fa-rotate" /> Refresh
        </button>
      </div>

      {/* ---------- ACTIVE BOOKINGS ---------- */}
      <h2 className="sub-head">Active Sessions</h2>
      {loading ? (
        <p className="empty-note"><i className="fas fa-circle-notch fa-spin" /> Loading…</p>
      ) : active.length === 0 ? (
        <p className="empty-note">
          <i className="fas fa-inbox" /> No active bookings — grab a bay from the{' '}
          <a href="/dashboard">Dashboard</a>.
        </p>
      ) : (
        <div className="booking-cards">
          {active.map((b) => (
            <div className={`booking-card ${b.status}`} key={b._id}>
              <div className="bc-top">
                <span className="bc-slot"><i className="fas fa-square-parking" /> {b.slotCode}</span>
                <span className={`badge ${STATUS_CLASS[b.status]}`}>{b.status}</span>
              </div>
              <div className="bc-vehicle"><i className="fas fa-car" /> {b.vehicleNumber}</div>
              <div className="bc-meta">
                <span><i className="fas fa-calendar" /> Booked {timeFmt(b.bookedAt)}</span>
                {b.checkinAt && <span><i className="fas fa-door-open" /> In {timeFmt(b.checkinAt)}</span>}
                <span><i className="fas fa-hourglass" /> {b.hours} hr plan</span>
                <span><i className="fas fa-indian-rupee-sign" /> Est. {money(b.expectedFee)}</span>
              </div>
              <div className="bc-actions">
                {b.status === 'reserved' && (
                  <>
                    <button className="btn btn-primary btn-sm" onClick={() => act(b, 'checkin')}>
                      <i className="fas fa-door-open" /> Check In
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => act(b, 'cancel', `Cancel booking on ${b.slotCode}?`)}>
                      <i className="fas fa-xmark" /> Cancel
                    </button>
                  </>
                )}
                {b.status === 'active' && (
                  <button className="btn btn-danger btn-sm" onClick={() => act(b, 'checkout')}>
                    <i className="fas fa-door-closed" /> Check Out
                  </button>
                )}
                <button className="btn btn-ghost btn-sm" onClick={() => extend(b, 1)}>
                  <i className="fas fa-plus" /> 1h
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => extend(b, 3)}>
                  <i className="fas fa-plus" /> 3h
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ---------- HISTORY ---------- */}
      <h2 className="sub-head">History</h2>
      <div className="panel">
        <div className="panel-head">
          <h3><i className="fas fa-clock-rotate-left" /> Past Bookings</h3>
          <div className="search-mini">
            <i className="fas fa-search" />
            <input
              type="text"
              placeholder="Search vehicle / slot…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Slot</th><th>Vehicle</th><th>Booked</th><th>Status</th>
                <th>Duration</th><th>Fee</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr><td colSpan={6} className="empty-note">No history yet</td></tr>
              ) : (
                history.map((b) => (
                  <tr key={b._id}>
                    <td><strong>{b.slotCode}</strong></td>
                    <td>{b.vehicleNumber}</td>
                    <td>{timeFmt(b.bookedAt)}</td>
                    <td><span className={`badge ${STATUS_CLASS[b.status]}`}>{b.status}</span></td>
                    <td>{b.duration ? `${b.duration} hr` : '—'}</td>
                    <td><strong>{b.finalFee ? money(b.finalFee) : '₹0'}</strong></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
