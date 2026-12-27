.page { min-height: 100vh; padding-top: 74px; }
.container { max-width: 1200px; margin: 0 auto; padding: 30px 5% 60px; }

/* ============ NAVBAR ============ */
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  height: 74px; padding: 0 5%;
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  background: var(--glass);
  backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
}
.nav-logo {
  display: flex; align-items: center; gap: 10px;
  font-weight: 800; font-size: 1.35rem;
}
.nav-logo .logo-icon {
  width: 42px; height: 42px; border-radius: 12px;
  background: linear-gradient(135deg, var(--primary-2), var(--primary));
  color: #fff; display: flex; align-items: center; justify-content: center;
  font-size: 1.15rem; box-shadow: 0 6px 16px -4px var(--primary-glow);
}
.logo-accent { color: var(--primary); }

.nav-menu { display: flex; align-items: center; gap: 4px; }
.nav-menu a {
  padding: 8px 16px; border-radius: 10px;
  font-size: 0.92rem; font-weight: 500; color: var(--muted);
  transition: color var(--t), background var(--t);
}
.nav-menu a:hover { color: var(--primary); background: var(--primary-glow); }
.nav-menu a.active { color: var(--primary); background: var(--primary-glow); font-weight: 600; }

.nav-actions { display: flex; align-items: center; gap: 10px; }
.icon-btn {
  width: 40px; height: 40px; border-radius: 11px;
  display: flex; align-items: center; justify-content: center;
  background: var(--panel-2); color: var(--muted); font-size: 0.95rem;
  border: 1px solid var(--border);
  transition: transform var(--t), color var(--t), border-color var(--t);
}
.icon-btn:hover { color: var(--primary); border-color: var(--primary); transform: translateY(-2px); }

