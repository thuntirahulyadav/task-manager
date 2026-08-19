import { IsOptional, IsString, IsEnum, IsIn } from 'class-validator';
import { TaskStatus, TaskPriority } from '@ablespace/shared';

export class TaskQueryDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @IsOptional()
  @IsEnum(TaskPriority)
  priority?: TaskPriority;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsIn(['dueDate', 'priority', 'createdAt', 'title', 'sortOrder'])
  sortBy?: 'dueDate' | 'priority' | 'createdAt' | 'title' | 'sortOrder';

  @IsOptional()
  @IsIn(['ASC', 'DESC', 'asc', 'desc'])
  sortOrder?: 'ASC' | 'DESC' | 'asc' | 'desc';
}
