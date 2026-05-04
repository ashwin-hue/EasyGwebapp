import { useEffect, useRef, useState, useCallback } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import "./ECGChart.css";

const MAX_POINTS = 120;
const TICK_INTERVAL = 40; // ms between new data points

function generateECGPoint(index, bpm) {
  const period = (60 / bpm) * 1000;
  const t = ((index * TICK_INTERVAL) % period) / period;

  // Simplified PQRST waveform synthesis
  let v = 0;

  // P wave
  if (t > 0.05 && t < 0.15) {
    v += 0.15 * Math.exp(-Math.pow((t - 0.1) / 0.02, 2));
  }
  // Q wave
  if (t > 0.18 && t < 0.22) {
    v -= 0.05 * Math.exp(-Math.pow((t - 0.2) / 0.008, 2));
  }
  // R wave (the big spike)
  if (t > 0.22 && t < 0.28) {
    v += 1.2 * Math.exp(-Math.pow((t - 0.25) / 0.012, 2));
  }
  // S wave
  if (t > 0.28 && t < 0.34) {
    v -= 0.18 * Math.exp(-Math.pow((t - 0.31) / 0.01, 2));
  }
  // T wave
  if (t > 0.36 && t < 0.52) {
    v += 0.35 * Math.exp(-Math.pow((t - 0.44) / 0.04, 2));
  }

  // Add subtle noise
  v += (Math.random() - 0.5) * 0.018;
  return parseFloat(v.toFixed(4));
}

export default function ECGChart({ bpm = 72, isLive = true, onBpmUpdate }) {
  const [data, setData] = useState(() =>
    Array.from({ length: MAX_POINTS }, (_, i) => ({
      t: i,
      v: generateECGPoint(i, bpm),
    }))
  );
  const indexRef = useRef(MAX_POINTS);
  const bpmRef = useRef(bpm);
  const intervalRef = useRef(null);

  useEffect(() => {
    bpmRef.current = bpm;
  }, [bpm]);

  const tick = useCallback(() => {
    const i = indexRef.current++;
    const newPoint = {
      t: i,
      v: generateECGPoint(i, bpmRef.current),
    };
    setData((prev) => {
      const next = prev.slice(1);
      next.push(newPoint);
      return next;
    });
  }, []);

  useEffect(() => {
    if (!isLive) {
      clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(tick, TICK_INTERVAL);
    return () => clearInterval(intervalRef.current);
  }, [isLive, tick]);

  return (
    <div className="ecg-chart-wrapper">
      <div className="ecg-header">
        <div className="ecg-label">
          <span className="ecg-dot" />
          <span>ECG — Lead II</span>
        </div>
        <div className="ecg-bpm">
          <span className="bpm-heart">♥</span>
          <strong>{bpm}</strong>
          <span>bpm</span>
        </div>
        <div className={`ecg-status ${isLive ? "live" : "paused"}`}>
          {isLive ? "● LIVE" : "⏸ PAUSED"}
        </div>
      </div>

      <div className="ecg-canvas">
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -24 }}>
            <CartesianGrid
              vertical={false}
              strokeDasharray="2 8"
              stroke="rgba(213,92,47,0.12)"
            />
            <XAxis dataKey="t" hide />
            <YAxis domain={[-0.4, 1.5]} tick={{ fontSize: 10, fill: "#5d6471" }} tickCount={5} />
            <ReferenceLine y={0} stroke="rgba(213,92,47,0.2)" strokeDasharray="4 4" />
            <Line
              type="monotone"
              dataKey="v"
              stroke="#d55c2f"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="ecg-grid-lines" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="ecg-grid-cell" />
        ))}
      </div>
    </div>
  );
}
