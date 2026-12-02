import { BadGatewayException, Injectable, UnprocessableEntityException } from '@nestjs/common';
import { analyzeMeal, MealAnalysis } from '../ai/gemini';
import 'multer';

@Injectable()
export class AnalyzeService {
    async analyzeText(text: string) {
        return this.analyze(() => analyzeMeal(text));
    }

    async analyzePhoto(file: Express.Multer.File) {
        return this.analyze(() => analyzeMeal(undefined, { buffer: file.buffer, mimeType: file.mimetype }));
    }

    private async analyze(request: () => Promise<MealAnalysis>) {
        let result: MealAnalysis;

        try {
            result = await request();
        } catch (error) {
            console.error('Помилка аналізу Gemini:', error);
            throw new BadGatewayException('ШІ-сервіс тимчасово недоступний');
        }

        if (!result.recognized || !result.name) {
            throw new UnprocessableEntityException('Страву не розпізнано');
        }

        return {
            name: result.name,
            portion: Math.round(result.portion),
            calories: Math.round(result.calories),
            protein: Math.round(result.protein),
            fats: Math.round(result.fats),
            carbs: Math.round(result.carbs),
            ingredients: result.ingredients ?? [],
            confidence: Math.min(100, Math.max(0, Math.round(result.confidence)))
        };
    }
}
