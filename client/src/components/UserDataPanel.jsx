import "./UserDataPanel.css";

const sexLabels = { "1": "Male", "0": "Female", 1: "Male", 0: "Female" };
const yesNoLabels = { "1": "Yes", "0": "No", 1: "Yes", 0: "No" };
const chestPainLabels = {
  "1": "Typical angina",
  "2": "Atypical angina",
  "3": "Non-anginal pain",
  "4": "No chest pain",
  1: "Typical angina",
  2: "Atypical angina",
  3: "Non-anginal pain",
  4: "No chest pain",
};

export default function UserDataPanel({ user }) {
  if (!user) return null;

  const dataPoints = [
    { label: "Age", value: `${user.age} years` },
    { label: "Sex", value: sexLabels[user.sex] || user.sex },
    { label: "Resting BP", value: `${user.resting_blood_pressure} mmHg` },
    { label: "Cholesterol", value: `${user.serum_cholesterol} mg/dL` },
    {
      label: "Fasting Blood Sugar > 120",
      value: yesNoLabels[user.fasting_blood_sugar] || user.fasting_blood_sugar,
    },
    {
      label: "Chest Pain Type",
      value: chestPainLabels[user.chest_pain_type] || user.chest_pain_type,
    },
  ];

  return (
    <div className="user-data-panel">
      <div className="panel-header">
        <p className="panel-kicker-small">PATIENT PROFILE</p>
        <h3>Baseline Data</h3>
      </div>
      <div className="user-data-grid">
        {dataPoints.map((dp, i) => (
          <div className="user-data-card" key={i}>
            <span className="user-data-label">{dp.label}</span>
            <strong className="user-data-value">{dp.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
