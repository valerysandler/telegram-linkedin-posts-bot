# 🤖 P- 💡 Generate post ideas for IT industry
- ✍️ Create posts in Hebrew for LinkedIn
- 📝 Edit generated content before publishing
- 🔗 Automatic LinkedIn post publishing
- 🤖 Interactive Telegram bot interface
- 🔄 **Automatic LinkedIn token validation and refresh**
- 🛡️ **Protection against expired token errors**t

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
