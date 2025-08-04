import OpenAI from "openai";
import { config } from "../config/index.js";

const openai = new OpenAI({ apiKey: config.openai.apiKey });

export async function generatePost(idea) {
  const prompt = `
כתוב פוסט ללינקדאין בנושא:
"${idea}"

הפוסט צריך להיות:
- באורך של כ-200 מילים לפחות
- בעברית תקנית
- אישי, מקצועי ומעמיק
- עם כותרת חזקה או משפט פתיחה מושך
- מבוסס על תובנה, נסיון אישי או שאלה לקהל

סיים את הפוסט עם קריאה לפעולה קטנה כמו שאלה לקוראים.
`;

  const res = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [{ role: "user", content: prompt }]
  });

  return res.choices[0].message.content;
}
