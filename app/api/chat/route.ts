import {
  handleChatRequest,
  isAllowedOrigin,
  type ChatInput,
} from "@/app/lib/chat-handler";
import {
  enforceChatRateLimit,
  isRateLimitConfigured,
} from "@/app/lib/chat-rate-limit";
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

  const available = Boolean(
    process.env.GEMINI_API_KEY &&
      process.env.GEMINI_MODEL &&
      isRateLimitConfigured(),
  );
  return Response.json(
    { available },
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
    generate: (input: ChatInput & { model: string; apiKey: string }) =>
      generateGeminiReply(input),
  });
}
