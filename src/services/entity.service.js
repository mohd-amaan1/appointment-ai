import { GoogleGenerativeAI } from "@google/generative-ai";
import { fallbackEntityExtraction } from "./entity.fallback.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function extractEntities(text) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
Extract appointment entities from the text.

Return ONLY valid JSON:
{
  "date_phrase": string | null,
  "time_phrase": string | null,
  "department": string | null
}

Text:
"${text}"
`;

  try {
    // 🔁 Retry once
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const result = await model.generateContent(prompt);
        let response = result.response.text();

        response = response.replace(/```json|```/g, "").trim();
        const entities = JSON.parse(response);

        const filled = Object.values(entities).filter(Boolean).length;

        return {
          entities,
          entities_confidence: Number((filled / 3).toFixed(2))
        };
      } catch (err) {
        if (attempt === 2) throw err;
      }
    }
  } catch (err) {
    console.warn("⚠️ Gemini failed, using fallback extraction");

    // 🔄 Fallback logic
    return fallbackEntityExtraction(text);
  }
}
