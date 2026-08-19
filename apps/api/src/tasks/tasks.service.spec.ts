import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TasksService } from './tasks.service';
import { Task } from './entities/task.entity';
import { TaskStatus, TaskPriority, TaskCategory } from '@ablespace/shared';
import { NotFoundException, ForbiddenException } from '@nestjs/common';

describe('TasksService', () => {
  let service: TasksService;
  let repository: Repository<Task>;

  const mockUserId = 'user-123-uuid';
  const mockTask: Task = {
    id: 'task-123-uuid',
    userId: mockUserId,
    user: null,
    title: 'Test AbleSpace Task',
    description: 'Testing task service operations',
    status: TaskStatus.TODO,
    priority: TaskPriority.HIGH,
    category: TaskCategory.DEVELOPMENT,
    dueDate: '2026-08-20',
    sortOrder: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockRepository = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    remove: jest.fn(),
    count: jest.fn(),
    createQueryBuilder: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        {
          provide: getRepositoryToken(Task),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
    repository = module.get<Repository<Task>>(getRepositoryToken(Task));
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create and save a new task', async () => {
      const createDto = {
        title: 'New Task',
        description: 'New Description',
        status: TaskStatus.TODO,
        priority: TaskPriority.MEDIUM,
        category: TaskCategory.DESIGN,
      };

      mockRepository.create.mockReturnValue({ ...createDto, userId: mockUserId, id: 'new-id' });
      mockRepository.save.mockResolvedValue({ ...createDto, userId: mockUserId, id: 'new-id' });

      const result = await service.create(mockUserId, createDto);

      expect(mockRepository.create).toHaveBeenCalledWith(expect.objectContaining({
        title: 'New Task',
        userId: mockUserId,
      }));
      expect(mockRepository.save).toHaveBeenCalled();
      expect(result).toHaveProperty('id', 'new-id');
    });
  });

  describe('findOne', () => {
    it('should return a task if found and user owns it', async () => {
      mockRepository.findOne.mockResolvedValue(mockTask);

      const result = await service.findOne(mockUserId, mockTask.id);

      expect(mockRepository.findOne).toHaveBeenCalledWith({ where: { id: mockTask.id } });
      expect(result).toEqual(mockTask);
    });

    it('should throw NotFoundException if task does not exist', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne(mockUserId, 'non-existent-id')).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should throw ForbiddenException if user does not own task', async () => {
      mockRepository.findOne.mockResolvedValue({ ...mockTask, userId: 'other-user-uuid' });

      await expect(service.findOne(mockUserId, mockTask.id)).rejects.toThrow(
        ForbiddenException,
      );
    });
  });

  describe('update', () => {
    it('should update task properties and save', async () => {
      mockRepository.findOne.mockResolvedValue({ ...mockTask });
      mockRepository.save.mockImplementation(async (t) => t);

      const updateDto = { title: 'Updated Title', status: TaskStatus.COMPLETED };
      const result = await service.update(mockUserId, mockTask.id, updateDto);

      expect(result.title).toBe('Updated Title');
      expect(result.status).toBe(TaskStatus.COMPLETED);
    });
  });

  describe('remove', () => {
    it('should remove the task and return success', async () => {
      mockRepository.findOne.mockResolvedValue(mockTask);
      mockRepository.remove.mockResolvedValue(mockTask);

      const result = await service.remove(mockUserId, mockTask.id);

      expect(mockRepository.remove).toHaveBeenCalledWith(mockTask);
      expect(result).toEqual({ success: true, id: mockTask.id });
    });
  });

  describe('getMetrics', () => {
    it('should compute correct task metrics', async () => {
      const todayStr = new Date().toISOString().split('T')[0];
      const tasks: Task[] = [
        { ...mockTask, id: '1', status: TaskStatus.TODO, priority: TaskPriority.HIGH, dueDate: todayStr },
        { ...mockTask, id: '2', status: TaskStatus.IN_PROGRESS, priority: TaskPriority.MEDIUM, dueDate: '2020-01-01' },
        { ...mockTask, id: '3', status: TaskStatus.COMPLETED, priority: TaskPriority.LOW, dueDate: '2020-01-01' },
      ];

      mockRepository.find.mockResolvedValue(tasks);

      const metrics = await service.getMetrics(mockUserId);

      expect(metrics.total).toBe(3);
      expect(metrics.todo).toBe(1);
      expect(metrics.inProgress).toBe(1);
      expect(metrics.completed).toBe(1);
      expect(metrics.dueToday).toBe(1);
      expect(metrics.overdue).toBe(1); // task 2 is overdue, task 3 is completed so not overdue
      expect(metrics.highPriority).toBe(1);
    });
  });
});
