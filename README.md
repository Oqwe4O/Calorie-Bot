# CalorieBot

Telegram Mini App для підрахунку калорій. Фоткаєш тарілку або пишеш, що з'їв, і Gemini повертає назву страви, вагу порції, калорії та БЖВ.

**Спробувати:** [@Calor_test_tracker_bot](https://t.me/Calor_test_tracker_bot), щоденник відкривається кнопкою «Щоденник» у боті.

Норма калорій і БЖВ рахується за формулою Міффліна-Сан Жора з урахуванням активності й цілі. Є щоденник харчування по днях і календар місяця, де видно дні з перевищенням норми. Тема підтягується з Telegram (світла/темна). Окремо працює бот: кидаєш йому фото страви й отримуєш розрахунок прямо в чаті.

## Стек

| Частина | Технології |
| --- | --- |
| Клієнт | React, TypeScript, Vite, TanStack Query, Zustand, Framer Motion, SCSS-модулі |
| Сервер | NestJS, Prisma, PostgreSQL |
| ШІ | Google Gemini |
| Telegram | Mini App, Bot API (node-telegram-bot-api) |
| UI-розробка | Storybook |

## Структура

```
client/src
  api/          запити до сервера
  components/   ui, layout, sections
  pages/        Dashboard, Profile, onboarding
  hooks/        useUser, тема і кнопка "назад" Telegram
  store/        стан онбордингу (Zustand)
  styles/       токени, глобальні стилі, модулі
server/src
  auth/         перевірка initData від Telegram
  user/         профіль
  calculator/   розрахунок норми калорій і БЖВ
  meals/        прийоми їжі
  daily_logs/   щоденник і календар місяця
  ai/           клієнт Gemini і промпти
  analyze/      ендпоінти аналізу фото й тексту
  bot/          Telegram-бот
```

## Локальний запуск

```bash
cd server
npm install
npx prisma migrate deploy
npm run start:dev
```

```bash
cd client
npm install
npm run dev
```

Поза Telegram клієнт працює від імені `DEV_TELEGRAM_ID`, якщо сервер запущений з `NODE_ENV=development`.

Storybook: `cd client && npm run storybook`.

## Змінні середовища

Серверні змінні лежать у `server/.env`, шаблон у `server/.env.example`.

| Змінна | Для чого |
| --- | --- |
| `BOT_TOKEN` | Токен бота від @BotFather, ним же перевіряється підпис initData |
| `API_KEY` | Ключ Google Gemini API |
| `DATABASE_URL` | Підключення до PostgreSQL |
| `WEBAPP_URL` | https-адреса Mini App для кнопки в боті |
| `CLIENT_URL` | Дозволений origin для CORS |
| `NODE_ENV` | `development` вмикає вхід без Telegram |
| `DEV_TELEGRAM_ID` | Telegram ID для локальної розробки |
| `BOT_ENABLED` | `false`, щоб запустити тільки API без бота |
| `PORT` | Порт сервера, за замовчуванням 3000 |

Клієнту потрібна одна змінна в `client/.env`:

| Змінна | Для чого |
| --- | --- |
| `VITE_API_URL` | Адреса сервера, за замовчуванням `http://localhost:3000` |
