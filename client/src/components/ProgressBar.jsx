export default function ProgressBar({ value }) {
  return (
    <div className="card">
      <div className="progress-head">
        <span>Overall progress</span>
        <span>{value}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}