import "./RiskBadge.css";

const LEVEL_STYLES = {
  high: "badge-high",
  moderate: "badge-moderate",
  low: "badge-low",
};

export default function RiskBadge({ level }) {
  const normLevel = level ? level.toLowerCase() : "moderate";
  const badgeClass = LEVEL_STYLES[normLevel] || "badge-moderate";

  return (
    <div className={`risk-badge-wrapper ${badgeClass}`}>
      <span className="badge-dot" />
      <span className="badge-text">{level} Risk</span>
    </div>
  );
}
