import { IUser } from './user.types';
import { UserRole } from '../constants/task.constants';

export interface IJwtPayload {
  sub: string;
  role: UserRole;
  displayName: string;
  iat?: number;
  exp?: number;
}

export interface IGuestLoginResponse {
  accessToken: string;
  user: IUser;
}

export interface IAuthSession {
  user: IUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
