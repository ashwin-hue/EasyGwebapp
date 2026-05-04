import { useState } from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import ECGChart from "../components/ECGChart.jsx";
import ECGFeaturePanel from "../components/ECGFeaturePanel.jsx";
import UserDataPanel from "../components/UserDataPanel.jsx";
import "./ECGPage.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ECGPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state?.user;

  const [features, setFeatures] = useState({
    max_heart_rate: 150,
    st_depression: 1.5,
    st_slope: "1",
    exercise_induced_angina: "0",
    resting_ecg: "0",
  });
  
  const [bpm, setBpm] = useState(72);
  const [isLive, setIsLive] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const handleFeatureChange = (key, value) => {
    setFeatures((prev) => ({ ...prev, [key]: value }));
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setError("");
    
    // Combine base user profile and ECG features
    const payload = {
      age: user.age,
      sex: user.sex,
      chest_pain_type: user.chest_pain_type,
      resting_blood_pressure: user.resting_blood_pressure,
      serum_cholesterol: user.serum_cholesterol,
      fasting_blood_sugar: user.fasting_blood_sugar,
      resting_ecg: features.resting_ecg,
      max_heart_rate: features.max_heart_rate,
      exercise_induced_angina: features.exercise_induced_angina,
      st_depression: features.st_depression,
      st_slope: features.st_slope,
      number_of_major_vessels: user.number_of_major_vessels,
      thalassemia: user.thalassemia,
      smoking_status: user.smoking_status,
      diabetes: user.diabetes,
    };

    try {
      const response = await fetch(`${API_BASE_URL}/api/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch prediction from server.");
      }

      const data = await response.json();
      
      // Navigate to dashboard
      navigate("/dashboard", {
        state: { user: payload, prediction: data },
      });
      
    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="landing-shell ecg-page">
      <div className="ambient-bubbles" aria-hidden="true">
        <span className="bubble bubble-1" />
        <span className="bubble bubble-2" />
        <span className="bubble bubble-3" />
      </div>

      <div className="ecg-content-wrap">
        <header className="page-header">
          <div className="brand">
            <span className="brand-mark">easyG</span>
            <span className="brand-sub">Real-time Cardiac Monitoring</span>
          </div>
          <button className="secondary-cta small-btn" onClick={() => navigate("/")}>
            Back to Home
          </button>
        </header>

        <section className="dashboard-grid">
          <div className="main-monitor-col">
            <div className="monitor-card">
              <div className="card-heading">
                <h2>ECG Stream</h2>
                <div className="monitor-controls">
                  <button
                    className={`nav-button muted small-btn ${isLive ? "active-live" : ""}`}
                    onClick={() => setIsLive(!isLive)}
                  >
                    {isLive ? "Pause Stream" : "Resume Stream"}
                  </button>
                </div>
              </div>
              <ECGChart bpm={bpm} isLive={isLive} onBpmUpdate={setBpm} />
            </div>

            <div className="action-row">
              <div className="action-card">
                <h3>Ready for Analysis</h3>
                <p className="hero-text">
                  Combining live ECG-derived biomarkers with patient history to compute clinical risk score.
                </p>
                {error && <div className="error-note" style={{marginTop: 10}}>{error}</div>}
                <button
                  className="primary-cta analyze-btn"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? "Analyzing Data..." : "Analyze Risk"}
                </button>
              </div>
            </div>
          </div>

          <aside className="side-panels-col">
            <UserDataPanel user={user} />
            <ECGFeaturePanel features={features} onChange={handleFeatureChange} />
          </aside>
        </section>
      </div>
    </div>
  );
}
