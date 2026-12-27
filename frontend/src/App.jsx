import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { api } from "./apiClient.js";
import { useAuth } from "./authContext.jsx";
import { LoginChooser, LoginPage } from "./LoginPages.jsx";

const TYPE_ICON = { standard: "🚗", bike: "🏍️", ev: "🔌", handicap: "♿" };
const DEFAULT_RATES = { standard: 20, bike: 10, ev: 35, handicap: 15 };

const CSS = `
.pk-page { --bg:#f4f6fb; --card:#fff; --text:#172033; --line:#e3e7ef;
  color-scheme:light; min-height:100vh; width:100%; box-sizing:border-box;
  padding:24px 16px; background:var(--bg); color:var(--text); text-align:left; }
.pk-page.pk-dark { --bg:#121620; --card:#1c2230; --text:#f1f3f8; --line:#2e3648; color-scheme:dark; }
.pk-page * { box-sizing:border-box; }
.pk-container { max-width:1100px; margin:0 auto; }
.pk-header { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px; margin-bottom:20px; }
.pk-page .pk-header h1 { margin:0; font-size:28px; font-weight:700; color:var(--text); }
.pk-actions { display:flex; flex-wrap:wrap; gap:8px; }
.pk-page button { padding:8px 16px; border:1px solid var(--line); border-radius:8px;
  background:var(--card); color:var(--text); font-size:14px; font-weight:600; cursor:pointer; }
.pk-page button.pk-primary { background:#2563eb; border-color:#2563eb; color:#fff; }
.pk-page button:disabled { background:#98a2b3; border-color:#98a2b3; cursor:not-allowed; }
.pk-panel, .pk-filters { background:var(--card); border:1px solid var(--line); border-radius:12px; padding:16px; margin-bottom:16px; }
.pk-summary { display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; margin-bottom:10px; }
.pk-bar { height:10px; background:var(--line); border-radius:10px; overflow:hidden; }
.pk-fill { height:100%; transition:width .5s; }
.pk-filters { display:flex; flex-wrap:wrap; align-items:center; gap:12px; }
.pk-page input:not([type="checkbox"]), .pk-page select { padding:9px 12px; border:1px solid var(--line);
  border-radius:8px; background:var(--card); color:var(--text); font-size:14px; }
.pk-filters label { display:flex; align-items:center; gap:6px; margin:0; }
.pk-msg { color:#16a34a; font-weight:600; }
.pk-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(160px,1fr)); gap:14px; }
.pk-slot { display:flex; flex-direction:column; align-items:center; padding:16px;
  border-radius:12px; color:#172033; text-align:center; }
.pk-page .pk-slot h3 { margin:6px 0 0; font-size:20px; font-weight:700; color:#172033; }
.pk-slot p { margin:2px 0; font-size:14px; text-transform:capitalize; }
.pk-page .pk-slot button { width:100%; margin-top:10px; }
.pk-icon { font-size:32px; }
.pk-standard { background:#dcfce7; }
.pk-bike { background:#dbeafe; }
.pk-ev { background:#ede9fe; }
.pk-handicap { background:#ffedd5; }
.pk-busy { background:#fee2e2; }
`;

