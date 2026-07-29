import { useEffect, useState } from "react";
import { Radio, Zap, HelpCircle } from "lucide-react";
import ModeToggle from "./ModeToggle";
import { CORRIDORS, REFINERIES } from "../demoFixtures";

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const time = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false });
  const day = now.toLocaleDateString("en-GB", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short" });
  return (
    <div className="meta-block">
      <span className="k">{day} · IST</span>
      <span className="v">{time}</span>
    </div>
  );
}

function SentinelMark() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 2 4 5v6c0 5 3.4 8.5 8 11 4.6-2.5 8-6 8-11V5l-8-3Z" />
      <circle cx="12" cy="10.5" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function TopBar({
  threatScore, corridor, refinery, onCorridorChange, onRefineryChange,
  onInject, onRunLive, loading, mode, onModeChange, onHelp,
}) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark"><SentinelMark /></span>
        <div>
          <div className="brand-name">PRAHARI</div>
          <div className="brand-sub">Is your oil shipping route safe?</div>
        </div>
      </div>

      {mode && <ModeToggle mode={mode} onChange={onModeChange} />}

      <div className="topbar-spacer" />

      <div className="topbar-meta">
        <div className="meta-block">
          <span className="k"><span className="dot live" style={{ display: "inline-block", marginRight: 6 }} />Status</span>
          <span className="v" style={{ fontSize: 13 }}>OPERATIONAL</span>
        </div>
        <Clock />
      </div>

      <div className="topbar-actions">
        <label className="select-wrap" title="Which sea route the oil ships travel through">
          <span className="select-tag">Shipping route</span>
          <select className="select" value={corridor} onChange={(e) => onCorridorChange(e.target.value)} aria-label="Shipping route">
            {CORRIDORS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label className="select-wrap" title="Where the oil is headed to be processed">
          <span className="select-tag">Destination</span>
          <select className="select" value={refinery} onChange={(e) => onRefineryChange(e.target.value)} aria-label="Destination refinery">
            {REFINERIES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>

        <button className="btn primary" onClick={onRunLive} disabled={loading}
          title="Check this route right now using live ship, conflict and price data">
          <Radio size={15} /> {loading ? "Checking…" : "Check risk now"}
        </button>
        <button className="btn ghost" onClick={onInject} disabled={loading}
          title="See what would happen in a sudden crisis on this route (demo — no live data needed)">
          <Zap size={15} /> Try a what-if
        </button>

        <button className="btn icon-btn" onClick={onHelp} title="How does this work?" aria-label="Help">
          <HelpCircle size={16} />
        </button>
      </div>
    </header>
  );
}
