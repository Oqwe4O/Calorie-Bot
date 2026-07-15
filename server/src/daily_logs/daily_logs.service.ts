import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDailyLogDto } from './dto/create-daily_log.dto';
import { GetDailyLogQueryDto } from './dto/get-daily_log.dto';

@Injectable()
export class DailyLogsService {
    constructor(private readonly prismaService: PrismaService) {}

    async create(dto: CreateDailyLogDto) {

        const { userId, date } = dto;

        const logDate = new Date(date);
        logDate.setUTCHours(0, 0, 0, 0);

        const existingLog = await this.prismaService.daily_logs.findFirst({
            where: {
                user_id: userId,
                date: logDate
            }
        });

        if (existingLog) {
            return existingLog;
        }

        return await this.prismaService.daily_logs.create({
            data: {
                user_id: userId,
                date: logDate
            }
        })
    }

    async findByDate(user_id: string, dto: GetDailyLogQueryDto) {
        const { date } = dto;

        const logDate = new Date(date);
        logDate.setUTCHours(0, 0, 0, 0);

        const log = await this.prismaService.daily_logs.findFirst({
            where: {
                user_id: user_id,
                date: logDate
            },
            include: {
                meals: true
            }
        });

        if (!log) {
            throw new NotFoundException('Денний лог не знайдено для вказаної дати');
        }

        return log;
    }
}
