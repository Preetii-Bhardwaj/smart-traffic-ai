import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const data = [
  { name: "MG Road", vehicles: 120 },
  { name: "Silk Board", vehicles: 340 },
  { name: "Hebbal", vehicles: 89 },
  { name: "KR Puram", vehicles: 210 },
];

function getColor(vehicles: number) {
  if (vehicles > 300) return "#f87171";
  if (vehicles > 150) return "#fbbf24";
  return "#4ade80";
}

export default function TrafficChart() {
  return (
    <div style={{ padding: "0 2rem 3rem" }}>
      <h2 style={{ color: "white", marginBottom: "1rem" }}>📊 Vehicle Count Chart</h2>
      <div style={{ background: "#1e293b", borderRadius: "12px", padding: "1.5rem" }}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{ background: "#0f172a", border: "1px solid #334155", borderRadius: "8px" }}
              labelStyle={{ color: "white" }}
            />
            <Bar dataKey="vehicles" radius={[6, 6, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={index} fill={getColor(entry.vehicles)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}