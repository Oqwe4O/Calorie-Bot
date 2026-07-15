import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { createUserDto } from './dto/create-user.dto';
import { CalculatorService } from '../calculator/calculator.service';
import { updateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
    constructor(
        private readonly prismaService: PrismaService,
        private readonly calculatorService: CalculatorService
    ) {}

    async create(dto: createUserDto) {
        const { telegramId, gender, age, weight, height, activityLevel } = dto;
        const dailyCalories = this.calculatorService.calculateDailyCalories(weight, height, age, gender, activityLevel);


        const user = await this.prismaService.users.create({
            data: {
                telegram_id: telegramId,
                gender,
                age,
                weight,
                height,
                activity_level: activityLevel,
                calorie_goal: dailyCalories
            }
        });

        return user;
    }

    async update(telegramId: string, dto: updateUserDto) {
        const updatedUser = await this.prismaService.users.update({
            where: { telegram_id: telegramId },
            data: dto
        })

        return updatedUser;
    }
}
