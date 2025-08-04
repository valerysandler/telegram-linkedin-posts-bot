// eslint-disable-next-line no-undef
/* global console */
import express from "express";
import axios from "axios";
import qs from "qs";
import { config } from "../config/index.js";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  const url = `https://www.linkedin.com/oauth/v2/authorization`
    + `?response_type=code`
    + `&client_id=${config.linkedin.clientId}`
    + `&redirect_uri=${encodeURIComponent(config.linkedin.redirectUri)}`
    + `&scope=openid%20profile%20email%20w_member_social`;
  console.log("➡️ Auth URL:", url);
  res.send(`<a href="${url}">🔐 Подключиться к LinkedIn</a>`);
});

app.get("/callback", async (req, res) => {
  const code = req.query.code;
  console.log("📥 Code:", code);

  if (!code) return res.send("❌ Не получен код авторизации.");

  try {
    const data = qs.stringify({
      grant_type: "authorization_code",
      code,
      redirect_uri: config.linkedin.redirectUri,
      client_id: config.linkedin.clientId,
      client_secret: config.linkedin.clientSecret,
    });

    const tokenRes = await axios.post("https://www.linkedin.com/oauth/v2/accessToken", data, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });

    const accessToken = tokenRes.data.access_token;
    console.log("✅ Access token:", accessToken);

    // 🔑 Получаем userId через /userinfo
    const userInfo = await axios.get("https://api.linkedin.com/v2/userinfo", {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    const userId = userInfo.data.sub;
    console.log("🆔 User ID:", userId);

    // Эмитим событие с новым токеном
    process.emit("linkedin-token-updated", accessToken);

    res.send(`
      <h2>✅ Токен получен и обновлен!</h2>
      <p>🔄 Токен автоматически сохранен в .env файл</p>
      <h3>👤 User ID:</h3>
      <pre style="background: #f0f0f0; padding: 10px; border-radius: 5px;">${userId}</pre>
      <p><strong>✅ Можете закрыть эту страницу - токен обновлен!</strong></p>
      <script>
        setTimeout(() => {
          window.close();
        }, 3000);
      </script>
    `);

    // Закрываем сервер через 5 секунд после успешного получения токена
    setTimeout(() => {
      console.log("🛑 Closing auth server...");
      process.exit(0);
    }, 5000);

  } catch (err) {
    console.error("❌ Ошибка:", err.response?.data || err.message);
    res.send(`<h2>❌ Ошибка:</h2><pre>${JSON.stringify(err.response?.data || err.message, null, 2)}</pre>`);
  }
});

app.listen(port, () => console.log(`🌐 Сервер запущен: http://localhost:${port}`));
