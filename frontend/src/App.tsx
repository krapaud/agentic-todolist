import { useEffect, useState } from 'react';
import { api } from './api/tasks';
import { TaskCard } from './components/TaskCard';
import { TaskForm } from './components/TaskForm';
import { ConfirmModal } from './components/ConfirmModal';
import type { Task, CreateTaskPayload } from './types/task';
import { TaskStatus } from './types/task';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getTasks()
      .then(setTasks)
      .catch(() => setError('Impossible de charger les tâches.'));
  }, []);

  async function handleCreate(payload: CreateTaskPayload) {
    const created = await api.createTask(payload);
    setTasks((prev) =>
      [...prev, created].sort(
        (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
      ),
    );
    setShowForm(false);
  }

  async function handleStatusChange(id: string, status: TaskStatus) {
    const updated = await api.updateTask(id, { status });
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function handleConfirmDelete() {
    if (!taskToDelete) return;
    await api.deleteTask(taskToDelete.id);
    setTasks((prev) => prev.filter((t) => t.id !== taskToDelete.id));
    setTaskToDelete(null);
  }

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '24px 16px' }}>
      <h1 style={{ marginBottom: '16px' }}>Ma Todolist</h1>

      {error && (
        <div role="alert" style={{ color: '#ef4444', marginBottom: '12px' }}>
          {error}
        </div>
      )}

      {!showForm && (
        <button
          data-testid="add-task-button"
          onClick={() => setShowForm(true)}
          style={{ marginBottom: '16px', padding: '8px 16px', cursor: 'pointer' }}
        >
          + Ajouter une tâche
        </button>
      )}

      {showForm && (
        <TaskForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
      )}

      <div data-testid="task-list">
        {tasks.length === 0 && !showForm && (
          <p style={{ color: '#9ca3af' }}>Aucune tâche pour le moment.</p>
        )}
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onStatusChange={handleStatusChange}
            onDeleteRequest={setTaskToDelete}
          />
        ))}
      </div>

      {taskToDelete && (
        <ConfirmModal
          message={`Supprimer la tâche "${taskToDelete.title}" ?`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setTaskToDelete(null)}
        />
      )}
    </div>
  );
}

export default App;
