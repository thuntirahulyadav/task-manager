import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskQueryDto } from './dto/task-query.dto';
import { TaskStatus, TaskPriority, TaskCategory, ITaskMetrics } from '@ablespace/shared';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  async findAll(userId: string, query: TaskQueryDto): Promise<Task[]> {
    const qb = this.taskRepository.createQueryBuilder('task');
    qb.where('task.userId = :userId', { userId });

    if (query.search && query.search.trim() !== '') {
      const term = `%${query.search.trim()}%`;
      qb.andWhere('(LOWER(task.title) LIKE LOWER(:term) OR LOWER(task.description) LIKE LOWER(:term))', { term });
    }

    if (query.status) {
      qb.andWhere('task.status = :status', { status: query.status });
    }

    if (query.priority) {
      qb.andWhere('task.priority = :priority', { priority: query.priority });
    }

    if (query.category) {
      qb.andWhere('task.category = :category', { category: query.category });
    }

    const sortBy = query.sortBy || 'createdAt';
    const sortOrder = (query.sortOrder || 'DESC').toUpperCase() as 'ASC' | 'DESC';

    qb.orderBy(`task.${sortBy}`, sortOrder);

    return qb.getMany();
  }

  async findOne(userId: string, id: string): Promise<Task> {
    const task = await this.taskRepository.findOne({ where: { id } });
    if (!task) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }

    if (task.userId !== userId) {
      throw new ForbiddenException('You do not have permission to access this task');
    }

    return task;
  }

  async create(userId: string, dto: CreateTaskDto): Promise<Task> {
    const task = this.taskRepository.create({
      ...dto,
      userId,
      status: dto.status || TaskStatus.TODO,
      priority: dto.priority || TaskPriority.MEDIUM,
      category: dto.category || TaskCategory.GENERAL,
      sortOrder: dto.sortOrder ?? 0,
    });

    return this.taskRepository.save(task);
  }

  async update(userId: string, id: string, dto: UpdateTaskDto): Promise<Task> {
    const task = await this.findOne(userId, id);

    if (dto.title !== undefined) task.title = dto.title;
    if (dto.description !== undefined) task.description = dto.description;
    if (dto.status !== undefined) task.status = dto.status;
    if (dto.priority !== undefined) task.priority = dto.priority;
    if (dto.category !== undefined) task.category = dto.category;
    if (dto.dueDate !== undefined) task.dueDate = dto.dueDate;
    if (dto.sortOrder !== undefined) task.sortOrder = dto.sortOrder;

    return this.taskRepository.save(task);
  }

  async remove(userId: string, id: string): Promise<{ success: boolean; id: string }> {
    const task = await this.findOne(userId, id);
    await this.taskRepository.remove(task);
    return { success: true, id };
  }

  async getMetrics(userId: string): Promise<ITaskMetrics> {
    const tasks = await this.taskRepository.find({ where: { userId } });
    const todayStr = new Date().toISOString().split('T')[0];

    const metrics: ITaskMetrics = {
      total: tasks.length,
      todo: 0,
      inProgress: 0,
      completed: 0,
      dueToday: 0,
      overdue: 0,
      highPriority: 0,
    };

    for (const task of tasks) {
      if (task.status === TaskStatus.TODO) metrics.todo++;
      if (task.status === TaskStatus.IN_PROGRESS) metrics.inProgress++;
      if (task.status === TaskStatus.COMPLETED) metrics.completed++;
      if (task.priority === TaskPriority.HIGH) metrics.highPriority++;

      if (task.dueDate) {
        if (task.dueDate === todayStr && task.status !== TaskStatus.COMPLETED) {
          metrics.dueToday++;
        } else if (task.dueDate < todayStr && task.status !== TaskStatus.COMPLETED) {
          metrics.overdue++;
        }
      }
    }

    return metrics;
  }

  async seedTasksForUser(userId: string): Promise<Task[]> {
    // Check if user already has tasks
    const existing = await this.taskRepository.count({ where: { userId } });
    if (existing > 0) {
      return this.taskRepository.find({ where: { userId }, order: { createdAt: 'ASC' } });
    }

    const today = new Date();
    const formatDate = (offsetDays: number) => {
      const d = new Date(today);
      d.setDate(d.getDate() + offsetDays);
      return d.toISOString().split('T')[0];
    };

    const initialTasks: Partial<Task>[] = [
      {
        userId,
        title: 'Review AbleSpace IEP Goal Tracking Flow',
        description: 'Analyze the student progress data recording interface from the Caseload tab and document trial entry interaction patterns.',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.HIGH,
        category: TaskCategory.RESEARCH,
        dueDate: formatDate(0), // Due Today
        sortOrder: 1,
      },
      {
        userId,
        title: 'Design Dark Mode Theme System Tokens',
        description: 'Configure HSL color palette, CSS variables, and seamless contrast styles for dark theme dashboard components.',
        status: TaskStatus.COMPLETED,
        priority: TaskPriority.MEDIUM,
        category: TaskCategory.DESIGN,
        dueDate: formatDate(-2),
        sortOrder: 2,
      },
      {
        userId,
        title: 'Implement REST CRUD API Endpoints in NestJS',
        description: 'Build robust controllers, services, DTO validators, and authentication guards for task management.',
        status: TaskStatus.COMPLETED,
        priority: TaskPriority.HIGH,
        category: TaskCategory.DEVELOPMENT,
        dueDate: formatDate(-1),
        sortOrder: 3,
      },
      {
        userId,
        title: 'Add Drag & Drop Kanban Board View',
        description: 'Provide an alternative column view (To Do, In Progress, Completed) alongside the classic list view for enhanced task triage.',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.MEDIUM,
        category: TaskCategory.DEVELOPMENT,
        dueDate: formatDate(2),
        sortOrder: 4,
      },
      {
        userId,
        title: 'Conduct Responsive & Mobile UI QA Audit',
        description: 'Verify touch target sizes, drawer navigation, modal responsiveness, and zero horizontal scrolling on mobile viewports.',
        status: TaskStatus.TODO,
        priority: TaskPriority.LOW,
        category: TaskCategory.DOCUMENTATION,
        dueDate: formatDate(4),
        sortOrder: 5,
      },
      {
        userId,
        title: 'Finalize Part 2 Caseload Product Analysis Report',
        description: 'Compile recommendations on one-handed mobile tally, voice-to-text clinical notes, and Medicaid billing automation.',
        status: TaskStatus.TODO,
        priority: TaskPriority.HIGH,
        category: TaskCategory.RESEARCH,
        dueDate: formatDate(5),
        sortOrder: 6,
      },
    ];

    const tasks = this.taskRepository.create(initialTasks);
    return this.taskRepository.save(tasks);
  }
}
