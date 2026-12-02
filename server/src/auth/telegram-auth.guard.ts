import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { createHmac, timingSafeEqual } from 'crypto';

const MAX_AUTH_AGE = 24 * 60 * 60;

@Injectable()
export class TelegramAuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const header: string = request.headers['authorization'] || '';

        if (!header && process.env.NODE_ENV === 'development' && process.env.DEV_TELEGRAM_ID) {
            request.telegramId = process.env.DEV_TELEGRAM_ID;
            return true;
        }

        if (!header.startsWith('tma ')) {
            throw new UnauthorizedException('Відсутні дані авторизації Telegram');
        }

        request.telegramId = this.validateInitData(header.slice(4));
        return true;
    }
    
    private validateInitData(initData: string): string {
        const params = new URLSearchParams(initData);
        const hash = params.get('hash');

        if (!hash) {
            throw new UnauthorizedException('Невалідний підпис initData');
        }

        params.delete('hash');

        const dataCheckString = [...params.entries()]
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([key, value]) => `${key}=${value}`)
            .join('\n');

        const secretKey = createHmac('sha256', 'WebAppData').update(process.env.BOT_TOKEN || '').digest();
        const calculatedHash = createHmac('sha256', secretKey).update(dataCheckString).digest('hex');

        const isValid = calculatedHash.length === hash.length
            && timingSafeEqual(Buffer.from(calculatedHash), Buffer.from(hash));

        if (!isValid) {
            throw new UnauthorizedException('Невалідний підпис initData');
        }

        const authDate = Number(params.get('auth_date'));
        if (!authDate || Date.now() / 1000 - authDate > MAX_AUTH_AGE) {
            throw new UnauthorizedException('Сесія Telegram застаріла, перезапустіть застосунок');
        }

        const user = JSON.parse(params.get('user') || '{}');
        if (!user.id) {
            throw new UnauthorizedException('Користувача Telegram не знайдено');
        }

        return String(user.id);
    }
}
