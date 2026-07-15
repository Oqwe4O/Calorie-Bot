import { Injectable } from '@nestjs/common';
import { CreateMealDto } from './dto/create-meal.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MealsService {

    constructor(private readonly prismaService: PrismaService) {}

    async create(dto: CreateMealDto) {
        const { daily_log_id, name, calories, protein, fats, carbs} = dto;

        return await this.prismaService.meals.create({
            data: {
                daily_log_id,
                name,
                calories,
                protein,
                fats,
                carbs
            }
        })
    }
}
