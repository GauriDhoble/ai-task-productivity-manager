export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-box error-box">
      <h3>Something went wrong</h3>
      <p>{message}</p>
      {onRetry && <button className="btn-outline btn-auto" onClick={onRetry}>Retry</button>}
    </div>
  );
}