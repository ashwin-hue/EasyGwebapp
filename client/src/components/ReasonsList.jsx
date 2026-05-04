import "./ReasonsList.css";

export default function ReasonsList({ reasons }) {
  if (!reasons || reasons.length === 0) {
    return (
      <div className="reasons-empty">
        <p>No major risk contributors detected.</p>
      </div>
    );
  }

  return (
    <div className="reasons-list-wrapper">
      <div className="panel-header">
        <p className="panel-kicker-small">CONTRIBUTING FACTORS</p>
        <h3>Primary Explanations</h3>
      </div>
      
      <div className="reasons-grid">
        {reasons.map((reason, i) => (
          <div className="reason-card" key={i}>
            <div className="reason-icon">⚠️</div>
            <div className="reason-text">
              <strong>Focus Area</strong>
              <span>{reason}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
