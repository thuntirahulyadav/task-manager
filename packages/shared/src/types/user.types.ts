import { ThemeMode, UserRole } from '../constants/task.constants';

export interface IUser {
  id: string;
  email: string | null;
  displayName: string;
  role: UserRole;
  themePreference: ThemeMode;
  lastLoginAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface IUpdateThemeInput {
  themePreference: ThemeMode;
}
