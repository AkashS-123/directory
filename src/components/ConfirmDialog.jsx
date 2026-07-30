export default function ConfirmDialog({ open, employee, onCancel, onConfirm }) {
  if (!open) return null

  return (
    <div className="dialog-overlay" onClick={onCancel}>
      <div
        className="dialog-card"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="dialog-eyebrow">Remove record</p>
        <h3 id="confirm-title">
          Take {employee?.name || 'this employee'} off the roster?
        </h3>
        <p className="dialog-body">
          This deletes their entry for good. There's no undo, so double-check before confirming.
        </p>
        <div className="dialog-actions">
          <button className="btn btn--ghost" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn--danger" onClick={onConfirm}>
            Delete entry
          </button>
        </div>
      </div>
    </div>
  )
}
