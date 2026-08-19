import { IsEnum, IsNotEmpty } from 'class-validator';
import { ThemeMode } from '@ablespace/shared';

export class UpdateThemeDto {
  @IsNotEmpty()
  @IsEnum(ThemeMode, { message: 'themePreference must be either "light", "dark", or "system"' })
  themePreference: ThemeMode;
}
