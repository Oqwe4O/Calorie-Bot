import {Injectable, NotFoundException} from '@nestjs/common';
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

    async findByTelegram(telegramId: string) {
        const user = await this.prismaService.users.findUnique({
            where: { telegram_id: telegramId }
        });

        if (!user) {
            throw new NotFoundException('Користувача не знайдено');
        }

        return user;
    }

    async create(telegramId: string, dto: createUserDto) {
        const { gender, age, weight, height, activityLevel, goal } = dto;
        const dailyCalories = this.calculatorService.calculateDailyCalories(weight, height, age, gender, activityLevel, goal);
        const { proteinGoal, fatsGoal, carbsGoal } = this.calculatorService.calculateDailyPCF(dailyCalories, goal)


        const user = await this.prismaService.users.create({
            data: {
                telegram_id: telegramId,
                gender,
                age,
                weight,
                height,
                activity_level: activityLevel,
                goal,
                calorie_goal: dailyCalories,
                protein_goal: proteinGoal,
                fats_goal: fatsGoal,
                carbs_goal: carbsGoal,
            }
        });

        return user;
    }

    async update(telegramId: string, dto: updateUserDto) {

        const existingUser = await this.findByTelegram(telegramId);

        const currentData = {
            gender: dto.gender ?? existingUser.gender,
            age: dto.age ?? existingUser.age,
            weight: dto.weight ? Number(dto.weight) : Number(existingUser.weight),
            height: dto.height ? Number(dto.height) : Number(existingUser.height),
            activityLevel: dto.activityLevel ?? existingUser.activity_level,
            goal: dto.goal ?? existingUser.goal,
        };

        const dailyCalories = this.calculatorService.calculateDailyCalories(
            currentData.weight,
            currentData.height,
            currentData.age,
            currentData.gender,
            currentData.activityLevel,
            currentData.goal
        );

        const { proteinGoal, fatsGoal, carbsGoal } = this.calculatorService.calculateDailyPCF(
            dailyCalories,
            currentData.goal
        );

        const updatedUser = await this.prismaService.users.update({
            where: { telegram_id: telegramId },
            data: {
                gender: dto.gender,
                age: dto.age,
                weight: dto.weight,
                height: dto.height,
                activity_level: dto.activityLevel,
                goal: dto.goal,
                calorie_goal: dailyCalories,
                protein_goal: proteinGoal,
                fats_goal: fatsGoal,
                carbs_goal: carbsGoal,
            }
        });

        return updatedUser;
    }
}
