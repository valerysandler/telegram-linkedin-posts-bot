import "dotenv/config";

export const config = {
  telegram: {
    token: process.env.TELEGRAM_TOKEN,
    chatId: process.env.TELEGRAM_CHAT_ID
  },
  openai: {
    apiKey: process.env.OPENAI_API_KEY
  },
  linkedin: {
    accessToken: process.env.LINKEDIN_ACCESS_TOKEN,
    clientId: process.env.LINKEDIN_CLIENT_ID,
    clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
    redirectUri: process.env.LINKEDIN_REDIRECT_URI
  }
};

// Проверка обязательных переменных
const requiredEnvVars = [
  'TELEGRAM_TOKEN',
  'OPENAI_API_KEY',
  'LINKEDIN_ACCESS_TOKEN'
];

export function validateConfig() {
  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
  if (missingVars.length > 0) {
    throw new Error(`Missing required environment variables: ${missingVars.join(', ')}`);
  }
}
