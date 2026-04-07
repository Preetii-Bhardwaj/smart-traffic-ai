import MapPanel from "./components/MapPanel";
import SignalTimer from "./components/SignalTimer";
import TrafficChart from "./components/TrafficChart";

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", background: "#0f172a", minHeight: "100vh", color: "white" }}>
      <div style={{ padding: "1.5rem 2rem" }}>
        <h1 style={{ fontSize: "2rem", margin: 0 }}>🚦 Smart Traffic AI</h1>
        <p style={{ color: "#94a3b8", margin: "0.5rem 0 0" }}>Live traffic signal optimization — Bengaluru</p>
      </div>
      <MapPanel />
      <SignalTimer />
      <TrafficChart />
    </div>
  );
}