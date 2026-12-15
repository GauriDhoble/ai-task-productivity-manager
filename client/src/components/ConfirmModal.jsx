export default function ConfirmModal({ title, message, onConfirm, onCancel, loading, confirmLabel = "Delete", loadingLabel = "Deleting..." }) {
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal small" role="dialog" aria-modal="true" aria-labelledby="confirm-modal-title" onClick={(e) => e.stopPropagation()}>
        <h2 id="confirm-modal-title">{title}</h2>
        <p className="muted">{message}</p>
        <div className="modal-actions">
          <button className="btn-outline btn-auto" onClick={onCancel}>Cancel</button>
          <button className="btn-danger btn-auto" onClick={onConfirm} disabled={loading}>
            {loading ? loadingLabel : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
