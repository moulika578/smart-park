import { useCallback, useEffect, useState } from 'react';
import { api, money, timeFmt } from '../api/apiClient.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import StatCard from '../components/StatCard.jsx';

const STATUS_CLASS = {
  reserved: 'st-amber',
  active: 'st-blue',
  completed: 'st-green',
  cancelled: 'st-gray',
  expired: 'st-red',
};

const TYPE_ICON = {
  standard: 'fa-car',
  bike: 'fa-motorcycle',
  ev: 'fa-charging-station',
  handicap: 'fa-wheelchair',
};

export default function AdminPanel() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [dash, setDash] = useState(null);
  const [slots, setSlots] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState('');
  const [newSlot, setNewSlot] = useState({ code: '', zone: 'A', type: 'standard', ratePerHour: 20 });

  const load = useCallback(async () => {
    try {
      const [d, s, b] = await Promise.all([
        api('/dashboard'),
        api('/parking/slots'),
        api(`/bookings${search ? `?search=${encodeURIComponent(search)}` : ''}`),
      ]);
      setDash(d);
      setSlots(s.slots);
      setBookings(b.bookings);
    } catch (err) {
      showToast('error', 'Load failed', err.message);
    }
  }, [search, showToast]);

  useEffect(() => {
    load();
  }, [load]);

  /* ---- slot management ---- */
  const addSlot = async (e) => {
    e.preventDefault();
    try {
      const data = await api('/parking/slots', { method: 'POST', body: newSlot });
      showToast('success', 'Slot added', data.message);
      setNewSlot({ code: '', zone: newSlot.zone, type: newSlot.type, ratePerHour: newSlot.ratePerHour });
      load();
    } catch (err) {
      showToast('error', 'Could not add slot', err.message);
    }
  };

  const toggleMaintenance = async (slot) => {
    try {
      await api(`/parking/slots/${slot._id}`, {
        method: 'PUT',
        body: { maintenance: !slot.maintenance },
      });
      showToast(
        'info',
        'Slot updated',
        `${slot.code} is now ${!slot.maintenance ? 'UNDER maintenance' : 'back in service'}`
      );
      load();
    } catch (err) {
      showToast('error', 'Update failed', err.message);
    }
  };

  const deleteSlot = async (slot) => {
    if (!window.confirm(`Delete slot ${slot.code} permanently?`)) return;
    try {
      await api(`/parking/slots/${slot._id}`, { method: 'DELETE' });
      showToast('success', 'Slot deleted', `${slot.code} removed from the lot`);
      load();
    } catch (err) {
      showToast('error', 'Delete failed', err.message);
    }
  };

  const maxRevenue = Math.max(1, ...(dash?.admin?.revenue7days || []).map((d) => d.revenue));

  return (
    <div className="container">
      <div className="page-head">
        <div>
          <h1><i className="fas fa-user-gear" /> Admin Panel</h1>
          <p>Logged in as {user?.name} — full lot control & analytics</p>
        </div>
        <button className="btn btn-ghost" onClick={load}>
          <i className="fas fa-rotate" /> Refresh
        </button>
      </div>

      {/* ---------- KPI CARDS ---------- */}
      {dash?.admin && (
        <div className="stat-row">
          <StatCard icon="fa-money-bill-wave" label="Total Revenue" value={dash.admin.totalRevenue} prefix="₹" accent="green" />
          <StatCard icon="fa-calendar-day" label="Revenue Today" value={dash.admin.revenueToday} prefix="₹" accent="cyan" />
          <StatCard icon="fa-receipt" label="Total Bookings" value={dash.admin.totalBookings} accent="blue" />
          <StatCard icon="fa-users" label="Registered Users" value={dash.admin.registeredUsers} accent="purple" />
          <StatCard icon="fa-car-on" label="Cars In Lot Now" value={dash.slots.occupied} accent="red" />
        </div>
      )}

      {/* ---------- REVENUE CHART ---------- */}
      {dash?.admin && (
        <div className="panel">
          <div className="panel-head">
            <h2><i className="fas fa-chart-column" /> Revenue — Last 7 Days</h2>
          </div>
          <div className="bars">
            {dash.admin.revenue7days.map((d) => (
              <div className="bar-col" key={d.day}>
                <span className="bar-val">{money(d.revenue)}</span>
                <div
                  className="bar"
                  style={{ height: `${Math.max(6, (d.revenue / maxRevenue) * 140)}px` }}
                />
                <span className="bar-day">{d.day}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------- SLOT MANAGER ---------- */}
      <div className="panel">
        <div className="panel-head">
          <h2><i className="fas fa-square-parking" /> Slot Manager ({slots.length} bays)</h2>
        </div>

        {/* add-slot mini form */}
        <form className="add-slot-form" onSubmit={addSlot}>
          <input
            type="text"
            placeholder="Code (E-01)"
            value={newSlot.code}
            onChange={(e) => setNewSlot((s) => ({ ...s, code: e.target.value.toUpperCase() }))}
            required
          />
          <input
            type="text"
            placeholder="Zone"
            value={newSlot.zone}
            onChange={(e) => setNewSlot((s) => ({ ...s, zone: e.target.value.toUpperCase() }))}
            maxLength={1}
            required
          />
          <select
            value={newSlot.type}
            onChange={(e) => setNewSlot((s) => ({ ...s, type: e.target.value }))}
          >
            <option value="standard">Standard (Car)</option>
            <option value="bike">Bike</option>
            <option value="ev">EV Charging</option>
            <option value="handicap">Accessible</option>
          </select>
          <input
            type="number"
            min="0"
            placeholder="₹/hour"
            value={newSlot.ratePerHour}
            onChange={(e) => setNewSlot((s) => ({ ...s, ratePerHour: Number(e.target.value) }))}
            required
          />
          <button className="btn btn-primary btn-sm" type="submit">
            <i className="fas fa-plus" /> Add Slot
          </button>
        </form>

        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Code</th><th>Zone</th><th>Type</th><th>Rate/hr</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {slots.map((s) => (
                <tr key={s._id}>
                  <td><strong>{s.code}</strong></td>
                  <td>{s.zone}</td>
                  <td><i className={`fas ${TYPE_ICON[s.type]}`} /> {s.type}</td>
                  <td>{money(s.ratePerHour)}</td>
                  <td>
                    <span className={`slot-pill ${s.status}`}>
                      {s.booking ? s.booking.vehicleNumber : s.status}
                    </span>
                  </td>
                  <td className="row-actions">
                    <button
                      className={`btn btn-sm ${s.maintenance ? 'btn-primary' : 'btn-ghost'}`}
                      onClick={() => toggleMaintenance(s)}
                    >
                      <i className={`fas ${s.maintenance ? 'fa-play' : 'fa-screwdriver-wrench'}`} />
                      {s.maintenance ? ' Restore' : ' Maintain'}
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => deleteSlot(s)}>
                      <i className="fas fa-trash" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ---------- ALL BOOKINGS ---------- */}
      <div className="panel">
        <div className="panel-head">
          <h2><i className="fas fa-list-check" /> All Bookings ({bookings.length})</h2>
          <div className="search-mini">
            <i className="fas fa-search" />
            <input
              type="text"
              placeholder="Vehicle / slot / user…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Driver</th><th>Vehicle</th><th>Slot</th><th>Booked</th>
                <th>Status</th><th>Fee</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr><td colSpan={6} className="empty-note">No bookings found</td></tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b._id}>
                    <td>
                      <strong>{b.userName}</strong><br />
                      <small>{b.userEmail}</small>
                    </td>
                    <td>{b.vehicleNumber}</td>
                    <td><strong>{b.slotCode}</strong></td>
                    <td>{timeFmt(b.bookedAt)}</td>
                    <td><span className={`badge ${STATUS_CLASS[b.status]}`}>{b.status}</span></td>
                    <td>
                      <strong>{b.finalFee ? money(b.finalFee) : money(b.expectedFee)}</strong>
                      <small className="muted">{b.finalFee ? ' paid' : ' est.'}</small>
                    </td>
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