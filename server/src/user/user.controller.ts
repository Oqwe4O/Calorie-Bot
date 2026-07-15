import { Body, Controller, Patch, Post, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { createUserDto } from './dto/create-user.dto';
import { updateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async create(@Body() dto: createUserDto) {
    return this.userService.create(dto);
  }

  @Patch(`:telegramId`)
  async update(@Param('telegramId') telegramId: string, @Body() dto: updateUserDto) {
    return this.userService.update(telegramId, dto);
  }
}
