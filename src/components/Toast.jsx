import { useStore } from '../store/StoreContext'

export default function Toast() {
  const { toast } = useStore()
  if (!toast) return null
  return (
    <div className="toast" key={toast.key} role="status" aria-live="polite">
      <span className="toast__dot" aria-hidden="true" />
      {toast.message}
    </div>
  )
}
