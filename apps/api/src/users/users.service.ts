import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { ThemeMode, UserRole } from '@ablespace/shared';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async createGuestUser(): Promise<User> {
    const randomGuestId = Math.floor(1000 + Math.random() * 9000);
    const guestUser = this.userRepository.create({
      displayName: `Guest User #${randomGuestId}`,
      role: UserRole.GUEST,
      themePreference: ThemeMode.LIGHT,
      lastLoginAt: new Date(),
    });

    return this.userRepository.save(guestUser);
  }

  async findById(id: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }
    return user;
  }

  async updateTheme(id: string, themePreference: ThemeMode): Promise<User> {
    const user = await this.findById(id);
    user.themePreference = themePreference;
    return this.userRepository.save(user);
  }

  async updateLastLogin(id: string): Promise<void> {
    await this.userRepository.update(id, { lastLoginAt: new Date() });
  }
}
