// Shared formatting + the single source of truth for what "Critical" vs "Low"
// looks like across the ring, map, board and chips. Risk thresholds mirror
// RISK_LEVEL_THRESHOLDS in api/main.py exactly.

export function riskLevel(score) {
  if (score >= 0.8) return "Critical";
  if (score >= 0.6) return "High";
  if (score >= 0.35) return "Medium";
  return "Low";
}

// neon HUD risk palette — luminous, still legible on deep-space glass
export function riskColor(score) {
  if (score >= 0.8) return "#ff3b52";
  if (score >= 0.6) return "#ff8a3d";
  if (score >= 0.35) return "#ffd23d";
  return "#22e6a0";
}

export function riskClass(score) {
  if (score >= 0.8) return "crit";
  if (score >= 0.6) return "high";
  if (score >= 0.35) return "med";
  return "safe";
}

export function nodeColor(type) {
  switch (type) {
    case "supplier": return "#5ea6ff";
    case "export_port": return "#2ff0ff";
    case "import_port": return "#c07bff";
    case "refinery": return "#22e6a0";
    case "chokepoint": return "#ff3b52";
    default: return "#587c95";
  }
}

export function fmt(n, digits = 1) {
  if (n === null || n === undefined || Number.isNaN(n)) return "—";
  return Number(n).toLocaleString(undefined, { maximumFractionDigits: digits, minimumFractionDigits: digits });
}

export function fmtInt(n) { return fmt(n, 0); }
export function fmtPct(frac, digits = 1) { return `${fmt(frac * 100, digits)}%`; }

// Plain-English verdict for a non-expert: turns a 0..1 risk score into a
// clear "is this route good or not" answer with a recommended action.
export function verdict(score) {
  if (score == null) {
    return {
      tone: "idle", emoji: "🧭", headline: "Ready when you are",
      plain: "Pick your destination and shipping route above, then press “Check risk now”.",
      action: null, cls: "",
    };
  }
  if (score >= 0.8) return {
    tone: "crit", emoji: "🔴", headline: "Don’t use this route — reroute now",
    plain: "There is a very high chance shipments on this route get disrupted soon.",
    action: "Move cargo to the recommended backup route below.", cls: "crit",
  };
  if (score >= 0.6) return {
    tone: "high", emoji: "🟠", headline: "This route is risky",
    plain: "Disruption on this route is likely. A backup route is recommended.",
    action: "Line up the recommended reroute before prices jump.", cls: "high",
  };
  if (score >= 0.35) return {
    tone: "med", emoji: "🟡", headline: "Usable, but keep an eye on it",
    plain: "There’s moderate risk. The route works for now but could worsen.",
    action: "Check back regularly and have a backup ready.", cls: "med",
  };
  return {
    tone: "safe", emoji: "✅", headline: "This route looks safe",
    plain: "No major threats on this route right now — shipments should flow normally.",
    action: "No action needed. Keep monitoring as usual.", cls: "safe",
  };
}
