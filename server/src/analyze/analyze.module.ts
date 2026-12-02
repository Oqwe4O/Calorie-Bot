import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { AnalyzeService } from './analyze.service';
import { AnalyzeController } from './analyze.controller';

@Module({
  imports: [
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: 60 * 60 * 1000, limit: 20 }],
      errorMessage: 'Забагато запитів до ШІ. Спробуйте пізніше.',
      getTracker: (req: Record<string, any>) => req.telegramId ?? req.ip,
    }),
  ],
  controllers: [AnalyzeController],
  providers: [AnalyzeService],
})
export class AnalyzeModule {}
