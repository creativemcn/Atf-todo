
import { useEffect } from 'react';
import { X, AlertTriangle, Pencil } from 'lucide-react';
import './components.css';

function Modal({
  isOpen,
  title,
  message,
  children,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onClose,
  variant = 'default',
  showActions = true,
}) {
  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(event) {
      if (event.key === 'Escape') {
        onClose?.();
      }
    }

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-header">
          <div
            className={`modal-icon ${
              variant === 'danger' ? 'modal-icon-danger' : ''
            }`}
          >
            {variant === 'danger' ? (
              <AlertTriangle size={21} />
            ) : (
              <Pencil size={21} />
            )}
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={19} />
          </button>
        </div>

        <h2 id="modal-title">{title}</h2>

        {message && <p className="modal-message">{message}</p>}

        {children && (
          <div className="modal-content">
            {children}
          </div>
        )}

        {showActions && (
          <div className="modal-actions">
            <button
              type="button"
              className="modal-cancel"
              onClick={onClose}
            >
              {cancelText}
            </button>

            <button
              type="button"
              className={`modal-confirm ${
                variant === 'danger' ? 'modal-danger' : ''
              }`}
              onClick={onConfirm}
            >
              {confirmText}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Modal;
