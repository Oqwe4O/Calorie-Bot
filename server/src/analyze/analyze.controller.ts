import { BadRequestException, Body, Controller, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import 'multer';
import { AnalyzeService } from './analyze.service';
import { AnalyzeTextDto } from './dto/analyze-text.dto';
import { ThrottlerGuard } from '@nestjs/throttler';
import { TelegramAuthGuard } from '../auth/telegram-auth.guard';

const MAX_PHOTO_SIZE = 10 * 1024 * 1024;

@Controller('analyze')
@UseGuards(TelegramAuthGuard, ThrottlerGuard)
export class AnalyzeController {
  constructor(private readonly analyzeService: AnalyzeService) {}

  @Post('text')
  analyzeText(@Body() dto: AnalyzeTextDto) {
    return this.analyzeService.analyzeText(dto.text);
  }

  @Post('photo')
  @UseInterceptors(FileInterceptor('photo', { limits: { fileSize: MAX_PHOTO_SIZE } }))
  analyzePhoto(@UploadedFile() file: Express.Multer.File) {
    if (!file || !file.mimetype.startsWith('image/')) {
      throw new BadRequestException('Потрібно завантажити фото');
    }

    return this.analyzeService.analyzePhoto(file);
  }
}
