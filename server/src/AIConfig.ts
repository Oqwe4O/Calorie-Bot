import { GoogleGenAI } from '@google/genai';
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