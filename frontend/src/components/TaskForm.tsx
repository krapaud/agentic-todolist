import { useState } from 'react';
import type { CreateTaskPayload } from '../types/task';

interface TaskFormProps {
  onSubmit: (payload: CreateTaskPayload) => Promise<void>;
  onCancel: () => void;
}

export function TaskForm({ onSubmit, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [titleError, setTitleError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setTitleError('Le titre est obligatoire');
      return;
    }
    setTitleError('');
    setSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim() || undefined,
        dueDate: dueDate || undefined,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      data-testid="task-form"
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '16px',
        background: '#f9fafb',
      }}
    >
      <h3 style={{ marginTop: 0 }}>Nouvelle tâche</h3>

      <div style={{ marginBottom: '12px' }}>
        <label htmlFor="task-title">
          Titre <span style={{ color: '#ef4444' }}>*</span>
        </label>
        <input
          id="task-title"
          data-testid="title-input"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ display: 'block', width: '100%', marginTop: '4px', padding: '6px' }}
        />
        {titleError && (
          <div role="alert" data-testid="title-error" style={{ color: '#ef4444', fontSize: '0.875rem' }}>
            {titleError}
          </div>
        )}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label htmlFor="task-description">Description</label>
        <textarea
          id="task-description"
          data-testid="description-input"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ display: 'block', width: '100%', marginTop: '4px', padding: '6px' }}
          rows={3}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label htmlFor="task-dueDate">Date d'échéance</label>
        <input
          id="task-dueDate"
          data-testid="duedate-input"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{ display: 'block', marginTop: '4px', padding: '6px' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          type="submit"
          data-testid="submit-button"
          disabled={submitting}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          {submitting ? 'Enregistrement…' : 'Ajouter'}
        </button>
        <button
          type="button"
          data-testid="cancel-button"
          onClick={onCancel}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
