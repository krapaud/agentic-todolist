import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, beforeEach, expect } from 'vitest';
import App from '../App';
import { api } from '../api/tasks';
import { TaskStatus } from '../types/task';
import type { Task } from '../types/task';

vi.mock('../api/tasks');

const mockTask = (overrides: Partial<Task> = {}): Task => ({
  id: 'uuid-1',
  title: 'Acheter du pain',
  description: null,
  dueDate: '2026-04-24',
  status: TaskStatus.TODO,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  ...overrides,
});

describe('App', () => {
  beforeEach(() => {
    vi.mocked(api.getTasks).mockResolvedValue([]);
    vi.mocked(api.createTask).mockResolvedValue(mockTask());
    vi.mocked(api.updateTask).mockResolvedValue(mockTask({ status: TaskStatus.IN_PROGRESS }));
    vi.mocked(api.deleteTask).mockResolvedValue(undefined);
  });

  it('affiche la liste des tâches au chargement', async () => {
    vi.mocked(api.getTasks).mockResolvedValue([mockTask()]);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByTestId('task-list')).toBeInTheDocument();
      expect(screen.getByTestId('task-title')).toHaveTextContent('Acheter du pain');
    });
  });

  it('ouvre le formulaire de création via le bouton', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByTestId('add-task-button'));

    expect(screen.getByTestId('task-form')).toBeInTheDocument();
  });

  it('affiche une erreur si titre absent à la soumission', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByTestId('add-task-button'));
    await user.click(screen.getByTestId('submit-button'));

    expect(screen.getByRole('alert')).toHaveTextContent('Le titre est obligatoire');
  });

  it('soumet le formulaire avec un titre valide', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByTestId('add-task-button'));
    await user.type(screen.getByTestId('title-input'), 'Nouvelle tâche');
    await user.click(screen.getByTestId('submit-button'));

    await waitFor(() => {
      expect(api.createTask).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'Nouvelle tâche' }),
      );
    });
  });

  it('affiche la modale de confirmation à la suppression', async () => {
    vi.mocked(api.getTasks).mockResolvedValue([mockTask()]);
    const user = userEvent.setup();
    render(<App />);

    await waitFor(() => screen.getByTestId('delete-button'));
    await user.click(screen.getByTestId('delete-button'));

    expect(screen.getByTestId('confirm-modal')).toBeInTheDocument();
    expect(screen.getByTestId('confirm-message')).toHaveTextContent('Acheter du pain');
  });

  it('supprime la tâche après confirmation', async () => {
    vi.mocked(api.getTasks).mockResolvedValue([mockTask()]);
    const user = userEvent.setup();
    render(<App />);

    await waitFor(() => screen.getByTestId('delete-button'));
    await user.click(screen.getByTestId('delete-button'));
    await user.click(screen.getByTestId('confirm-ok'));

    await waitFor(() => {
      expect(api.deleteTask).toHaveBeenCalledWith('uuid-1');
      expect(screen.queryByTestId('confirm-modal')).not.toBeInTheDocument();
    });
  });

  it('annule la suppression via le bouton Annuler', async () => {
    vi.mocked(api.getTasks).mockResolvedValue([mockTask()]);
    const user = userEvent.setup();
    render(<App />);

    await waitFor(() => screen.getByTestId('delete-button'));
    await user.click(screen.getByTestId('delete-button'));
    await user.click(screen.getByTestId('confirm-cancel'));

    expect(screen.queryByTestId('confirm-modal')).not.toBeInTheDocument();
    expect(api.deleteTask).not.toHaveBeenCalled();
  });

  it('le badge statut reflète le bon code couleur (gris pour À faire)', async () => {
    vi.mocked(api.getTasks).mockResolvedValue([mockTask()]);
    render(<App />);

    await waitFor(() => screen.getByTestId('status-badge'));
    const badge = screen.getByTestId('status-badge');

    // domain.md : À faire = gris
    expect(badge).toHaveStyle({ backgroundColor: '#9ca3af' });
    expect(badge).toHaveTextContent('À faire');
  });
});
