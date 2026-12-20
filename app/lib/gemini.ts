import { GoogleGenAI, type Content } from "@google/genai";
import type { ChatInput, ChatResult } from "./chat-handler";
import { COMPANY_SYSTEM_INSTRUCTION } from "./company-knowledge";

const MODEL_TIMEOUT_MS = 12_000;

export function createGeminiContents(input: Pick<ChatInput, "history" | "message">): Content[] {
  return [
    ...input.history.map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    })),
    {
      role: "user",
      parts: [{ text: input.message }],
    },
  ];
}

export async function generateGeminiReply(
  input: ChatInput & { model: string; apiKey: string },
): Promise<ChatResult> {
  const ai = new GoogleGenAI({
    apiKey: input.apiKey,
    httpOptions: {
      timeout: MODEL_TIMEOUT_MS,
      retryOptions: { attempts: 1 },
    },
  });

  const response = await ai.models.generateContent({
    model: input.model,
    contents: createGeminiContents(input),
    config: {
      systemInstruction: `${COMPANY_SYSTEM_INSTRUCTION}\n\n${
        input.responseLanguage === "ar"
          ? "MANDATORY RESPONSE LANGUAGE: Arabic (العربية). Write the entire answer in Arabic; do not answer in English. يجب أن تكون الإجابة كاملة باللغة العربية. Keep official company names and contact details exactly as supplied."
          : "MANDATORY RESPONSE LANGUAGE: English. Write the entire answer in English; do not answer in Arabic. Keep official company names and contact details exactly as supplied."
      }\nThis server-selected language follows the customer's latest message or explicit language request, regardless of the website interface language. For ambiguous messages, it follows recent conversation language and uses the interface language only as a last resort. Do not translate the customer's message.`,
      temperature: 0.3,
      maxOutputTokens: 700,
    },
  });

  const finishReason = response.candidates?.[0]?.finishReason;
  return {
    text: response.text ?? "",
    incomplete: finishReason === "MAX_TOKENS",
  };
}
