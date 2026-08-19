import { Controller, Patch, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateThemeDto } from './dto/update-theme.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from './entities/user.entity';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Patch('theme')
  async updateTheme(
    @CurrentUser() user: User,
    @Body() updateThemeDto: UpdateThemeDto,
  ) {
    return this.usersService.updateTheme(user.id, updateThemeDto.themePreference);
  }
}
