import axios from "axios";
import fs from "fs";
import path from "path";
import { config } from "../config/index.js";

/**
 * Проверяет валидность LinkedIn токена
 */
export async function validateLinkedInToken() {
  try {
    const response = await axios.get("https://api.linkedin.com/v2/userinfo", {
      headers: { Authorization: `Bearer ${config.linkedin.accessToken}` }
    });
    
    console.log("✅ LinkedIn token is valid");
    return { isValid: true, userInfo: response.data };
  } catch (error) {
    if (error.response?.status === 401) {
      console.log("❌ LinkedIn token is invalid or expired");
      return { isValid: false, error: "Token expired or revoked" };
    }
    
    console.error("❌ Error checking LinkedIn token:", error.message);
    return { isValid: false, error: error.message };
  }
}

/**
 * Обновляет токен в .env файле
 */
export function updateTokenInEnv(newToken) {
  try {
    const envPath = path.resolve(process.cwd(), ".env");
    let envContent = fs.readFileSync(envPath, "utf8");
    
    // Обновляем токен в содержимом файла
    const tokenRegex = /^LINKEDIN_ACCESS_TOKEN=.*$/m;
    if (tokenRegex.test(envContent)) {
      envContent = envContent.replace(tokenRegex, `LINKEDIN_ACCESS_TOKEN=${newToken}`);
    } else {
      envContent += `\nLINKEDIN_ACCESS_TOKEN=${newToken}`;
    }
    
    // Записываем обновленный файл
    fs.writeFileSync(envPath, envContent);
    
    // Обновляем в памяти (для текущего процесса)
    process.env.LINKEDIN_ACCESS_TOKEN = newToken;
    config.linkedin.accessToken = newToken;
    
    console.log("✅ Token updated in .env file");
    return true;
  } catch (error) {
    console.error("❌ Error updating .env file:", error.message);
    return false;
  }
}

/**
 * Получает новый токен через OAuth с отправкой ссылки в Telegram
 */
export async function refreshLinkedInToken(bot, chatId) {
  return new Promise((resolve, reject) => {
    console.log("🔄 Starting token refresh process...");
    
    // Запускаем сервер авторизации в отдельном процессе
    import("child_process").then(({ spawn }) => {
      const authServer = spawn("node", ["src/utils/auth.js"], {
        stdio: "inherit",
        cwd: process.cwd()
      });
      
      console.log("🌐 OAuth server started at http://localhost:3000");
      
      // Отправляем ссылку в Telegram чат
      if (bot && chatId) {
        bot.sendMessage(chatId, `� תהליך עדכון אסימון LinkedIn התחיל!

🌐 לחץ על הקישור לעדכון:
👆 http://localhost:3000

📋 הוראות:
1. לחץ על הקישור למעלה
2. התחבר ל-LinkedIn
3. אשר את ההרשאות
4. חזור לכאן ונסה לפרסם שוב

⏰ הקישור יהיה זמין למשך 5 דקות.`);
      }
      
      // Слушаем событие обновления токена
      process.once("linkedin-token-updated", (newToken) => {
        console.log("✅ New token received:", newToken.substring(0, 20) + "...");
        
        // Уведомляем пользователя в Telegram
        if (bot && chatId) {
          bot.sendMessage(chatId, "✅ אסימון LinkedIn עודכן בהצלחה! כעת אפשר לפרסם.");
        }
        
        // Останавливаем сервер
        authServer.kill();
        
        // Обновляем токен в .env
        if (updateTokenInEnv(newToken)) {
          resolve(newToken);
        } else {
          reject(new Error("Failed to update token in .env"));
        }
      });
      
      // Обработка ошибок сервера
      authServer.on("error", (error) => {
        console.error("❌ Auth server error:", error);
        if (bot && chatId) {
          bot.sendMessage(chatId, "❌ שגיאה בשרת האימות. נסה שוב מאוחר יותר.");
        }
        reject(error);
      });
      
      // Таймаут на случай, если пользователь не авторизуется
      setTimeout(() => {
        authServer.kill();
        if (bot && chatId) {
          bot.sendMessage(chatId, "⏰ זמן האימות פג. נסה שוב לפרסם כדי להתחיל תהליך חדש.");
        }
        reject(new Error("Token refresh timeout (5 minutes)"));
      }, 5 * 60 * 1000);
    }).catch(reject);
  });
}

/**
 * Проверяет токен перед публикацией и обновляет при необходимости
 */
export async function ensureValidToken(bot = null, chatId = null) {
  console.log("🔍 Checking LinkedIn token validity...");
  
  const validation = await validateLinkedInToken();
  
  if (validation.isValid) {
    return true;
  }
  
  console.log("🔄 Token is invalid, starting refresh process...");
  
  try {
    const newToken = await refreshLinkedInToken(bot, chatId);
    console.log("✅ Token successfully refreshed");
    return true;
  } catch (error) {
    console.error("❌ Failed to refresh token:", error.message);
    if (bot && chatId) {
      bot.sendMessage(chatId, "❌ לא הצלחנו לעדכן את האסימון. נסה שוב מאוחר יותר.");
    }
    return false;
  }
}
