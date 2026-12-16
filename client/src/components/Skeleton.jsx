export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="sk-table" aria-label="Loading tasks">
      {Array.from({ length: rows }).map((_, i) => (
        <div className="sk-row" key={i}>
          <div className="sk-col">
            <div className="skeleton" style={{ width: "55%" }} />
            <div className="skeleton" style={{ width: "25%", height: 10 }} />
          </div>
          <div className="skeleton" style={{ width: 70, height: 22 }} />
          <div className="skeleton" style={{ width: 80 }} />
        </div>
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div aria-label="Loading task">
      <div className="skeleton" style={{ width: "100%", maxWidth: 320, height: 28, marginBottom: 20 }} />
      <div className="detail-grid">
        <div className="detail-main">
          <div className="detail-card"><div className="skeleton" /><div className="skeleton short" /></div>
          <div className="detail-card"><div className="skeleton" /><div className="skeleton" /><div className="skeleton short" /></div>
        </div>
        <div className="detail-side">
          <div className="detail-card"><div className="skeleton" /><div className="skeleton" /><div className="skeleton short" /></div>
        </div>
      </div>
    </div>
  );
}