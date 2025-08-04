# 🤖 PostPilot

Telegram бот для автоматической генерации и публикации постов в LinkedIn с использованием OpenAI GPT-4o.

## 🚀 Возможности

- 💡 Генерация идей для постов в IT сфере
- ✍️ Создание постов на иврите для LinkedIn
- 📝 Редактирование сгенерированного контента
- 🔗 Автоматическая публикация в LinkedIn
- 🤖 Интерактивный интерфейс через Telegram
- 🔄 **Автоматическая проверка и обновление LinkedIn токена**
- 🛡️ **Защита от ошибок с истекшими токенами**

## 📁 Структура проекта

```
PostPilot/
├── 📄 app.js                     # Точка входа приложения
├── 📄 package.json               # Зависимости и скрипты
├── 🔐 .env                       # Переменные окружения
└── src/                          # Исходный код
    ├── bot/                      # Telegram бот
    │   └── telegram.js           # Основная логика бота
    ├── services/                 # Внешние сервисы
    │   ├── linkedin.js           # LinkedIn API
    │   ├── openai.js             # OpenAI для генерации идей
    │   └── posts.js              # Генерация постов
    ├── config/                   # Конфигурация
    │   └── index.js              # Настройки и валидация
    ├── utils/                    # Утилиты
    │   ├── auth.js               # LinkedIn OAuth
    │   └── tokenManager.js       # Управление токенами
```

## 🛠️ Установка

1. Клонируйте репозиторий:
   ```bash
   git clone <repository-url>
   cd PostPilot
   ```

2. Установите зависимости:
   ```bash
   npm install
   ```

3. Настройте переменные окружения:
   ```bash
   cp .env.example .env
   # Заполните .env файл своими ключами
   ```

4. Настройте переменные в `.env`:
   ```env
   TELEGRAM_TOKEN=your_telegram_bot_token
   OPENAI_API_KEY=your_openai_api_key
   LINKEDIN_ACCESS_TOKEN=your_linkedin_access_token
   LINKEDIN_CLIENT_ID=your_linkedin_client_id
   LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret
   LINKEDIN_REDIRECT_URI=http://localhost:3000/callback
   ```

## 🚀 Запуск

```bash
# Запуск бота
npm start

# Авторизация в LinkedIn (если нужно обновить токен)
npm run auth

# Тестирование токена
npm run test-token
```

## 💬 Использование

1. Откройте Telegram и найдите вашего бота
2. Отправьте команду `/ideas`
3. Выберите одну из предложенных идей (кнопки 1️⃣ 2️⃣ 3️⃣)
4. При необходимости отредактируйте пост (кнопка ✏️)
5. Опубликуйте в LinkedIn (кнопка ✅)

## 🤖 PostPilot

Telegram bot for automated LinkedIn post generation and publishing using OpenAI GPT-4o.

## 🚀 Features

- 💡 Generate post ideas for IT industry
- ✍️ Create posts in Hebrew for LinkedIn
- 📝 Edit generated content before publishing
- � Automatic LinkedIn post publishing
- 🤖 Interactive Telegram bot interface
- �🔄 **Automatic LinkedIn token validation and refresh**
- 🛡️ **Protection against expired token errors**

## 📁 Project Structure

```
PostPilot/
├── 📄 app.js                     # Application entry point
├── 📄 package.json               # Dependencies and scripts
├── 🔐 .env                       # Environment variables
└── src/                          # Source code
    ├── bot/                      # Telegram bot
    │   └── telegram.js           # Main bot logic
    ├── services/                 # External services
    │   ├── linkedin.js           # LinkedIn API
    │   ├── openai.js             # OpenAI for idea generation
    │   └── posts.js              # Post generation
    ├── config/                   # Configuration
    │   └── index.js              # Settings and validation
    └── utils/                    # Utilities
        ├── auth.js               # LinkedIn OAuth
        └── tokenManager.js       # Token management
```

## 🛠️ Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd PostPilot
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Fill in your API keys in the .env file
   ```

4. Configure variables in `.env`:
   ```env
   TELEGRAM_TOKEN=your_telegram_bot_token
   OPENAI_API_KEY=your_openai_api_key
   LINKEDIN_ACCESS_TOKEN=your_linkedin_access_token
   LINKEDIN_CLIENT_ID=your_linkedin_client_id
   LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret
   LINKEDIN_REDIRECT_URI=http://localhost:3000/callback
   ```

## 🚀 Running

```bash
# Start the bot
npm start

# LinkedIn authorization (if token needs refresh)
npm run auth

# Test token validity
npm run test-token
```

## 💬 Usage

1. Open Telegram and find your bot
2. Send the `/ideas` command
3. Choose one of the suggested ideas (buttons 1️⃣ 2️⃣ 3️⃣)
4. Edit the post if needed (✏️ button)
5. Publish to LinkedIn (✅ button)

### 🔄 Automatic token refresh:
- When token expires, bot automatically sends a refresh link to chat
- Click the link to authorize with LinkedIn
- After authorization, use "🔄 נסה לפרסם שוב" button to retry publishing

## 🔧 Development

- `npm start` - run in production mode
- `npm run dev` - run in development mode
- `npm run auth` - LinkedIn authorization server
- `npm run test-token` - test token validity
- `npm run invalidate-token` - invalidate token for testing
- `npm run restore-token` - restore original token

## 📋 Requirements

- Node.js 18+
- Telegram Bot Token
- OpenAI API Key
- LinkedIn API access

## 🔒 Security

- **Never commit .env file** - it contains secret keys
- Use `.env.example` as template for other developers
- Regularly update LinkedIn tokens through built-in system
- Store backups of important tokens in secure location

## 🎯 Key Features

- Content generation in Hebrew
- Focus on IT and technology topics
- Interactive interface with buttons
- Ability to edit before publishing
- **Automatic token validation before publishing**
- **Automatic token refresh through browser**
- **Protection against expired token errors**
- Error handling and logging

## 🔧 Разработка

- `npm start` - запуск в обычном режиме
- `npm run dev` - запуск в режиме разработки
- `npm run auth` - сервер авторизации LinkedIn
- `npm run test-token` - тестирование валидности токена
- `npm run invalidate-token` - сделать токен недействительным для тестирования
- `npm run restore-token` - восстановить оригинальный токен

## 📋 Требования

- Node.js 18+
- Telegram Bot Token
- OpenAI API Key
- LinkedIn API доступ

## 🔒 Безопасность

- **Никогда не коммитьте .env файл** - он содержит секретные ключи
- Используйте `.env.example` как шаблон для других разработчиков
- Регулярно обновляйте токены LinkedIn через встроенную систему
- Храните резервные копии важных токенов в безопасном месте

## 🎯 Особенности

- Генерация контента на иврите
- Фокус на IT и технологические темы
- Интерактивный интерфейс с кнопками
- Возможность редактирования перед публикацией
- **Автоматическая проверка токена перед публикацией**
- **Автоматическое обновление токена через браузер**
- **Защита от ошибок с истекшими токенами**
- Обработка ошибок и логирование
