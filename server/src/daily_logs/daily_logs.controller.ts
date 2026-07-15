import { Controller, Post, Get, Body, Param, Query, ParseUUIDPipe } from '@nestjs/common';
import { DailyLogsService } from './daily_logs.service';
import { CreateDailyLogDto } from './dto/create-daily_log.dto';
import { GetDailyLogQueryDto } from './dto/get-daily_log.dto';

@Controller('daily-logs')
export class DailyLogsController {
  constructor(private readonly dailyLogsService: DailyLogsService) {}

  @Get(':userId')
  getDailyLog(@Param('userId', ParseUUIDPipe) user_id: string, @Query() dto: GetDailyLogQueryDto) {
    return this.dailyLogsService.findByDate(user_id, dto);
  }

  @Post()
  createDailyLog(@Body() dto: CreateDailyLogDto) {
    return this.dailyLogsService.create(dto);
  }
}