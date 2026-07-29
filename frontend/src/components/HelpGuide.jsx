import { AnimatePresence, motion } from "framer-motion";
import { X, MousePointerClick, Ship, ShieldCheck } from "lucide-react";

// A plain-English "how to use this" guide for first-time / non-expert users.
// Shows automatically on first visit (App tracks this in localStorage) and can
// be reopened any time from the "?" button in the top bar.
const STEPS = [
  {
    icon: <Ship size={18} />,
    title: "1 · Pick your route",
    body: "Choose where the oil is going (the refinery) and which sea route it takes, using the two dropdowns at the top.",
  },
  {
    icon: <MousePointerClick size={18} />,
    title: "2 · Press “Check risk now”",
    body: "One click checks live data — ship traffic, conflicts and prices — for that route right now.",
  },
  {
    icon: <ShieldCheck size={18} />,
    title: "3 · Read the plain answer",
    body: "You get a clear verdict: is the route safe, or should you reroute — plus what it would cost and a safer path.",
  },
];

const GLOSSARY = [
  ["Route / corridor", "the stretch of sea the oil ships travel through"],
  ["Chokepoint", "a narrow passage every ship must squeeze through (e.g. Strait of Hormuz)"],
  ["Refinery", "the plant where crude oil is processed — the destination"],
  ["Reroute", "sending ships the long way around to avoid trouble"],
];

export default function HelpGuide({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="guide-overlay"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="guide-card"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="guide-close" onClick={onClose} aria-label="Close guide"><X size={16} /></button>

            <div className="guide-kicker">Welcome to PRAHARI</div>
            <h2 className="guide-title">Is your oil shipping route safe?</h2>
            <p className="guide-lede">
              PRAHARI watches the world’s oil sea routes and tells you — in plain words — whether a
              route is safe to use right now, or whether you should send ships another way. Here’s all
              you do:
            </p>

            <div className="guide-steps">
              {STEPS.map((s) => (
                <div className="guide-step" key={s.title}>
                  <span className="guide-step-ic">{s.icon}</span>
                  <div>
                    <div className="guide-step-t">{s.title}</div>
                    <div className="guide-step-b">{s.body}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="guide-gloss">
              <div className="guide-gloss-h">A few words you’ll see</div>
              {GLOSSARY.map(([term, def]) => (
                <div className="guide-gloss-row" key={term}>
                  <span className="guide-gloss-term">{term}</span>
                  <span className="guide-gloss-def">{def}</span>
                </div>
              ))}
            </div>

            <button className="btn primary guide-go" onClick={onClose}>Got it — let’s check a route</button>
            <div className="guide-foot">Tip: press the <b>?</b> button up top to see this again any time.</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
