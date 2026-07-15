import { Global, Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { CalculatorModule } from '../calculator/calculator.module';

@Module({
  imports: [PrismaModule, CalculatorModule],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
