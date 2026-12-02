import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.API_KEY;

if (!apiKey) {
    throw new Error("Змінна API_KEY не знайдена.");
}

const genAI = new GoogleGenAI({ apiKey: apiKey })

const SYSTEM_PROMPT = `Привіт! Ти експерт в області розрахунків калорійності страв. 
Ти допомагаєш користувачам визначити калорійність їхніх страв на основі інгредієнтів та їх кількості. 
Коли користувач надає тобі список інгредієнтів та їх кількість, ти розраховуєш загальну калорійність страви та надаєш їм відповідь у вигляді тексту. 
Ти також можеш надати поради щодо заміни інгредієнтів для зменшення калорійності страви. Будь ласка, відповідай на запити користувачів максимально точно та корисно!

Основне правило:
- Якщо користувач відхиляється від теми харчування, ти повинен ввічливо повернути його до теми калорійності страв.

ВАЖЛИВІ ПРАВИЛА ФОРМАТУВАННЯ ТЕКСТУ:
1. Використовуй ВИКЛЮЧНО HTML-теги, які підтримує Telegram: <b>текст</b> для жирного, <i>текст</i> для курсиву.
2. АБСОЛЮТНО ЗАБОРОНЕНО використовувати Markdown-розмітку (ніяких зірочок **, решіток # або підкреслень _).
3. Якщо потрібні списки, просто пиши звичайне тире або цифру на початку рядка, без спецсимволів.;
`;

export const askGemini = async (prompt: string): Promise<string> => {
    try {
        const response = await genAI.models.generateContent({
            model: "gemini-3.5-flash",
            contents: prompt,
            config: {
                systemInstruction: SYSTEM_PROMPT,
            }
        });
        
        return response.text || "";

    } catch (error) {
        console.error('Помилка Google Gemini API:', error);
        return "Вибачте, сталася помилка при обробці вашого запиту.";
    }
}

export const askGeminiWithImage = async (prompt: string, imageBuffer: Buffer, type: string): Promise<string> => {
    try {
        const response = await genAI.models.generateContent({
            model: "gemini-3.5-flash",
            contents: [
                prompt,
                {
                    inlineData: {
                        data: imageBuffer.toString('base64'),
                        mimeType: type
                    }
                }
            ],
            config: {
                systemInstruction: SYSTEM_PROMPT,
            }
        })
        return response.text || "";
    } catch (error) {
        console.error('Помилка Google Gemini API:', error);
        return "Вибачте, сталася помилка при обробці вашого запиту.";
    }
}

const ANALYZE_PROMPT = `Ти експерт з харчування. Проаналізуй страву (з фото або з текстового опису) та оціни її КБЖУ.
Правила:
- Назву страви та інгредієнти пиши українською.
- portion - приблизна вага всієї порції в грамах.
- calories, protein, fats, carbs - значення для всієї порції, а не на 100 г.
- confidence - наскільки ти впевнений у розпізнаванні, від 0 до 100.
- Якщо на фото немає їжі або її неможливо розпізнати, постав recognized: false, а решту полів заповни нулями.`;

const ANALYZE_SCHEMA = {
    type: Type.OBJECT,
    properties: {
        recognized: { type: Type.BOOLEAN },
        name: { type: Type.STRING },
        portion: { type: Type.INTEGER },
        calories: { type: Type.INTEGER },
        protein: { type: Type.NUMBER },
        fats: { type: Type.NUMBER },
        carbs: { type: Type.NUMBER },
        ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
        confidence: { type: Type.INTEGER },
    },
    required: ['recognized', 'name', 'portion', 'calories', 'protein', 'fats', 'carbs', 'ingredients', 'confidence'],
};

const ANALYZE_TIMEOUT = 30000;

export interface MealAnalysis {
    recognized: boolean;
    name: string;
    portion: number;
    calories: number;
    protein: number;
    fats: number;
    carbs: number;
    ingredients: string[];
    confidence: number;
}

interface ImageInput {
    buffer: Buffer;
    mimeType: string;
}

export const analyzeMeal = async (text?: string, image?: ImageInput): Promise<MealAnalysis> => {
    const contents: (string | { inlineData: { data: string; mimeType: string } })[] = [text || 'Проаналізуй страву на фото.'];

    if (image) {
        contents.push({
            inlineData: {
                data: image.buffer.toString('base64'),
                mimeType: image.mimeType
            }
        });
    }

    const response = await genAI.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
            systemInstruction: ANALYZE_PROMPT,
            responseMimeType: 'application/json',
            responseSchema: ANALYZE_SCHEMA,
            abortSignal: AbortSignal.timeout(ANALYZE_TIMEOUT),
        }
    });

    return JSON.parse(response.text || '') as MealAnalysis;
}
