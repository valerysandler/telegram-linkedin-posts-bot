import axios from "axios";
import { config } from "../config/index.js";
import { ensureValidToken } from "../utils/tokenManager.js";

async function getUserUrn() {
  const res = await axios.get("https://api.linkedin.com/v2/userinfo", {
    headers: { Authorization: `Bearer ${config.linkedin.accessToken}` }
  });
  const userId = res.data.sub;
  return `urn:li:person:${userId}`;
}

async function publishPost(text, bot = null, chatId = null) {
  // Проверяем и обновляем токен при необходимости
  console.log("🔍 Checking token before publishing...");
  const tokenValid = await ensureValidToken(bot, chatId);
  
  if (!tokenValid) {
    throw new Error("Failed to validate or refresh LinkedIn token. Please try again.");
  }

  const author = await getUserUrn();

  const body = {
    author,
    lifecycleState: "PUBLISHED",
    specificContent: {
      "com.linkedin.ugc.ShareContent": {
        shareCommentary: { text },
        shareMediaCategory: "NONE"
      }
    },
    visibility: {
      "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
    }
  };

  const res = await axios.post(
    "https://api.linkedin.com/v2/ugcPosts",
    body,
    {
      headers: {
        Authorization: `Bearer ${config.linkedin.accessToken}`,
        "X-Restli-Protocol-Version": "2.0.0",
        "Content-Type": "application/json"
      }
    }
  );

  return res.data;
}

export { publishPost };