.user-chip {
  display: flex; align-items: center; gap: 9px;
  background: var(--panel-2); border: 1px solid var(--border);
  padding: 5px 8px 5px 6px; border-radius: 12px;
}
.user-chip .avatar {
  width: 32px; height: 32px; border-radius: 9px;
  background: linear-gradient(135deg, var(--primary-2), var(--primary));
  color: #fff; font-weight: 700; font-size: 0.9rem;
  display: flex; align-items: center; justify-content: center;
}
.user-chip .user-name { font-size: 0.88rem; font-weight: 600; max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.user-chip .icon-btn { width: 32px; height: 32px; border: none; background: transparent; }

.menu-toggle { display: none; }
.btn-sm.btn-primary { gap: 8px; }

/* ============ PAGE HEADERS ============ */
.page-head {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;
  margin-bottom: 26px;
}
.page-head h1 { font-size: 1.6rem; font-weight: 800; display: flex; align-items: center; gap: 12px; }
.page-head h1 i { color: var(--primary); font-size: 1.3rem; }
.page-head p { color: var(--muted); font-size: 0.9rem; margin-top: 4px; }
.sub-head { font-size: 1.15rem; font-weight: 700; margin: 26px 0 14px; }

/* ============ STAT CARDS ============ */
.stat-row {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 16px; margin-bottom: 26px;
}
.stat-card {
  display: flex; align-items: center; gap: 14px;
  background: var(--panel); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 18px;
  box-shadow: var(--shadow);
  transition: transform var(--t), box-shadow var(--t);
}
.stat-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
.stat-icon {
  width: 50px; height: 50px; border-radius: 13px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center; font-size: 1.15rem; color: #fff;
}
.accent-blue   .stat-icon { background: linear-gradient(135deg, #3b82f6, #2563eb); }
.accent-green  .stat-icon { background: linear-gradient(135deg, #34d399, #059669); }
.accent-red    .stat-icon { background: linear-gradient(135deg, #f87171, #dc2626); }
.accent-amber  .stat-icon { background: linear-gradient(135deg, #fbbf24, #d97706); }
.accent-purple .stat-icon { background: linear-gradient(135deg, #a78bfa, #7c3aed); }
.accent-cyan   .stat-icon { background: linear-gradient(135deg, #22d3ee, #0891b2); }
.stat-info strong { font-size: 1.55rem; font-weight: 800; line-height: 1.1; display: block; }
.stat-info span { font-size: 0.8rem; color: var(--muted); }

/* ============ PANELS & TABLES ============ */
.panel {
  background: var(--panel); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 22px;
  box-shadow: var(--shadow); margin-bottom: 26px;
}
.panel-head {
  display: flex; align-items: center; justify-content: space-between; gap: 14px;
  margin-bottom: 16px; flex-wrap: wrap;
}
.panel-head h2, .panel-head h3 {
  font-size: 1.05rem; font-weight: 700;
  display: flex; align-items: center; gap: 10px;
}
.panel-head h2 i, .panel-head h3 i { color: var(--primary); }
.live-chip {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 0.72rem; font-weight: 700; letter-spacing: 1px;
  color: var(--ok); background: rgba(16, 185, 129, 0.12);
  padding: 5px 12px; border-radius: 20px;
}

.search-mini {
  display: flex; align-items: center; gap: 8px;
  background: var(--panel-2); border: 1.5px solid var(--border);
  border-radius: 10px; padding: 8px 12px; min-width: 220px;
  transition: border-color var(--t), box-shadow var(--t);
}
.search-mini:focus-within { border-color: var(--primary); box-shadow: 0 0 0 4px var(--primary-glow); }
.search-mini i { color: var(--primary); font-size: 0.85rem; }
.search-mini input { flex: 1; background: none; border: none; outline: none; font-size: 0.88rem; }

.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; min-width: 640px; }
thead { background: var(--panel-2); }
thead th {
  text-align: left; padding: 12px 14px;
  font-size: 0.74rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px;
  color: var(--muted); white-space: nowrap;
}
tbody td { padding: 12px 14px; font-size: 0.9rem; border-top: 1px solid var(--border); white-space: nowrap; }
tbody tr { transition: background var(--t); }
tbody tr:hover { background: var(--panel-2); }
.row-actions { display: flex; gap: 8px; }

/* ============ PARKING MAP ============ */
.parking-map { display: flex; flex-direction: column; gap: 22px; }
.map-skeleton { text-align: center; color: var(--muted); padding: 50px; font-size: 0.95rem; }
.zone-title {
  font-size: 0.92rem; font-weight: 700; color: var(--muted);
  display: flex; align-items: center; gap: 9px; margin-bottom: 12px;
  text-transform: uppercase; letter-spacing: 1px;
}
.zone-title i { color: var(--primary); }
.zone-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
  gap: 12px;
}

/* slot bay card */
.slot-card {
  border-radius: 13px; padding: 12px 8px 10px;
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  border: 1.5px solid var(--border); background: var(--panel);
  min-height: 108px; justify-content: center;
  transition: transform var(--t), box-shadow var(--t), border-color var(--t), background var(--t);
  position: relative;
}
.slot-card.clickable:hover { transform: translateY(-4px) scale(1.03); box-shadow: var(--shadow-lg); }
.slot-code { font-weight: 800; font-size: 0.95rem; letter-spacing: 0.5px; }
.slot-type-icon { font-size: 1.15rem; }
.slot-status {
  font-size: 0.68rem; font-weight: 600;
  display: flex; align-items: center; gap: 5px;
  text-transform: capitalize;
}
.slot-vehicle {
  font-size: 0.66rem; color: #fff; background: rgba(0,0,0,0.25);
  padding: 2px 8px; border-radius: 8px; font-weight: 600;
}

/* status colors */
.slot-card.available { border-color: rgba(16, 185, 129, 0.55); background: rgba(16, 185, 129, 0.09); cursor: pointer; }
.slot-card.available .slot-status { color: var(--ok); }
.slot-card.available .slot-type-icon { color: var(--ok); }
.slot-card.reserved  { border-color: rgba(245, 158, 11, 0.6); background: rgba(245, 158, 11, 0.1); }
.slot-card.reserved  .slot-status, .slot-card.reserved .slot-type-icon { color: var(--warn); }
.slot-card.occupied  { border-color: rgba(239, 68, 68, 0.55); background: rgba(239, 68, 68, 0.1); }
.slot-card.occupied  .slot-status, .slot-card.occupied .slot-type-icon { color: var(--danger); }
.slot-card.maintenance { border-color: var(--border); background: var(--panel-2); opacity: 0.65; }
.slot-card.maintenance .slot-status { color: var(--muted); }
.slot-card:disabled { cursor: not-allowed; }

.map-legend {
  display: flex; flex-wrap: wrap; gap: 18px;
  padding-top: 6px; border-top: 1px dashed var(--border);
}
.legend-item {
  display: flex; align-items: center; gap: 7px;
  font-size: 0.8rem; color: var(--muted);
}
.legend-item i { font-size: 0.55rem; }
.legend-item.available i   { color: var(--ok); }
.legend-item.reserved i    { color: var(--warn); }
.legend-item.occupied i    { color: var(--danger); }
.legend-item.maintenance i { color: var(--muted); }

/* ============ BOOKING CARDS (my bookings) ============ */
.booking-cards {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 18px;
}
.booking-card {
  background: var(--panel); border: 1px solid var(--border);
  border-left: 4px solid var(--muted);
  border-radius: var(--radius); padding: 18px;
  box-shadow: var(--shadow);
  transition: transform var(--t), box-shadow var(--t);
}
.booking-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
.booking-card.reserved { border-left-color: var(--warn); }
.booking-card.active   { border-left-color: #3b82f6; }
.bc-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.bc-slot { font-weight: 800; font-size: 1.05rem; display: flex; align-items: center; gap: 8px; }
.bc-slot i { color: var(--primary); }
.bc-vehicle { font-size: 0.95rem; font-weight: 600; display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
.bc-vehicle i { color: var(--primary); }
.bc-meta {
  display: flex; flex-wrap: wrap; gap: 6px 16px;
  font-size: 0.8rem; color: var(--muted);
  padding-bottom: 12px; margin-bottom: 12px;
  border-bottom: 1px dashed var(--border);
}
.bc-meta i { color: var(--primary); width: 15px; }
.bc-actions { display: flex; flex-wrap: wrap; gap: 8px; }

/* ============ ADMIN ============ */
.add-slot-form {
  display: grid; grid-template-columns: 1.2fr 0.5fr 1.1fr 0.7fr auto;
  gap: 10px; margin-bottom: 18px;
}
.add-slot-form input, .add-slot-form select {
  padding: 10px 12px; border-radius: 10px;
  border: 1.5px solid var(--border); background: var(--panel-2); outline: none;
}
.add-slot-form input:focus, .add-slot-form select:focus {
  border-color: var(--primary); box-shadow: 0 0 0 3px var(--primary-glow);
}

/* revenue bars */
.bars { display: flex; align-items: flex-end; gap: 18px; height: 190px; padding: 10px 6px 0; }
.bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 7px; height: 100%; justify-content: flex-end; }
.bar {
  width: 100%; max-width: 52px; border-radius: 8px 8px 3px 3px;
  background: linear-gradient(180deg, var(--accent), var(--primary));
  box-shadow: 0 6px 14px -4px var(--primary-glow);
  transition: height var(--t);
  min-height: 6px;
}
.bar-val { font-size: 0.72rem; font-weight: 700; color: var(--muted); }
.bar-day { font-size: 0.76rem; color: var(--muted); font-weight: 600; }

.slot-pill {
  font-size: 0.76rem; font-weight: 700; padding: 4px 10px;
  border-radius: 14px; text-transform: capitalize;
}
.slot-pill.available   { background: rgba(16, 185, 129, 0.14); color: var(--ok); }
.slot-pill.reserved    { background: rgba(245, 158, 11, 0.16); color: var(--warn); }
.slot-pill.occupied    { background: rgba(239, 68, 68, 0.14); color: var(--danger); }
.slot-pill.maintenance { background: rgba(100, 116, 139, 0.14); color: var(--muted); }

/* ============ MODAL ============ */
.modal-overlay {
  position: fixed; inset: 0; z-index: 2000;
  background: rgba(8, 12, 24, 0.6);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  display: flex; align-items: center; justify-content: center; padding: 18px;
  animation: fadeIn 0.25s ease;
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

.modal {
  background: var(--panel); border-radius: 20px;
  width: 100%; max-width: 430px; padding: 26px;
  box-shadow: var(--shadow-lg);
  position: relative;
  animation: popIn 0.3s cubic-bezier(0.34, 1.4, 0.64, 1);
}
@keyframes popIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }

.modal-close {
  position: absolute; top: 14px; right: 14px;
  width: 32px; height: 32px; border-radius: 50%;
  background: rgba(239, 68, 68, 0.12); color: var(--danger);
  display: flex; align-items: center; justify-content: center;
  transition: transform var(--t);
}
.modal-close:hover { transform: rotate(90deg); }

.modal-head { display: flex; align-items: center; gap: 14px; margin-bottom: 20px; }
.modal-head h3 { font-size: 1.2rem; font-weight: 800; }
.modal-head p { font-size: 0.83rem; color: var(--muted); }
.modal-icon {
  width: 52px; height: 52px; border-radius: 14px; flex-shrink: 0;
  background: linear-gradient(135deg, var(--primary-2), var(--primary));
  color: #fff; font-size: 1.25rem;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 8px 20px -6px var(--primary-glow);
}

.fee-preview {
  display: flex; justify-content: space-between; align-items: center;
  background: var(--panel-2); border: 1px dashed var(--border);
  border-radius: 12px; padding: 12px 16px; margin: 4px 0 16px;
}
.fee-preview span { font-size: 0.85rem; color: var(--muted); }
.fee-preview strong { font-size: 1.25rem; font-weight: 800; color: var(--primary); }

/* ============ LANDING ============ */
.landing { overflow-x: hidden; }
.hero {
  min-height: calc(100vh - 74px);
  display: flex; align-items: center; justify-content: center;
  text-align: center; padding: 60px 6%;
  position: relative;
  background:
    radial-gradient(circle at 15% 20%, rgba(99, 102, 241, 0.14), transparent 40%),
    radial-gradient(circle at 85% 30%, rgba(6, 182, 212, 0.14), transparent 40%),
    radial-gradient(circle at 50% 90%, rgba(16, 185, 129, 0.1), transparent 45%);
}
.hero-blob {
  position: absolute; border-radius: 50%; filter: blur(70px); opacity: 0.35;
  animation: blobFloat 14s ease-in-out infinite; z-index: 0;
}
.blob-1 { width: 420px; height: 420px; background: var(--primary); top: -120px; left: -120px; }
.blob-2 { width: 380px; height: 380px; background: var(--accent); bottom: -120px; right: -100px; animation-delay: -7s; }
@keyframes blobFloat {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(35px, -25px) scale(1.08); }
}

.hero-float {
  position: absolute; color: var(--primary); opacity: 0.12;
  animation: floatIcon 11s ease-in-out infinite; z-index: 0;
}
.f1 { top: 18%; left: 10%; font-size: 3.2rem; }
.f2 { top: 30%; right: 9%; font-size: 4rem; animation-delay: -3s; }
.f3 { bottom: 22%; left: 16%; font-size: 2.6rem; animation-delay: -6s; }
.f4 { bottom: 30%; right: 18%; font-size: 2.8rem; animation-delay: -9s; }
@keyframes floatIcon {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-26px) rotate(10deg); }
}

.hero-content { position: relative; z-index: 1; max-width: 820px; }
.hero-badge {
  display: inline-flex; align-items: center; gap: 9px;
  background: var(--panel); border: 1px solid var(--border);
  padding: 7px 16px; border-radius: 30px;
  font-size: 0.8rem; font-weight: 500; color: var(--muted);
  box-shadow: var(--shadow); margin-bottom: 22px;
}
.hero h1 {
  font-size: clamp(2.1rem, 5vw, 3.4rem); font-weight: 800;
  line-height: 1.15; margin-bottom: 18px;
}
.grad-text {
  background: linear-gradient(120deg, var(--primary-2), var(--accent));
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.hero-sub { color: var(--muted); font-size: 1.05rem; max-width: 640px; margin: 0 auto 30px; }
.hero-cta { display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; margin-bottom: 44px; }

.hero-stats {
  display: flex; justify-content: center; flex-wrap: wrap; gap: 40px;
}
.hero-stats > div { text-align: center; }
.hero-stats strong { font-size: 1.9rem; font-weight: 800; display: block; }
.hero-stats span { font-size: 0.8rem; color: var(--muted); }

.landing-section { padding: 80px 6%; max-width: 1150px; margin: 0 auto; }
.landing-section.alt {
  background: var(--panel-2); max-width: none;
  border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
}
.landing-section.alt > * { max-width: 1150px; margin-left: auto; margin-right: auto; }
.section-title { text-align: center; font-size: clamp(1.5rem, 3vw, 2.2rem); font-weight: 800; margin-bottom: 10px; }
.section-sub { text-align: center; color: var(--muted); margin-bottom: 44px; font-size: 0.95rem; }

.feature-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;
}
.feature-card {
  background: var(--panel); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 26px;
  box-shadow: var(--shadow);
  transition: transform var(--t), box-shadow var(--t);
}
.feature-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
.feature-card i {
  width: 52px; height: 52px; border-radius: 14px;
  background: linear-gradient(135deg, var(--primary-2), var(--primary));
  color: #fff; font-size: 1.25rem;
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 16px; box-shadow: 0 8px 18px -6px var(--primary-glow);
}
.feature-card h3 { font-size: 1.05rem; font-weight: 700; margin-bottom: 8px; }
.feature-card p { font-size: 0.88rem; color: var(--muted); }

.steps {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px; margin-bottom: 40px;
}
.step-card {
  position: relative; text-align: center;
  background: var(--panel); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 34px 22px 26px;
  box-shadow: var(--shadow);
  transition: transform var(--t);
}
.step-card:hover { transform: translateY(-6px); }
.step-num {
  position: absolute; top: -16px; left: 50%; transform: translateX(-50%);
  width: 34px; height: 34px; border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-2), var(--primary));
  color: #fff; font-weight: 800; font-size: 0.95rem;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 6px 14px -4px var(--primary-glow);
}
.step-card i { font-size: 1.7rem; color: var(--primary); margin-bottom: 12px; }
.step-card h3 { font-size: 1rem; font-weight: 700; margin-bottom: 6px; }
.step-card p { font-size: 0.85rem; color: var(--muted); }
.center-cta { text-align: center; }

.landing-footer {
  text-align: center; padding: 40px 6% 46px;
  border-top: 1px solid var(--border);
  color: var(--muted); font-size: 0.85rem;
}
.footer-logo { justify-content: center; margin-bottom: 12px; font-size: 1.2rem; }
.footer-creds { margin-top: 8px; }
.footer-creds code {
  background: var(--panel-2); border: 1px solid var(--border);
  padding: 2px 8px; border-radius: 6px; font-size: 0.8rem;
}

/* ============ AUTH PAGES ============ */
.auth-page {
  min-height: calc(100vh - 74px);
  display: flex; align-items: center; justify-content: center; padding: 40px 5%;
  background:
    radial-gradient(circle at 20% 15%, var(--primary-glow), transparent 40%),
    radial-gradient(circle at 80% 85%, rgba(6, 182, 212, 0.12), transparent 40%);
}
.auth-card {
  width: 100%; max-width: 420px;
  background: var(--glass); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--border); border-radius: 22px;
  padding: 34px 30px; box-shadow: var(--shadow-lg);
  text-align: center;
}
.auth-icon {
  width: 64px; height: 64px; border-radius: 18px; margin: 0 auto 16px;
  background: linear-gradient(135deg, var(--primary-2), var(--primary));
  color: #fff; font-size: 1.5rem;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 10px 24px -6px var(--primary-glow);
}
.auth-card h2 { font-size: 1.45rem; font-weight: 800; }
.auth-card > p { color: var(--muted); font-size: 0.9rem; margin-bottom: 24px; }
.auth-card form { text-align: left; }
.auth-alt { margin-top: 18px; font-size: 0.88rem; color: var(--muted); }
.auth-alt a { color: var(--primary); font-weight: 700; }

.demo-box {
  display: flex; align-items: center; justify-content: center; gap: 10px; flex-wrap: wrap;
  margin-top: 18px; padding-top: 16px; border-top: 1px dashed var(--border);
  font-size: 0.8rem; color: var(--muted);
}

/* ============ RESPONSIVE ============ */
@media (max-width: 900px) {
  .add-slot-form { grid-template-columns: 1fr 1fr; }
  .add-slot-form .btn { grid-column: 1 / -1; }
}

@media (max-width: 768px) {
  .nav-menu {
    position: fixed; top: 74px; left: 0; right: 0;
    flex-direction: column; align-items: stretch; gap: 4px;
    background: var(--glass); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
    padding: 16px; border-bottom: 1px solid var(--border);
    box-shadow: var(--shadow-lg);
    transform: translateY(-130%); visibility: hidden;
    transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.35s;
  }
  .nav-menu.open { transform: translateY(0); visibility: visible; }
  .nav-menu a { padding: 12px 16px; }
  .menu-toggle { display: flex; }
  .user-chip .user-name { display: none; }

  .page-head { flex-direction: column; }
  .stat-row { grid-template-columns: repeat(2, 1fr); }
  .bars { gap: 10px; }
  .booking-cards { grid-template-columns: 1fr; }
}

@media (max-width: 480px) {
  .stat-row { grid-template-columns: 1fr 1fr; gap: 10px; }
  .stat-card { padding: 13px; }
  .stat-icon { width: 42px; height: 42px; }
  .stat-info strong { font-size: 1.25rem; }
  .zone-grid { grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 9px; }
  .hero-cta .btn { width: 100%; }
  .search-mini { min-width: 0; width: 100%; }
}
