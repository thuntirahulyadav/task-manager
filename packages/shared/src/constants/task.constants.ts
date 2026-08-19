export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

export enum TaskCategory {
  DESIGN = 'Design',
  DEVELOPMENT = 'Development',
  RESEARCH = 'Research',
  DOCUMENTATION = 'Documentation',
  MARKETING = 'Marketing',
  GENERAL = 'General',
}

export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark',
  SYSTEM = 'system',
}

export enum UserRole {
  GUEST = 'GUEST',
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export const TASK_CATEGORIES = [
  TaskCategory.DESIGN,
  TaskCategory.DEVELOPMENT,
  TaskCategory.RESEARCH,
  TaskCategory.DOCUMENTATION,
  TaskCategory.MARKETING,
  TaskCategory.GENERAL,
] as const;

export const TASK_PRIORITIES = [
  TaskPriority.LOW,
  TaskPriority.MEDIUM,
  TaskPriority.HIGH,
] as const;

export const TASK_STATUSES = [
  TaskStatus.TODO,
  TaskStatus.IN_PROGRESS,
  TaskStatus.COMPLETED,
] as const;
