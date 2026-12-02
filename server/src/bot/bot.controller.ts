import { Body, Controller, ForbiddenException, Headers, HttpCode, Logger, Post } from '@nestjs/common';
import type { Update } from 'node-telegram-bot-api';
import { BotService } from './bot.service';

@Controller('bot')
export class BotController {
    private readonly logger = new Logger(BotController.name);

    constructor(private readonly botService: BotService) {}

    @Post('webhook')
    @HttpCode(200)
    async webhook(@Headers('x-telegram-bot-api-secret-token') secret: string, @Body() update: Update) {
        if (!this.botService.webhookMode || secret !== this.botService.webhookSecret) {
            throw new ForbiddenException();
        }

        try {
            await this.botService.handleUpdate(update);
        } catch (error) {
            this.logger.error(error);
        }

        return { ok: true };
    }
}
