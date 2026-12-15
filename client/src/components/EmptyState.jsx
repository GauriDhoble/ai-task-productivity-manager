export default function EmptyState({ title, message, actionLabel, onAction }) {
  return (
    <div className="state-box dashed">
      <h3>{title}</h3>
      <p className="muted">{message}</p>
      {actionLabel && (
        <button className="btn-primary btn-auto" onClick={onAction}>{actionLabel}</button>
      )}
    </div>
  );
}