import { motion } from "framer-motion";
import { FileText, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";
import { riskClass, riskColor, verdict } from "../utils";

// The decision line — now led by a PLAIN-ENGLISH verdict so a non-expert can
// read the answer at a glance ("This route looks safe" / "Reroute now"). The
// original grounded analyst brief is kept underneath as the detailed "why".
export default function DecisionBanner({ result }) {
  if (!result) {
    const v = verdict(null);
    return (
      <div className="decision empty">
        <div className="verdict">
          <span className="verdict-emoji">{v.emoji}</span>
          <div className="verdict-body">
            <div className="verdict-headline">Your route’s answer shows up here</div>
            <div className="verdict-plain">
              Pick a destination and route above, then press <b>“Check risk now”</b>. You’ll get a
              plain answer here — is this route safe, or should you reroute?
            </div>
          </div>
        </div>
      </div>
    );
  }

  const text = result.analyst_brief || result.summary;
  const isLLM = result.brief_source === "llm";
  const score = result.risk_score ?? 0;
  const v = verdict(score);
  const color = riskColor(score);

  return (
    <motion.div
      className="decision"
      style={{ borderLeftColor: color }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="verdict">
        <span className="verdict-emoji">{v.emoji}</span>
        <div className="verdict-body">
          <div className={`verdict-headline ${v.cls}`} style={{ color }}>{v.headline}</div>
          <div className="verdict-plain">{v.plain}</div>
          {v.action && (
            <div className="verdict-action"><ArrowRight size={13} style={{ color }} /> {v.action}</div>
          )}
        </div>
        <span className={`chip ${riskClass(score)} mono verdict-chip`}>{result.risk_level || "Low"} risk</span>
      </div>

      <details className="decision-details">
        <summary>
          <FileText size={12} /> Full analyst detail
          <span
            className={`decision-src ${isLLM ? "ai" : ""}`}
            title={isLLM
              ? "Written by an AI from the computed figures; every number machine-verified before display."
              : "Deterministic template filled from the computed figures — the LLM-free fallback."}
          >
            {isLLM ? <><Sparkles size={11} /> AI · verified</> : <><ShieldCheck size={11} /> Auto</>}
          </span>
        </summary>
        <div className="decision-text">{text}</div>
      </details>
    </motion.div>
  );
}
