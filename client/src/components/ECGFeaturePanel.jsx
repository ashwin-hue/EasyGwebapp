import "./ECGFeaturePanel.css";

const featureConfig = [
  {
    id: "max_heart_rate",
    label: "Max Heart Rate",
    unit: "bpm",
    description: "thalach — Highest HR reached",
    icon: "♥",
    color: "#d55c2f",
  },
  {
    id: "st_depression",
    label: "ST Depression",
    unit: "mm",
    description: "oldpeak — ST seg. depression",
    icon: "📉",
    color: "#e8835d",
  },
  {
    id: "st_slope",
    label: "ST Slope",
    unit: "",
    description: "slope — Slope of peak ST seg.",
    icon: "📈",
    color: "#b4491f",
    formatter: (v) => ({ 1: "Upsloping", 2: "Flat", 3: "Downsloping" }[v] || v),
  },
  {
    id: "exercise_induced_angina",
    label: "Exercise Angina",
    unit: "",
    description: "exang — Detected from activity",
    icon: "⚡",
    color: "#c96b3d",
    formatter: (v) => (v === "1" || v === 1 ? "Detected" : "Not detected"),
  },
  {
    id: "resting_ecg",
    label: "Resting ECG",
    unit: "",
    description: "restecg — ECG at rest",
    icon: "〜",
    color: "#9b3e1a",
    formatter: (v) =>
      ({ 0: "Normal", 1: "ST-T abnormal", 2: "LV hypertrophy" }[v] || v),
  },
];

export default function ECGFeaturePanel({ features, onChange }) {
  return (
    <div className="ecg-feature-panel">
      <div className="panel-header">
        <p className="panel-kicker-small">ECG-DERIVED</p>
        <h3>Clinical Features</h3>
      </div>
      <div className="feature-list">
        {featureConfig.map((cfg) => {
          const raw = features[cfg.id];
          const display =
            raw !== "" && raw !== undefined
              ? cfg.formatter
                ? cfg.formatter(raw)
                : `${raw}${cfg.unit ? " " + cfg.unit : ""}`
              : null;

          return (
            <div className="feature-item" key={cfg.id}>
              <div className="feature-icon" style={{ color: cfg.color }}>
                {cfg.icon}
              </div>
              <div className="feature-body">
                <span className="feature-label">{cfg.label}</span>
                <span className="feature-desc">{cfg.description}</span>
              </div>
              <div className="feature-value-wrap">
                {display !== null ? (
                  <strong className="feature-value">{display}</strong>
                ) : (
                  <input
                    type={
                      cfg.id === "max_heart_rate" || cfg.id === "st_depression"
                        ? "number"
                        : "text"
                    }
                    className="feature-input"
                    placeholder="—"
                    value={raw ?? ""}
                    onChange={(e) => onChange(cfg.id, e.target.value)}
                    style={{ borderColor: `${cfg.color}40` }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Editable inputs for all features */}
      <div className="feature-edit-grid">
        {featureConfig.map((cfg) => (
          <div key={cfg.id} className="feature-edit-item">
            <span className="feature-edit-label">{cfg.label}</span>
            {cfg.id === "st_slope" ? (
              <select
                className="feature-select"
                value={features[cfg.id] ?? ""}
                onChange={(e) => onChange(cfg.id, e.target.value)}
              >
                <option value="">Select</option>
                <option value="1">Upsloping</option>
                <option value="2">Flat</option>
                <option value="3">Downsloping</option>
              </select>
            ) : cfg.id === "exercise_induced_angina" || cfg.id === "resting_ecg" ? (
              <select
                className="feature-select"
                value={features[cfg.id] ?? ""}
                onChange={(e) => onChange(cfg.id, e.target.value)}
              >
                <option value="">Select</option>
                {cfg.id === "exercise_induced_angina" ? (
                  <>
                    <option value="0">No</option>
                    <option value="1">Yes</option>
                  </>
                ) : (
                  <>
                    <option value="0">Normal</option>
                    <option value="1">ST-T abnormal</option>
                    <option value="2">LV hypertrophy</option>
                  </>
                )}
              </select>
            ) : (
              <input
                type="number"
                className="feature-input"
                placeholder="Enter value"
                value={features[cfg.id] ?? ""}
                onChange={(e) => onChange(cfg.id, e.target.value)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
