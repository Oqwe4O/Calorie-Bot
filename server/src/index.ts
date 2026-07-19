import TelegramApi from 'node-telegram-bot-api';
import dotenv from 'dotenv';
import { askGemini, askGeminiWithImage } from './AI/AIConfig';

dotenv.config();

const token = process.env.BOT_TOKEN || '';
const bot = new TelegramApi(token, { polling: true });

bot.on('polling_error', (error) => {
    console.error('Помилка Polling:', error.message);
});

bot.on('text', async (msg) => {
    const text = msg.text || '';
    const chatId = msg.chat.id;

    console.log(msg);

    if (text === '/start') {
        return bot.sendMessage(chatId, 'Вітаю! Надішліть мені інгредієнти та їх кількість, і я допоможу вам розрахувати калорійність вашої страви!');
    }

    try {
            const aiResponse = await askGemini(text);
            return bot.sendMessage(chatId, aiResponse, { parse_mode: 'HTML' });
    } catch (error) {
            console.error('askGemini error:', error);
            return bot.sendMessage(chatId, 'Помилка при зверненні до AI-сервісу. Спробуйте пізніше.');
        }
});

bot.on('photo', async (msg) => {
    const chatId = msg.chat.id;
    const photoArray = msg.photo;
    console.log('Received photo:', photoArray);
    
    if (!photoArray || photoArray.length == 0) {
        return;
    }

    const prompt = msg.caption || `Проаналізуй це фото страви. Назви ймовірні інгредієнти та надай приблизний розрахунок калорій.`
    const fileId = photoArray[photoArray.length-1].file_id;

    try {
        const loadingMessage = await bot.sendMessage(chatId, `Обробляю фото... Це може зайняти кілька секунд.`);
        const fileLink = await bot.getFileLink(fileId);

        const response = await fetch(fileLink);
        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const aiResponse = await askGeminiWithImage(prompt, buffer, 'image/jpeg');

        await bot.sendMessage(chatId, aiResponse, { parse_mode: 'HTML' });
        await bot.deleteMessage(chatId, loadingMessage.message_id);

    } catch (error) {
        console.error('Error processing photo:', error);
        await bot.sendMessage(chatId, 'Помилка при обробці фото. Спробуйте пізніше.');
    }
});