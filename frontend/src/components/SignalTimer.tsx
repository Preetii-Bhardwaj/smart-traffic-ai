import { useState, useEffect } from "react";

const signals = [
  { id: 1, name: "MG Road & Brigade Road", vehicles: 120 },
  { id: 2, name: "Silk Board Junction", vehicles: 340 },
  { id: 3, name: "Hebbal Flyover", vehicles: 89 },
  { id: 4, name: "KR Puram Bridge", vehicles: 210 },
];

function getSignal(vehicles: number) {
  if (vehicles > 300) return { color: "#f87171", label: "RED", duration: 90 };
  if (vehicles > 150) return { color: "#fbbf24", label: "YELLOW", duration: 45 };
  return { color: "#4ade80", label: "GREEN", duration: 20 };
}

function TimerCard({ name, vehicles }: { name: string; vehicles: number }) {
  const signal = getSignal(vehicles);
  const [timeLeft, setTimeLeft] = useState(signal.duration);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? signal.duration : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [signal.duration]);

  const percent = (timeLeft / signal.duration) * 100;

  return (
    <div style={{
      background: "#1e293b",
      borderRadius: "12px",
      padding: "1.2rem",
      borderTop: `4px solid ${signal.color}`
    }}>
      <p style={{ fontWeight: "bold", margin: "0 0 0.4rem", fontSize: "0.9rem" }}>{name}</p>
      <p style={{ color: "#94a3b8", margin: "0 0 0.8rem", fontSize: "0.85rem" }}>🚗 {vehicles} vehicles</p>

      {/* Signal label */}
      <span style={{
        background: signal.label === "GREEN" ? "#166534" : signal.label === "YELLOW" ? "#854d0e" : "#7f1d1d",
        padding: "3px 10px", borderRadius: "20px", fontSize: "0.8rem"
      }}>
        {signal.label}
      </span>

      {/* Countdown */}
      <p style={{ fontSize: "2rem", fontWeight: "bold", color: signal.color, margin: "0.8rem 0 0.4rem" }}>
        {timeLeft}s
      </p>

      {/* Progress bar */}
      <div style={{ background: "#334155", borderRadius: "999px", height: "8px" }}>
        <div style={{
          width: `${percent}%`,
          background: signal.color,
          height: "8px",
          borderRadius: "999px",
          transition: "width 1s linear"
        }} />
      </div>
    </div>
  );
}

export default function SignalTimer() {
  return (
    <div style={{ padding: "0 2rem 2rem" }}>
      <h2 style={{ color: "white", marginBottom: "1rem" }}>⏱️ Signal Timers</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "1rem"
      }}>
        {signals.map((s) => (
          <TimerCard key={s.id} name={s.name} vehicles={s.vehicles} />
        ))}
      </div>
    </div>
  );
}