import { useStore } from '../../context/StoreContext.jsx'
import { CloseIcon } from './Icons.jsx'

export default function ToastRegion() {
  const { toasts, dismissToast } = useStore()
  if (!toasts.length) return null
  return (
    <div className="toast-region" aria-live="polite" aria-relevant="additions">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast ${toast.tone === 'error' ? 'toast--error' : ''}`.trim()}
          role={toast.tone === 'error' ? 'alert' : 'status'}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            className="toast__close"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <CloseIcon size={15} />
          </button>
        </div>
      ))}
    </div>
  )
}
