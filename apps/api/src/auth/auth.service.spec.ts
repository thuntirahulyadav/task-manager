import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/entities/user.entity';
import { UserRole, ThemeMode } from '@ablespace/shared';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: UsersService;
  let jwtService: JwtService;

  const mockUser: User = {
    id: 'guest-123-uuid',
    email: null,
    displayName: 'Guest User #1024',
    role: UserRole.GUEST,
    themePreference: ThemeMode.LIGHT,
    lastLoginAt: new Date(),
    tasks: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockUsersService = {
    createGuestUser: jest.fn().mockResolvedValue(mockUser),
    findById: jest.fn().mockResolvedValue(mockUser),
  };

  const mockJwtService = {
    sign: jest.fn().mockReturnValue('mock-jwt-token-12345'),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: mockUsersService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    usersService = module.get<UsersService>(UsersService);
    jwtService = module.get<JwtService>(JwtService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('guestLogin', () => {
    it('should create a guest user and return access token and user payload', async () => {
      const result = await service.guestLogin();

      expect(usersService.createGuestUser).toHaveBeenCalled();
      expect(jwtService.sign).toHaveBeenCalledWith({
        sub: mockUser.id,
        role: mockUser.role,
        displayName: mockUser.displayName,
      });
      expect(result).toHaveProperty('accessToken', 'mock-jwt-token-12345');
      expect(result.user).toHaveProperty('id', mockUser.id);
      expect(result.user).toHaveProperty('displayName', mockUser.displayName);
    });
  });

  describe('validateUser', () => {
    it('should return user from usersService.findById', async () => {
      const result = await service.validateUser(mockUser.id);
      expect(usersService.findById).toHaveBeenCalledWith(mockUser.id);
      expect(result).toEqual(mockUser);
    });
  });
});
