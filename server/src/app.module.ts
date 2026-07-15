import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './user/user.module';
import { CalculatorModule } from './calculator/calculator.module';
import { DailyLogsModule } from './daily_logs/daily_logs.module';
import { MealsModule } from './meals/meals.module';

@Module({
  imports: [PrismaModule, UserModule, CalculatorModule, DailyLogsModule, MealsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
