import { useState } from "react";
import { MapContainer, TileLayer, Circle, Popup, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const intersections = [
  { id: 1, name: "MG Road & Brigade Road", lat: 12.9716, lng: 77.5946, vehicles: 120 },
  { id: 2, name: "Silk Board Junction", lat: 12.9177, lng: 77.6228, vehicles: 340 },
  { id: 3, name: "Hebbal Flyover", lat: 13.0358, lng: 77.5970, vehicles: 89 },
  { id: 4, name: "KR Puram Bridge", lat: 13.0, lng: 77.6980, vehicles: 210 },
];

function getColor(vehicles: number) {
  if (vehicles > 300) return "red";
  if (vehicles > 150) return "orange";
  return "green";
}

function ClickHandler({ onClick }: { onClick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) { onClick(e.latlng.lat, e.latlng.lng); },
  });
  return null;
}

export default function MapPanel() {
  const [points, setPoints] = useState<{ lat: number; lng: number }[]>([]);

  function handleMapClick(lat: number, lng: number) {
    if (points.length < 2) setPoints((prev) => [...prev, { lat, lng }]);
    else setPoints([{ lat, lng }]);
  }

  return (
    <div style={{ padding: "0 2rem 2rem" }}>

      {/* Instructions bar */}
      <div style={{
        background: "#1e293b",
        borderRadius: "10px 10px 0 0",
        padding: "0.8rem 1.2rem",
        color: "#94a3b8",
        fontSize: "0.95rem"
      }}>
        {points.length === 0 && <span>🖱️ Click on the map to set <b style={{ color: "#4ade80" }}>Start Point</b></span>}
        {points.length === 1 && <span>🖱️ Click again to set <b style={{ color: "#f87171" }}>End Point</b></span>}
        {points.length === 2 && <span>✅ <b style={{ color: "#4ade80" }}>Start</b> → <b style={{ color: "#f87171" }}>End</b> set! Click map to reset</span>}
      </div>

      {/* Map container - fixed height */}
      <div style={{
        height: "60vh",
        width: "100%",
        borderRadius: "0 0 10px 10px",
        overflow: "hidden",
        border: "1px solid #334155"
      }}>
        <MapContainer
          center={[12.9716, 77.5946]}
          zoom={12}
          scrollWheelZoom={true}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ClickHandler onClick={handleMapClick} />

          {intersections.map((spot) => (
            <Circle key={spot.id} center={[spot.lat, spot.lng]} radius={300}
              color={getColor(spot.vehicles)} fillOpacity={0.6}>
              <Popup>
                <b>{spot.name}</b><br />
                🚗 {spot.vehicles} vehicles<br />
                🚦 {getColor(spot.vehicles).toUpperCase()}
              </Popup>
            </Circle>
          ))}

          {points[0] && (
            <Circle center={[points[0].lat, points[0].lng]} radius={150} color="lime" fillOpacity={0.9}>
              <Popup>🟢 Start Point</Popup>
            </Circle>
          )}
          {points[1] && (
            <Circle center={[points[1].lat, points[1].lng]} radius={150} color="red" fillOpacity={0.9}>
              <Popup>🔴 End Point</Popup>
            </Circle>
          )}
        </MapContainer>
      </div>

      {/* Traffic Cards below map */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "1rem",
        marginTop: "1.5rem"
      }}>
        {intersections.map((spot) => (
          <div key={spot.id} style={{
            background: "#1e293b",
            borderRadius: "12px",
            padding: "1.2rem",
            borderLeft: `4px solid ${getColor(spot.vehicles)}`
          }}>
            <p style={{ margin: "0 0 0.5rem", fontWeight: "bold", fontSize: "0.9rem" }}>{spot.name}</p>
            <p style={{ color: "#94a3b8", margin: "0 0 0.5rem" }}>🚗 {spot.vehicles} vehicles</p>
            <span style={{
              background: getColor(spot.vehicles) === "green" ? "#166534" : getColor(spot.vehicles) === "orange" ? "#854d0e" : "#7f1d1d",
              padding: "3px 10px", borderRadius: "20px", fontSize: "0.8rem"
            }}>
              {getColor(spot.vehicles).toUpperCase()}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}