import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import "./RiskGauge.css";

const COLORS = {
  high: "#d43d3d",     // Red
  moderate: "#ebb434", // Yellow/Amber
  low: "#4ade80",      // Green
};

export default function RiskGauge({ score, level }) {
  // score is 0-100 percentage. Convert to pie chart format.
  // We want a half-doughnut. Recharts Pie handles this with startAngle=180 endAngle=0
  const data = [
    { name: "Risk", value: score },
    { name: "Safe", value: 100 - score },
  ];

  const color = COLORS[level?.toLowerCase()] || COLORS.moderate;

  return (
    <div className="risk-gauge-wrapper">
      <div className="gauge-chart-container">
        <ResponsiveContainer width="100%" height={160}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="100%"
              startAngle={180}
              endAngle={0}
              innerRadius={90}
              outerRadius={130}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
              cornerRadius={8}
            >
              <Cell fill={color} />
              <Cell fill="rgba(31, 36, 48, 0.06)" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="gauge-center">
          <span className="gauge-score" style={{ color }}>{score.toFixed(1)}<small>%</small></span>
          <span className="gauge-label">Risk Probability</span>
        </div>
      </div>
    </div>
  );
}
