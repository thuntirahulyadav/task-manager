import { IsNotEmpty, IsString, IsOptional, IsEnum, MaxLength, IsDateString, IsInt } from 'class-validator';
import { TaskStatus, TaskPriority, TaskCategory } from '@ablespace/shared';

export class CreateTaskDto {
  @IsNotEmpty({ message: 'Task title is required' })
  @IsString({ message: 'Task title must be a string' })
  @MaxLength(255, { message: 'Task title cannot exceed 255 characters' })
  title: string;

  @IsOptional()
  @IsString({ message: 'Description must be a string' })
  description?: string;

  @IsOptional()
  @IsEnum(TaskStatus, { message: 'Status must be TODO, IN_PROGRESS, or COMPLETED' })
  status?: TaskStatus;

  @IsOptional()
  @IsEnum(TaskPriority, { message: 'Priority must be LOW, MEDIUM, or HIGH' })
  priority?: TaskPriority;

  @IsOptional()
  @IsString({ message: 'Category must be a string' })
  category?: string;

  @IsOptional()
  @IsDateString({}, { message: 'Due date must be a valid ISO date string (YYYY-MM-DD)' })
  dueDate?: string;

  @IsOptional()
  @IsInt({ message: 'Sort order must be an integer' })
  sortOrder?: number;
}
