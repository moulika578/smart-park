import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/apiClient.js';
import StatCard from '../components/StatCard.jsx';
import ParkingMap from '../components/ParkingMap.jsx';
import BookingModal from '../components/BookingModal.jsx';

export default function Dashboard() {
  const [slots, setSlots] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null); // slot chosen for booking

  const load = useCallback(async () => {
    try {
      const data = await api('/parking/slots');
      setSlots(data.slots);
      setSummary(data.summary);
    } catch {
      /* network hiccup — next poll will retry */
    } finally {
      setLoading(false);
    }
  }, []);

  // initial load + live polling every 8s
  useEffect(() => {
    load();
    const timer = setInterval(load, 8000);
    return () => clearInterval(timer);
  }, [load]);

  const booked = () => load(); // refresh map after a successful booking

  return (
    <div className="container">
      <div className="page-head">
        <div>
          <h1><i className="fas fa-gauge-high" /> Live Parking Dashboard</h1>
          <p>Tap any green bay to reserve it — updates automatically every 8s</p>
        </div>
        <button className="btn btn-ghost" onClick={load}>
          <i className={`fas fa-rotate ${loading ? 'fa-spin' : ''}`} /> Refresh
        </button>
      </div>

      {/* ---- stat cards ---- */}
      {summary && (
        <div className="stat-row">
          <StatCard icon="fa-square-parking" label="Total Bays" value={summary.total} accent="blue" />
          <StatCard icon="fa-circle-check" label="Available" value={summary.available} accent="green" />
          <StatCard icon="fa-lock" label="Occupied" value={summary.occupied} accent="red" />
          <StatCard icon="fa-clock" label="Reserved" value={summary.reserved} accent="amber" />
          <StatCard icon="fa-screwdriver-wrench" label="Maintenance" value={summary.maintenance} accent="purple" />
          <StatCard
            icon="fa-chart-pie"
            label="Occupancy"
            value={
              summary.total
                ? Math.round(((summary.occupied + summary.reserved) / summary.total) * 100)
                : 0
            }
            prefix=""
            accent="cyan"
          />
        </div>
      )}

      {/* ---- live lot map ---- */}
      <div className="panel">
        <div className="panel-head">
          <h2><i className="fas fa-map" /> Parking Lot Map</h2>
          <span className="live-chip"><span className="pulse-dot" /> LIVE</span>
        </div>
        <ParkingMap slots={slots} loading={loading} onSelect={setSelected} />
      </div>

      {/* ---- booking modal ---- */}
      {selected && (
        <BookingModal slot={selected} onClose={() => setSelected(null)} onBooked={booked} />
      )}
    </div>
  );
}