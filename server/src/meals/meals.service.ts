import {Injectable, NotFoundException} from '@nestjs/common';
import { CreateMealDto } from './dto/create-meal.dto';
import { PrismaService } from '../prisma/prisma.service';
import {UpdateMealDto} from "./dto/update-meal.dto";
import {getMealType} from "../utils/mealType";

@Injectable()
export class MealsService {

    constructor(private readonly prismaService: PrismaService) {}
    
    async findOne(telegramId: string, id: string) {
        const meal = await this.prismaService.meals.findFirst({
            where: {
                id,
                daily_logs: { users: { telegram_id: telegramId } }
            }
        })

        if (!meal) {
            throw new NotFoundException('Прийом їжі не знайдено');
        }

        return meal;
    }

    async create(telegramId: string, dto: CreateMealDto) {
        const { date, name, calories, protein = 0, fats = 0, carbs = 0, meal_type } = dto;

        const finalMealType = meal_type ? meal_type : getMealType();

        const user = await this.prismaService.users.findUnique({
            where: { telegram_id: telegramId }
        });

        if (!user) {
            throw new NotFoundException('Користувача не знайдено');
        }

        const logDate = new Date(date);
        logDate.setUTCHours(0, 0, 0, 0);

        return this.prismaService.$transaction(async (tx) => {
            const dailyLog = await tx.daily_logs.upsert({
                where: {
                    user_id_date: { user_id: user.id, date: logDate }
                },
                update: {},
                create: {
                    user_id: user.id,
                    date: logDate
                }
            });

            const meal = await tx.meals.create({
                data: {
                    daily_log_id: dailyLog.id,
                    name,
                    calories,
                    protein,
                    fats,
                    carbs,
                    meal_type: finalMealType
                }
            })

            await tx.daily_logs.update({
                where: { id: dailyLog.id },
                data: {
                    total_calories: {
                        increment: calories
                    },
                    total_protein: {
                        increment: protein
                    },
                    total_carbs: {
                        increment: carbs
                    },
                    total_fats: {
                        increment: fats
                    }
                }
            })

            return meal;
        })
    }

    async update(telegramId: string, id: string, dto: UpdateMealDto) {
        const existingMeal = await this.findOne(telegramId, id);

        return this.prismaService.$transaction(async (tx) => {
            const updatedMeal = await tx.meals.update({
                where: { id },
                data: dto
            });

            const oldCal = existingMeal.calories || 0;
            const oldProtein = existingMeal.protein ? Number(existingMeal.protein) : 0;
            const oldCarbs = existingMeal.carbs ? Number(existingMeal.carbs) : 0;
            const oldFats = existingMeal.fats ? Number(existingMeal.fats) : 0;

            const newCal = dto.calories ?? oldCal;
            const newProtein = dto.protein ?? oldProtein;
            const newCarbs = dto.carbs ?? oldCarbs;
            const newFats = dto.fats ?? oldFats;

            const caloriesDiff = newCal - oldCal;
            const proteinDiff = newProtein - oldProtein;
            const carbsDiff = newCarbs - oldCarbs;
            const fatsDiff = newFats - oldFats;

            if (caloriesDiff !== 0 || proteinDiff !== 0 || carbsDiff !== 0 || fatsDiff !== 0) {
                await tx.daily_logs.update({
                    where: { id: existingMeal.daily_log_id },
                    data: {
                        total_calories: { increment: caloriesDiff },
                        total_protein: { increment: proteinDiff },
                        total_carbs: { increment: carbsDiff },
                        total_fats: { increment: fatsDiff }
                    }
                });
            }

            return updatedMeal;
        });
    }

    async delete(telegramId: string, id: string) {
        const meal = await this.findOne(telegramId, id);

        return this.prismaService.$transaction(async (tx) => {
            await tx.meals.delete({
                where: { id }
            });

            await tx.daily_logs.update({
                where: { id: meal.daily_log_id },
                data: {
                    total_calories: {
                        decrement: meal.calories
                    },
                    total_protein: {
                        decrement: Number(meal.protein ?? 0)
                    },
                    total_carbs: {
                        decrement: Number(meal.carbs ?? 0)
                    },
                    total_fats: {
                        decrement: Number(meal.fats ?? 0)
                    }
                }
            });

            return { success: true }
        })
    }
}
