import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from "recharts";
import "./AnalyticsCharts.css";

export default function AnalyticsCharts({ user }) {
  if (!user) return null;

  // We map arbitrary user stats into a generic scale just for visualization purposes
  const data = [
    {
      name: "Cholesterol",
      value: Number(user.serum_cholesterol) || 0,
      normal: 200, // reference line max
    },
    {
      name: "Resting BP",
      value: Number(user.resting_blood_pressure) || 0,
      normal: 120,
    },
    {
      name: "Max HR",
      value: Number(user.max_heart_rate) || 0,
      normal: 150,
    },
  ];

  return (
    <div className="analytics-chart-wrapper">
      <div className="panel-header" style={{ marginBottom: "16px" }}>
        <p className="panel-kicker-small">METRICS OVERVIEW</p>
        <h3>Biomarker Analysis</h3>
      </div>
      
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(31,36,48,0.1)" />
            <XAxis type="number" hide />
            <YAxis 
              dataKey="name" 
              type="category" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "#1f2430", fontWeight: 700, fontSize: 14 }} 
            />
            <Tooltip
              cursor={{ fill: "rgba(213,92,47,0.06)" }}
              contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 8px 24px rgba(36,28,21,0.12)" }}
            />
            <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={28}>
              {data.map((entry, index) => {
                const isHigh = entry.value > entry.normal;
                return <Cell key={`cell-${index}`} fill={isHigh ? "#d43d3d" : "#4ade80"} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-legend">
        <div className="legend-item">
          <span className="legend-color" style={{ background: "#4ade80" }} />
          <span>Within range</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ background: "#d43d3d" }} />
          <span>Elevated / Out of range</span>
        </div>
      </div>
    </div>
  );
}
