import {Body, Controller, Patch, Post, Get, UseGuards} from '@nestjs/common';
import { UserService } from './user.service';
import { createUserDto } from './dto/create-user.dto';
import { updateUserDto } from './dto/update-user.dto';
import { TelegramAuthGuard } from '../auth/telegram-auth.guard';
import { TelegramId } from '../auth/telegram-id.decorator';

@Controller('users')
@UseGuards(TelegramAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  async findMe(@TelegramId() telegramId: string) {
    return this.userService.findByTelegram(telegramId);
  }

  @Post()
  async create(@TelegramId() telegramId: string, @Body() dto: createUserDto) {
    return this.userService.create(telegramId, dto);
  }

  @Patch('me')
  async update(@TelegramId() telegramId: string, @Body() dto: updateUserDto) {
    return this.userService.update(telegramId, dto);
  }
}
