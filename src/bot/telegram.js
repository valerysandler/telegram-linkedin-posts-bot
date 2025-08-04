/* eslint-disable no-undef */
/* global console */
import TelegramBot from "node-telegram-bot-api";
import { generateIdeas } from "../services/openai.js";
import { generatePost } from "../services/posts.js";
import { publishPost } from "../services/linkedin.js";
import { config } from "../config/index.js";


if (typeof process === "undefined" || typeof process.env === "undefined" || !config.telegram.token) {
  throw new Error("TELEGRAM_TOKEN environment variable is not defined or 'process' is unavailable.");
}
const bot = new TelegramBot(config.telegram.token, { polling: true });

let latestIdeas = [];
let lastGeneratedPost = {};
let awaitingEdit = {};

console.log("[START] Bot is running...");

// Команда /ideas
bot.onText(/\/ideas/, async (msg) => {
  const chatId = msg.chat.id;
  console.log(`[INPUT] /ideas from ${chatId}`);

  bot.sendMessage(chatId, "🎯 מייצר רעיונות לפוסט...");

  const ideasText = await generateIdeas();
  latestIdeas = ideasText.split(/\d\.\s+/).filter(Boolean);

  const message = latestIdeas.map((idea, i) => `*${i + 1}.* ${idea.trim()}`).join('\n\n');

  // Отправляем идеи как сообщение
  bot.sendMessage(chatId, `🧠 הנה 3 רעיונות:\n\n${message}`, { parse_mode: "Markdown" });

  // Кнопки выбора: 1 2 3
  const options = {
    reply_markup: {
      inline_keyboard: [
        [
          { text: "1️⃣", callback_data: "idea_0" },
          { text: "2️⃣", callback_data: "idea_1" },
          { text: "3️⃣", callback_data: "idea_2" }
        ]
      ]
    }
  };

  bot.sendMessage(chatId, "בחר נושא על ידי לחיצה:", options);
});

// Обработка всех кнопок
bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;
  console.log(`[ACTION] Button press: ${data} from ${chatId}`);

  if (data.startsWith("idea_")) {
    const index = parseInt(data.split("_")[1]);
    const idea = latestIdeas[index];

    bot.sendMessage(chatId, `✍️ כותב פוסט על הנושא: "${idea}"...`);

    const post = await generatePost(idea);
    lastGeneratedPost[chatId] = post;

    bot.sendMessage(chatId, `📄 הנה הפוסט:\n\n${post}\n\nמה תרצה לעשות?`, {
      reply_markup: {
        inline_keyboard: [
          [
            { text: "✅ פרסם", callback_data: "publish" },
            { text: "✏️ ערוך", callback_data: "edit" }
          ]
        ]
      }
    });

  } else if (data === "edit") {
    bot.sendMessage(chatId, "📝 שלח את גרסת העריכה שלך כאן.");
    awaitingEdit[chatId] = true;

  } else if (data === "publish") {
    const post = lastGeneratedPost[chatId];
    console.log(`[PUBLISH] User ${chatId} подтвердил публикацию`);
    
    // Показываем индикатор загрузки
    bot.sendMessage(chatId, "🔄 מפרסם פוסט... אנא המתן");
    
    try {
      await publishPost(post, bot, chatId);
      console.log(`[LINKEDIN] Post опубликован от пользователя ${chatId}`);
      bot.sendMessage(chatId, "✅ הפוסט פורסם בלינקדאין בהצלחה!");
    } catch (err) {
      console.error("❌ Ошибка при публикации в LinkedIn:", err.response?.data || err.message);
      bot.sendMessage(chatId, "❌ לא הצלחנו לפרסם את הפוסט בלינקדאין. אם הבעיה קשורה לאסימון, הוא יעודכן אוטומטית.");
    }

    bot.sendMessage(chatId, `✅ רוצה רעיונות חדשים?`, {
      reply_markup: {
        inline_keyboard: [
          [{ text: "🔁 קבל רעיונות חדשים", callback_data: "new_ideas" }],
          [{ text: "🔄 נסה לפרסם שוב", callback_data: "retry_publish" }]
        ]
      }
    });

  } else if (data === "retry_publish") {
    // Повторная попытка публикации того же поста
    const post = lastGeneratedPost[chatId];
    if (post) {
      console.log(`[RETRY] User ${chatId} повторяет публикацию`);
      bot.sendMessage(chatId, "🔄 מנסה לפרסם שוב...");
      
      try {
        await publishPost(post, bot, chatId);
        console.log(`[LINKEDIN] Post опубликован от пользователя ${chatId}`);
        bot.sendMessage(chatId, "✅ הפוסט פורסם בלינקדאין בהצלחה!");
      } catch (err) {
        console.error("❌ Повторная ошибка при публикации:", err.message);
        bot.sendMessage(chatId, "❌ עדיין לא הצלחנו לפרסם. בדוק את החיבור לאינטרנט או נסה מאוחר יותר.");
      }
    } else {
      bot.sendMessage(chatId, "❌ לא נמצא פוסט לפרסום. התחל מחדש עם /ideas");
    }

  } else if (data === "new_ideas") {
    console.log(`[LOOP] User ${chatId} выбрал новые идеи`);
    bot.emit("text", { chat: { id: chatId }, text: "/ideas" });
  }

  bot.answerCallbackQuery(query.id);
});

// Редактирование текста вручную
bot.on("message", async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text?.trim();

  if (!text || msg.data || text.startsWith("/")) return;

  if (awaitingEdit[chatId]) {
    console.log(`[EDIT] Post edited manually by ${chatId}`);
    lastGeneratedPost[chatId] = text;
    awaitingEdit[chatId] = false;

    bot.sendMessage(chatId, `📝 הנה הפוסט שעברת עריכה:\n\n${text}`, {
      reply_markup: {
        inline_keyboard: [
          [
            { text: "✅ פרסם", callback_data: "publish" },
            { text: "✏️ ערוך שוב", callback_data: "edit" }
          ]
        ]
      }
    });
  }
});
