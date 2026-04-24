interface ConfirmModalProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({ message, onConfirm, onCancel }: ConfirmModalProps) {
  return (
    <div
      data-testid="confirm-modal"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: '8px',
          padding: '24px',
          maxWidth: '400px',
          width: '90%',
        }}
      >
        <p data-testid="confirm-message">{message}</p>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          <button
            data-testid="confirm-cancel"
            onClick={onCancel}
            style={{ padding: '8px 16px', cursor: 'pointer' }}
          >
            Annuler
          </button>
          <button
            data-testid="confirm-ok"
            onClick={onConfirm}
            style={{
              padding: '8px 16px',
              cursor: 'pointer',
              background: '#ef4444',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
            }}
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
