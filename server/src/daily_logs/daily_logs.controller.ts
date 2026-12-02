import { Controller, Post, Get, Body, Query, UseGuards } from '@nestjs/common';
import { DailyLogsService } from './daily_logs.service';
import { CreateDailyLogDto } from './dto/create-daily_log.dto';
import { GetDailyLogQueryDto } from './dto/get-daily_log.dto';
import { GetMonthQueryDto } from './dto/get-month.dto';
import { TelegramAuthGuard } from '../auth/telegram-auth.guard';
import { TelegramId } from '../auth/telegram-id.decorator';

@Controller('daily-logs')
@UseGuards(TelegramAuthGuard)
export class DailyLogsController {
  constructor(private readonly dailyLogsService: DailyLogsService) {}

  @Get()
  getDailyLog(@TelegramId() telegramId: string, @Query() dto: GetDailyLogQueryDto) {
    return this.dailyLogsService.findByDate(telegramId, dto);
  }

  @Get('month')
  getMonth(@TelegramId() telegramId: string, @Query() dto: GetMonthQueryDto) {
    return this.dailyLogsService.findByMonth(telegramId, dto);
  }

  @Post()
  createDailyLog(@TelegramId() telegramId: string, @Body() dto: CreateDailyLogDto) {
    return this.dailyLogsService.create(telegramId, dto);
  }
}