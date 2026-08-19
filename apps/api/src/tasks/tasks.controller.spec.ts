import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { TaskStatus, TaskPriority, TaskCategory } from '@ablespace/shared';
import { Task } from './entities/task.entity';
import { User } from '../users/entities/user.entity';

describe('TasksController', () => {
  let controller: TasksController;
  let service: TasksService;

  const mockUser = {
    id: 'user-uuid-1',
    displayName: 'Guest User',
  } as User;

  const mockTask: Task = {
    id: 'task-uuid-1',
    userId: mockUser.id,
    user: mockUser,
    title: 'Test Controller Task',
    description: 'Controller testing',
    status: TaskStatus.TODO,
    priority: TaskPriority.MEDIUM,
    category: TaskCategory.DEVELOPMENT,
    dueDate: '2026-08-22',
    sortOrder: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockTasksService = {
    findAll: jest.fn().mockResolvedValue([mockTask]),
    findOne: jest.fn().mockResolvedValue(mockTask),
    create: jest.fn().mockResolvedValue(mockTask),
    update: jest.fn().mockResolvedValue({ ...mockTask, title: 'Updated' }),
    remove: jest.fn().mockResolvedValue({ success: true, id: mockTask.id }),
    getMetrics: jest.fn().mockResolvedValue({ total: 1, todo: 1, inProgress: 0, completed: 0 }),
    seedTasksForUser: jest.fn().mockResolvedValue([mockTask]),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [
        { provide: TasksService, useValue: mockTasksService },
      ],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    service = module.get<TasksService>(TasksService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAll should return tasks for user', async () => {
    const query = { status: TaskStatus.TODO };
    const result = await controller.findAll(mockUser, query);

    expect(service.findAll).toHaveBeenCalledWith(mockUser.id, query);
    expect(result).toEqual([mockTask]);
  });

  it('create should call service.create with user.id and dto', async () => {
    const dto = { title: 'Test Controller Task' };
    const result = await controller.create(mockUser, dto as any);

    expect(service.create).toHaveBeenCalledWith(mockUser.id, dto);
    expect(result).toEqual(mockTask);
  });

  it('remove should call service.remove with user.id and task id', async () => {
    const result = await controller.remove(mockUser, mockTask.id);

    expect(service.remove).toHaveBeenCalledWith(mockUser.id, mockTask.id);
    expect(result).toEqual({ success: true, id: mockTask.id });
  });
});