function ParkingDashboard() {
  const { user, isAdmin, logout } = useAuth();
  const [slots, setSlots] = useState([]);
  const [msg, setMsg] = useState("");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [onlyFree, setOnlyFree] = useState(false);
  const [dark, setDark] = useState(false);

  const loadSlots = async () => {
    try {
      const data = await api("/parking/slots");
      setSlots(data.slots);
    } catch (error) {
      setMsg(error.message);
    }
  };

  const addSlot = async () => {
    const code = prompt("Slot code (A-01)");
    if (!code) return;
    const zone = prompt("Zone", code.split("-")[0]);
    if (!zone) return;
    const type = prompt("Type: standard / bike / ev / handicap", "standard");
    if (!type) return;
    const ratePerHour = prompt("Rate per hour", String(DEFAULT_RATES[type] ?? 20));
    if (ratePerHour === null) return;

    try {
      const data = await api("/parking/slots", {
        method: "POST",
        body: { code, zone, type, ratePerHour: Number(ratePerHour) },
      });
      setMsg(data.message);
      await loadSlots();
    } catch (error) {
      setMsg(error.message);
    }
  };

  const book = async (slotId) => {
    const vehicleNumber = prompt("Vehicle number");
    if (!vehicleNumber) return;
    const hours = prompt("Duration in hours (1-12)", "1");
    if (hours === null) return;

    try {
      const data = await api("/bookings", {
        method: "POST",
        body: { slotId, vehicleNumber, hours: Number(hours) },
      });
      setMsg(data.message);
      await loadSlots();
    } catch (error) {
      setMsg(error.message);
    }
  };

  useEffect(() => {
    if (!user) return undefined;

    let active = true;
    const fetchSlots = async () => {
      try {
        const data = await api("/parking/slots");
        if (active) setSlots(data.slots);
      } catch (error) {
        if (active) setMsg(error.message);
      }
    };

    fetchSlots();
    const timer = setInterval(fetchSlots, 10000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [user]);

  const total = slots.length;
  const free = slots.filter((slot) => slot.status === "available").length;
  const percent = total ? Math.round((free / total) * 100) : 0;
  const barColor = percent > 50 ? "#16a34a" : percent > 20 ? "#f59e0b" : "#dc2626";
  const shown = slots.filter((slot) =>
    slot.code.toLowerCase().includes(search.toLowerCase()) &&
    (typeFilter === "all" || slot.type === typeFilter) &&
    (!onlyFree || slot.status === "available")
  );

  return (
    <div className={`pk-page ${dark ? "pk-dark" : ""}`}>
      <style>{CSS}</style>
      <div className="pk-container">
        <header className="pk-header">
          <h1>Smart Parking System</h1>
          <div className="pk-actions">
            {isAdmin && <button className="pk-primary" onClick={addSlot}>+ Add Slot</button>}
            <button onClick={() => setDark(!dark)}>{dark ? "Light" : "Dark"} mode</button>
            <button onClick={logout}>Logout</button>
          </div>
        </header>

        <section className="pk-panel">
          <div className="pk-summary">
            <strong>{free} of {total} slots free</strong>
            <small>Auto refresh every 10 sec</small>
          </div>
          <div className="pk-bar">
            <div className="pk-fill" style={{ width: `${percent}%`, background: barColor }} />
          </div>
        </section>

        <div className="pk-filters">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search slot (A-01)" />
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="all">All types</option>
            <option value="standard">Standard</option>
            <option value="bike">Bike</option>
            <option value="ev">EV</option>
            <option value="handicap">Accessible</option>
          </select>
          <label>
            <input type="checkbox" checked={onlyFree} onChange={(e) => setOnlyFree(e.target.checked)} />
            Available only
          </label>
        </div>

        {msg && <p className="pk-msg">{msg}</p>}

        <div className="pk-grid">
          {shown.map((slot) => {
            const available = slot.status === "available";
            return (
              <div key={slot._id} className={`pk-slot ${available ? `pk-${slot.type}` : "pk-busy"}`}>
                <div className="pk-icon">{TYPE_ICON[slot.type] || "🚗"}</div>
                <h3>{slot.code}</h3>
                <p>{slot.type}</p>
                <p><b>{slot.status}</b></p>
                <p>Rs {slot.ratePerHour}/hour</p>
                <button className="pk-primary" disabled={!available} onClick={() => book(slot._id)}>
                  {available ? "Book" : "Not available"}
                </button>
              </div>
            );
          })}
        </div>
        {shown.length === 0 && <p>No slots found</p>}
      </div>
    </div>
  );
}

export default function App() {
  const { user } = useAuth();

  if (user) return <ParkingDashboard />;

  return (
    <Routes>
      <Route path="/login" element={<LoginChooser />} />
      <Route path="/login/user" element={<LoginPage role="user" />} />
      <Route path="/login/admin" element={<LoginPage role="admin" />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}