import { Body, Controller, Delete, Get, Param, Patch, Post, ParseUUIDPipe, UseGuards } from '@nestjs/common';
import { MealsService } from './meals.service';
import { CreateMealDto } from "./dto/create-meal.dto";
import { UpdateMealDto } from "./dto/update-meal.dto";
import { TelegramAuthGuard } from '../auth/telegram-auth.guard';
import { TelegramId } from '../auth/telegram-id.decorator';

@Controller('meals')
@UseGuards(TelegramAuthGuard)
export class MealsController {
  constructor(private readonly mealsService: MealsService) {}

  @Get(':id')
  findOne(@TelegramId() telegramId: string, @Param('id', ParseUUIDPipe) id: string) {
    return this.mealsService.findOne(telegramId, id);
  }

  @Post()
  create(@TelegramId() telegramId: string, @Body() dto: CreateMealDto) {
    return this.mealsService.create(telegramId, dto);
  }

  @Patch(':id')
  update(@TelegramId() telegramId: string, @Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateMealDto) {
    return this.mealsService.update(telegramId, id, dto);
  }

  @Delete(':id')
  delete(@TelegramId() telegramId: string, @Param('id', ParseUUIDPipe) id: string) {
    return this.mealsService.delete(telegramId, id);
  }
}