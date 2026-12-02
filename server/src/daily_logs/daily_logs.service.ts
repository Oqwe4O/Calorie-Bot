import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDailyLogDto } from './dto/create-daily_log.dto';
import { GetDailyLogQueryDto } from './dto/get-daily_log.dto';
import { GetMonthQueryDto } from './dto/get-month.dto';
import { meals } from '../generated/prisma/client';

@Injectable()
export class DailyLogsService {
    constructor(private readonly prismaService: PrismaService) {}

    async create(telegramId: string, dto: CreateDailyLogDto) {

        const { date } = dto;

        const logDate = new Date(date);
        logDate.setUTCHours(0, 0, 0, 0);

        const existingLog = await this.prismaService.daily_logs.findFirst({
            where: {
                users: { telegram_id: telegramId },
                date: logDate
            }
        });

        if (existingLog) {
            return existingLog;
        }

        return await this.prismaService.daily_logs.create({
            data: {
                users: { connect: { telegram_id: telegramId } },
                date: logDate
            }
        })
    }

    async findByDate(telegramId: string, dto: GetDailyLogQueryDto) {
        const { date } = dto;

        const logDate = new Date(date);
        logDate.setUTCHours(0, 0, 0, 0);

        const log = await this.prismaService.daily_logs.findFirst({
            where: {
                users: { telegram_id: telegramId },
                date: logDate
            },
            include: {
                meals: {
                    orderBy: { created_at: 'asc' }
                }
            }
        });

        return {
            id: log?.id ?? null,
            date: logDate.toISOString().slice(0, 10),
            total_calories: log?.total_calories ?? 0,
            total_protein: Math.round(Number(log?.total_protein ?? 0)),
            total_fats: Math.round(Number(log?.total_fats ?? 0)),
            total_carbs: Math.round(Number(log?.total_carbs ?? 0)),
            meals: (log?.meals ?? []).map((meal) => this.toMealResponse(meal))
        };
    }

    async findByMonth(telegramId: string, dto: GetMonthQueryDto) {
        const [year, month] = dto.month.split('-').map(Number);

        const logs = await this.prismaService.daily_logs.findMany({
            where: {
                users: { telegram_id: telegramId },
                date: {
                    gte: new Date(Date.UTC(year, month - 1, 1)),
                    lt: new Date(Date.UTC(year, month, 1))
                }
            },
            orderBy: { date: 'asc' }
        });

        return logs.map((log) => ({
            date: log.date.toISOString().slice(0, 10),
            total_calories: log.total_calories ?? 0
        }));
    }

    private toMealResponse(meal: meals) {
        return {
            ...meal,
            protein: Number(meal.protein ?? 0),
            fats: Number(meal.fats ?? 0),
            carbs: Number(meal.carbs ?? 0)
        };
    }
}
