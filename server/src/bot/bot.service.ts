import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { createHash } from 'crypto';
import TelegramApi, { type Message, type Update } from 'node-telegram-bot-api';
import { askGemini, askGeminiWithImage } from '../ai/gemini';

const COOLDOWN = 5000;

@Injectable()
export class BotService implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(BotService.name);
    private bot: TelegramApi | null = null;
    private lastRequest = new Map<number, number>();

    readonly webhookMode = !!process.env.VERCEL;

    async onModuleInit() {
        const token = process.env.BOT_TOKEN;

        if (!token || process.env.BOT_ENABLED === 'false') {
            this.logger.warn('Бот вимкнений');
            return;
        }

        if (this.webhookMode) {
            this.bot = new TelegramApi(token);
            await this.setWebhook();
            return;
        }

        this.bot = new TelegramApi(token, { polling: true });
        this.bot.on('polling_error', (error) => this.logger.error(error.message));
        this.bot.on('message', (msg) => this.handleMessage(msg).catch((e) => this.logger.error(e)));

        await this.setMenuButton();
    }

    async onModuleDestroy() {
        if (!this.webhookMode) await this.bot?.stopPolling();
    }

    get webhookSecret() {
        return createHash('sha256')
            .update(process.env.BOT_TOKEN ?? '')
            .digest('hex')
            .slice(0, 32);
    }

    async handleUpdate(update: Update) {
        if (this.bot && update.message) await this.handleMessage(update.message);
    }

    private getWebAppUrl() {
        const url = process.env.WEBAPP_URL;
        return url?.startsWith('https://') ? url.replace(/\/$/, '') : null;
    }

    private async setWebhook() {
        const appUrl = this.getWebAppUrl();
        if (!this.bot || !appUrl) return;

        const url = `${appUrl}/api/bot/webhook`;

        try {
            const info = await this.bot.getWebHookInfo();
            if (info.url === url) return;

            await this.bot.setWebHook(url, { secret_token: this.webhookSecret });
            await this.setMenuButton();
        } catch (error) {
            this.logger.error('Не вдалося поставити webhook', error);
        }
    }

    private async setMenuButton() {
        const url = this.getWebAppUrl();
        if (!this.bot || !url) return;

        try {
            await this.bot.setChatMenuButton({
                menu_button: { type: 'web_app', text: 'Щоденник', web_app: { url } },
            });
        } catch (error) {
            this.logger.error('Не вдалося поставити кнопку меню', error);
        }
    }

    private tooFast(chatId: number) {
        const now = Date.now();

        if (now - (this.lastRequest.get(chatId) ?? 0) < COOLDOWN) {
            return true;
        }

        this.lastRequest.set(chatId, now);
        return false;
    }

    private async send(chatId: number, text: string) {
        try {
            await this.bot!.sendMessage(chatId, text, { parse_mode: 'HTML' });
        } catch {
            await this.bot!.sendMessage(chatId, text.replace(/<[^>]+>/g, ''));
        }
    }

    private async handleMessage(msg: Message) {
        if (msg.photo?.length) return this.onPhoto(msg);
        if (msg.text) return this.onText(msg);
    }

    private async onText(msg: Message) {
        const text = msg.text || '';
        const chatId = msg.chat.id;

        if (text === '/start') {
            const url = this.getWebAppUrl();

            await this.bot!.sendMessage(
                chatId,
                'Вітаю! Надішліть мені фото страви або її опис, і я порахую калорійність. Щоденник харчування відкривається кнопкою нижче.',
                url ? { reply_markup: { inline_keyboard: [[{ text: '📊 Відкрити щоденник', web_app: { url } }]] } } : undefined,
            );
            return;
        }

        if (text.startsWith('/')) return;

        if (this.tooFast(chatId)) {
            await this.bot!.sendMessage(chatId, 'Зачекайте кілька секунд перед наступним запитом.');
            return;
        }

        const answer = await askGemini(text.slice(0, 1000));
        await this.send(chatId, answer);
    }

    private async onPhoto(msg: Message) {
        const chatId = msg.chat.id;
        const photos = msg.photo!;

        if (this.tooFast(chatId)) {
            await this.bot!.sendMessage(chatId, 'Зачекайте кілька секунд перед наступним запитом.');
            return;
        }

        const prompt = msg.caption || 'Проаналізуй це фото страви. Назви ймовірні інгредієнти та надай приблизний розрахунок калорій.';
        const fileId = photos[photos.length - 1].file_id;
        const loading = await this.bot!.sendMessage(chatId, 'Обробляю фото... Це може зайняти кілька секунд.');

        try {
            const fileLink = await this.bot!.getFileLink(fileId);
            const response = await fetch(fileLink);
            const buffer = Buffer.from(await response.arrayBuffer());

            const answer = await askGeminiWithImage(prompt, buffer, 'image/jpeg');
            await this.send(chatId, answer);
        } catch (error) {
            this.logger.error(error);
            await this.bot!.sendMessage(chatId, 'Помилка при обробці фото. Спробуйте пізніше.');
        } finally {
            await this.bot!.deleteMessage(chatId, loading.message_id).catch(() => {});
        }
    }
}
