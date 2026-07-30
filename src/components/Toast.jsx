import { useEffect } from 'react'

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3200)
    return () => clearTimeout(timer)
  }, [onClose])

  if (!message) return null

  return (
    <div className={`toast toast--${type}`} role="status">
      <span className="toast__mark">{type === 'success' ? '✓' : '!'}</span>
      <span>{message}</span>
      <button className="toast__close" onClick={onClose} aria-label="Dismiss message">
        ×
      </button>
    </div>
  )
}
