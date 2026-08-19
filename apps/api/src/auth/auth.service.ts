import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';
import { IJwtPayload, IGuestLoginResponse } from '@ablespace/shared';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async guestLogin(): Promise<IGuestLoginResponse> {
    const guestUser = await this.usersService.createGuestUser();
    const payload: IJwtPayload = {
      sub: guestUser.id,
      role: guestUser.role,
      displayName: guestUser.displayName,
    };

    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      user: {
        id: guestUser.id,
        email: guestUser.email,
        displayName: guestUser.displayName,
        role: guestUser.role,
        themePreference: guestUser.themePreference,
        lastLoginAt: guestUser.lastLoginAt.toISOString(),
        createdAt: guestUser.createdAt.toISOString(),
        updatedAt: guestUser.updatedAt.toISOString(),
      },
    };
  }

  async validateUser(userId: string): Promise<User> {
    return this.usersService.findById(userId);
  }
}
