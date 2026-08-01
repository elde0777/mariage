import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import Monogram from "./Monogram";

function pad(n) {
  return String(n).padStart(2, "0");
}

const CLUSTER_POINTS = [
  { t: 15, cx: 68, cy: 22 },
  { t: 38, cx: 128, cy: 52 },
  { t: 62, cx: 192, cy: 20 },
  { t: 85, cx: 252, cy: 50 },
  { t: 100, cx: 296, cy: 30 },
];

function VineProgress({ progress }) {
  return (
    <svg viewBox="0 0 310 70" className="vine-svg" aria-hidden="true">
      <path
        d="M6,36 C50,4 86,66 130,36 C172,6 208,66 250,36 C266,24 282,24 302,32"
        fill="none"
        stroke="rgba(107,123,79,0.18)"
        strokeWidth="2"
      />
      <path
        d="M6,36 C50,4 86,66 130,36 C172,6 208,66 250,36 C266,24 282,24 302,32"
        fill="none"
        stroke="#6b7b4f"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="100"
        strokeDashoffset={100 - progress}
        style={{ transition: "stroke-dashoffset 1s linear" }}
      />
      {CLUSTER_POINTS.map((c, i) => {
        const visible = progress >= c.t;
        const lemon = i % 2 === 0;
        return (
          <g key={i} style={{ opacity: visible ? 1 : 0.12, transition: "opacity 0.8s ease" }}>
            <circle cx={c.cx} cy={c.cy + 6} r="3.2" fill={lemon ? "#e8d93e" : "#9b83c4"} />
            <circle cx={c.cx + 5} cy={c.cy + 10} r="3.2" fill={lemon ? "#e8d93e" : "#9b83c4"} />
            <circle cx={c.cx - 4} cy={c.cy + 11} r="2.8" fill={lemon ? "#d6c22e" : "#8a70b8"} />
            <circle cx={c.cx + 1} cy={c.cy + 15} r="2.8" fill={lemon ? "#d6c22e" : "#8a70b8"} />
          </g>
        );
      })}
    </svg>
  );
}

export default function Countdown({ config }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const weddingDate = new Date(config.date);
  const startDate = new Date(config.startDate || "2026-08-01T00:00:00");
  const diff = Math.max(0, weddingDate - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  const totalSpan = weddingDate - startDate;
  const progress = Math.min(100, Math.max(0, ((now - startDate) / totalSpan) * 100));
  const done = diff === 0;

  const dateLabel = weddingDate.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="page countdown-page">
      <div className="monogram-wrap">
        <Monogram a={config.initials.a} b={config.initials.b} size="lg" />
      </div>
      <div className="eyebrow">{dateLabel}</div>
      <h1 className="title serif-title">
        {done ? "Le grand jour est là" : "Le compte à rebours"}
      </h1>
      <div className="venue">
        <MapPin size={14} strokeWidth={2} />
        <span>{config.venue}</span>
      </div>

      <div className="clock-grid">
        {[
          [days, "jours"],
          [pad(hours), "heures"],
          [pad(minutes), "minutes"],
          [pad(seconds), "secondes"],
        ].map(([val, label], i) => (
          <div className="clock-unit" key={label}>
            {i > 0 && <span className="clock-sep">·</span>}
            <div className="clock-cell">
              <div className="clock-num">{val}</div>
              <div className="clock-label">{label}</div>
            </div>
          </div>
        ))}
      </div>

      <VineProgress progress={progress} />
      <div className="vine-caption">le chemin vers vos vœux</div>
    </div>
  );
}
