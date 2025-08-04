import OpenAI from "openai";
import { config } from "../config/index.js";

const openai = new OpenAI({ apiKey: config.openai.apiKey });

export async function generateIdeas() {
    const prompt = `
תן לי רשימה של 3 רעיונות לפוסטים ללינקדאין בתחומים של פיתוח תוכנה, פיתוח ווב, פרונטאנד, בקאנד או קריירה בהייטק.
תענה בעברית. החזר רשימה נקייה ללא שום הסבר, רק בסגנון:
1. כותרת הרעיון הראשון
2. כותרת הרעיון השני
3. כותרת הרעיון השלישי
`;

    const res = await openai.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "gpt-4o"
    });

    // ניקוי טקסטים לא רלוונטיים
    const raw = res.choices[0].message.content;
    const clean = raw.replace(/^.*?1\.\s*/, "1. "); // מחק כל טקסט לפני הרעיון הראשון
    return clean;
}
