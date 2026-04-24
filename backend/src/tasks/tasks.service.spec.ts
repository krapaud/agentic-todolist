import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task, TaskStatus } from './task.entity';

const mockTask = (overrides: Partial<Task> = {}): Task =>
  ({
    id: 'uuid-1',
    title: 'Tâche test',
    description: null,
    dueDate: '2026-04-24',
    status: TaskStatus.TODO,
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  } as Task);

describe('TasksService', () => {
  let service: TasksService;

  const mockRepo = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOneBy: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: getRepositoryToken(Task), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('crée une tâche avec statut par défaut À faire', async () => {
      const today = new Date().toISOString().split('T')[0];
      const task = mockTask({ dueDate: today });
      mockRepo.create.mockReturnValue(task);
      mockRepo.save.mockResolvedValue(task);

      const result = await service.create({ title: 'Tâche test' });

      expect(mockRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Tâche test',
          status: TaskStatus.TODO,
          dueDate: today,
        }),
      );
      expect(result.status).toBe(TaskStatus.TODO);
    });

    it('utilise la dueDate fournie si présente', async () => {
      const task = mockTask({ dueDate: '2026-05-01' });
      mockRepo.create.mockReturnValue(task);
      mockRepo.save.mockResolvedValue(task);

      await service.create({ title: 'Avec date', dueDate: '2026-05-01' });

      expect(mockRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({ dueDate: '2026-05-01' }),
      );
    });
  });

  describe('findAll', () => {
    it('retourne les tâches triées par dueDate ASC', async () => {
      const tasks = [
        mockTask({ id: 'a', dueDate: '2026-04-20' }),
        mockTask({ id: 'b', dueDate: '2026-04-10' }),
      ];
      mockRepo.find.mockResolvedValue(tasks);

      const result = await service.findAll();

      expect(mockRepo.find).toHaveBeenCalledWith({ order: { dueDate: 'ASC' } });
      expect(result).toEqual(tasks);
    });
  });

  describe('update', () => {
    it('met à jour une tâche existante', async () => {
      const task = mockTask();
      const updated = { ...task, status: TaskStatus.IN_PROGRESS };
      mockRepo.findOneBy.mockResolvedValue(task);
      mockRepo.save.mockResolvedValue(updated);

      const result = await service.update('uuid-1', {
        status: TaskStatus.IN_PROGRESS,
      });

      expect(mockRepo.findOneBy).toHaveBeenCalledWith({ id: 'uuid-1' });
      expect(result.status).toBe(TaskStatus.IN_PROGRESS);
    });

    it('lève NotFoundException si la tâche est introuvable', async () => {
      mockRepo.findOneBy.mockResolvedValue(null);

      await expect(
        service.update('inexistant', { title: 'X' }),
      ).rejects.toBeInstanceOf(NotFoundException);
    });
  });

  describe('remove', () => {
    it('supprime une tâche existante', async () => {
      const task = mockTask();
      mockRepo.findOneBy.mockResolvedValue(task);
      mockRepo.remove.mockResolvedValue(undefined);

      await service.remove('uuid-1');

      expect(mockRepo.remove).toHaveBeenCalledWith(task);
    });

    it('lève NotFoundException si la tâche est introuvable', async () => {
      mockRepo.findOneBy.mockResolvedValue(null);

      await expect(service.remove('inexistant')).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });
});
