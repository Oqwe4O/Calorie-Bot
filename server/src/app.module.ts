import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './user/user.module';
import { CalculatorModule } from './calculator/calculator.module';
import { DailyLogsModule } from './daily_logs/daily_logs.module';
import { MealsModule } from './meals/meals.module';
import { AnalyzeModule } from './analyze/analyze.module';
import { BotModule } from './bot/bot.module';

@Module({
    imports: [PrismaModule, UserModule, CalculatorModule, DailyLogsModule, MealsModule, AnalyzeModule, BotModule],
    controllers: [AppController],
})
export class AppModule {}
