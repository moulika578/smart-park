import { useEffect } from 'react';

const ICONS = {
  success: 'fa-circle-check',
  error: 'fa-circle-xmark',
  info: 'fa-circle-info',
  warn: 'fa-triangle-exclamation',
};

function SingleToast({ toast, onDismiss }) {
  // trigger the slide-in animation on mount
  useEffect(() => {
    const el = document.getElementById(`toast-${toast.id}`);
    if (el) requestAnimationFrame(() => el.classList.add('show'));
  }, [toast.id]);

  return (
    <div id={`toast-${toast.id}`} className={`toast ${toast.type}`}>
      <i className={`fas ${ICONS[toast.type] || ICONS.info}`} />
      <div className="toast-body">
        <strong>{toast.title}</strong>
        {toast.message && <span>{toast.message}</span>}
      </div>
      <button className="toast-close" onClick={() => onDismiss(toast.id)} aria-label="Dismiss">
        <i className="fas fa-times" />
      </button>
    </div>
  );
}

export default function ToastList({ toasts, onDismiss }) {
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <SingleToast key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </div>
  );
}