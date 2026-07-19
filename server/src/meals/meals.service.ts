import {Injectable, NotFoundException} from '@nestjs/common';
import { CreateMealDto } from './dto/create-meal.dto';
import { PrismaService } from '../prisma/prisma.service';
import {UpdateMealDto} from "./dto/update-meal.dto";

@Injectable()
export class MealsService {

    constructor(private readonly prismaService: PrismaService) {}

    async findOne(id: string) {
        const meal = this.prismaService.meals.findUnique({
            where: { id }
        })

        if (!meal) {
            throw new NotFoundException('Прийом їжі не знайдено');
        }

        return meal;
    }

    async create(dto: CreateMealDto) {
        const { daily_log_id, name, calories, protein, fats, carbs} = dto;

        return this.prismaService.$transaction(async (tx) => {
            const meal = await tx.meals.create({
                data: {
                    daily_log_id,
                    name,
                    calories,
                    protein,
                    fats,
                    carbs
                }
            })

            await tx.daily_logs.update({
                where: { id: daily_log_id },
                data: {
                    total_calories: {
                        increment: calories
                    }
                }
            })

            return meal;
        })
    }

    async update(id: string, dto: UpdateMealDto) {
        return this.prismaService.$transaction(async (tx) => {
            const existingMeal = await tx.meals.findUnique({
                where: { id }
            });

            if (!existingMeal) {
                return new NotFoundException("Запису не існує!");
            }

            const updatedMeal = await tx.meals.update({
                where: { id },
                data: dto
            })

            if (dto.calories !== undefined && dto.calories !== existingMeal.calories) {
                const diff = dto.calories - existingMeal.calories;

                await tx.daily_logs.update({
                    where: { id: existingMeal.daily_log_id },
                    data: {
                        total_calories: {
                            increment: diff
                        }
                    }
                })
            }

            return updatedMeal;
        })
    }


    async delete(id: string) {
        return this.prismaService.$transaction(async (tx) => {
            const meal = await tx.meals.findUnique({
                where: { id }
            });

            if (!meal) {
                return new NotFoundException("Запис не існує!");
            }

            await tx.meals.delete({
                where: { id }
            });

            await tx.daily_logs.update({
                where: { id: meal.daily_log_id },
                data: {
                    total_calories: {
                        decrement: meal.calories
                    }
                }
            });

            return { success: true }
        })
    }
}
