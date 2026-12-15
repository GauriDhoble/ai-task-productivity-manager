export default function StatCard({ label, value, color }) {
  return (
    <div className="stat-card">
      <div className="muted">{label}</div>
      <div className="stat-value" style={{ color }}>{value}</div>
    </div>
  );
}