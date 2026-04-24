import type { Task } from '../types/task';
import { TaskStatus } from '../types/task';
import { STATUS_COLORS, STATUS_ORDER } from '../constants/status';

interface TaskCardProps {
  task: Task;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onDeleteRequest: (task: Task) => void;
}

function nextStatus(current: TaskStatus): TaskStatus {
  const idx = STATUS_ORDER.indexOf(current);
  return STATUS_ORDER[(idx + 1) % STATUS_ORDER.length];
}

export function TaskCard({ task, onStatusChange, onDeleteRequest }: TaskCardProps) {
  const color = STATUS_COLORS[task.status];

  return (
    <div
      data-testid="task-card"
      style={{
        border: `2px solid ${color}`,
        borderRadius: '8px',
        padding: '12px 16px',
        marginBottom: '10px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div>
        <div style={{ fontWeight: 600 }} data-testid="task-title">
          {task.title}
        </div>
        {task.description && (
          <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
            {task.description}
          </div>
        )}
        <div style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: '4px' }}>
          Échéance : {task.dueDate}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        {/* Action rapide changement de statut */}
        <button
          data-testid="status-badge"
          onClick={() => onStatusChange(task.id, nextStatus(task.status))}
          style={{
            backgroundColor: color,
            color: '#fff',
            border: 'none',
            borderRadius: '12px',
            padding: '4px 10px',
            cursor: 'pointer',
            fontSize: '0.8rem',
          }}
          title={`Passer à : ${nextStatus(task.status)}`}
        >
          {task.status}
        </button>

        <button
          data-testid="delete-button"
          onClick={() => onDeleteRequest(task)}
          style={{
            background: 'none',
            border: '1px solid #ef4444',
            color: '#ef4444',
            borderRadius: '4px',
            padding: '4px 8px',
            cursor: 'pointer',
          }}
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}
