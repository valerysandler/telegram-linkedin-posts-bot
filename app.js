import "dotenv/config";
import { validateConfig } from "./src/config/index.js";

console.log("🚀 PostPilot application starting...");
console.log("📱 Initializing Telegram bot...");

// Проверка переменных окружения
try {
  validateConfig();
  console.log("✅ Environment variables validated");
} catch (error) {
  console.error("❌ Configuration error:", error.message);
  process.exit(1);
}

console.log("📡 Starting Telegram bot...");

// Импорт и запуск бота
console.log("🔄 Attempting to import telegram bot...");
import("./src/bot/telegram.js")
  .then((module) => {
    console.log("✅ Module imported successfully:", Object.keys(module));
    console.log("✅ PostPilot bot successfully started!");
    console.log("🎯 Bot is ready to generate LinkedIn posts!");
    console.log("💬 Send /ideas command to your Telegram bot to start!");
    console.log("⏹️  Press Ctrl+C to stop the bot");
    
    // Обработка завершения процесса
    process.on('SIGINT', () => {
      console.log("\n🛑 Stopping PostPilot bot...");
      process.exit(0);
    });
    
    process.on('SIGTERM', () => {
      console.log("\n🛑 Stopping PostPilot bot...");
      process.exit(0);
    });
  })
  .catch((error) => {
    console.error("❌ Failed to start bot:", error.message);
    console.error("🔍 Error details:", error);
    console.error("📍 Stack trace:", error.stack);
    process.exit(1);
  });
