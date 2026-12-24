import {
  handleChatRequest,
  isAllowedOrigin,
  type ChatInput,
} from "@/app/lib/chat-handler";
import {
  enforceChatRateLimit,
  enforceGuideRateLimit,
  isRateLimitConfigured,
} from "@/app/lib/chat-rate-limit";
import { generateCompanyGuide } from "@/app/lib/chat-guide";
import { generateGeminiReply } from "@/app/lib/gemini";

export const maxDuration = 20;

export async function GET(request: Request) {
  if (!isAllowedOrigin(request)) {
    return Response.json(
      { available: false },
      {
        status: 403,
        headers: {
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      },
    );
  }

  const geminiConfigured = Boolean(
    process.env.GEMINI_API_KEY?.trim() &&
      process.env.GEMINI_MODEL?.trim() &&
      isRateLimitConfigured(),
  );
  return Response.json(
    { available: true, mode: geminiConfigured ? "gemini" : "guide" },
    {
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
}

export async function POST(request: Request) {
  return handleChatRequest(request, {
    apiKey: process.env.GEMINI_API_KEY,
    model: process.env.GEMINI_MODEL,
    rateLimit: enforceChatRateLimit,
    guide: generateCompanyGuide,
    guideRateLimit: enforceGuideRateLimit,
    // Log safe status codes only (never credentials, customer messages or provider bodies).
    onGuide: (reason) => { if (process.env.NODE_ENV === "development") console.warn("[Rukn chat] Guide mode:", reason); },
    generate: (input: ChatInput & { model: string; apiKey: string }) =>
      generateGeminiReply(input),
  });
}
