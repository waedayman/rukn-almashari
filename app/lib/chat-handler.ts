export const MAX_REQUEST_BYTES = 16_384;
export const MAX_MESSAGE_LENGTH = 2_000;
export const MAX_HISTORY_MESSAGES = 12;

export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  role: ChatRole;
  content: string;
};

export type ChatLanguage = "ar" | "en";

export type ChatInput = {
  message: string;
  history: ChatMessage[];
  responseLanguage: ChatLanguage;
};

export type ChatResult = {
  text: string;
  incomplete?: boolean;
};

export type RateLimitResult =
  | { status: "allowed" }
  | { status: "limited"; retryAfterSeconds: number }
  | { status: "unavailable" };

export type ChatHandlerDependencies = {
  apiKey?: string;
  model?: string;
  rateLimit: (request: Request) => Promise<RateLimitResult>;
  generate: (input: ChatInput & { model: string; apiKey: string }) => Promise<ChatResult>;
  guide?: (input: ChatInput) => ChatResult;
  guideRateLimit?: (request: Request) => Promise<RateLimitResult>;
  onGuide?: (reason: ChatErrorCode) => void;
};

const ambiguousMessages = new Set([
  "ok",
  "okay",
  "yes",
  "no",
  "sure",
  "right",
  "fine",
  "got it",
  "تمام",
  "حسنا",
  "حسنًا",
  "طيب",
  "نعم",
  "لا",
  "موافق",
  "👍",
]);

type ChatErrorCode =
  | "INVALID_REQUEST"
  | "REQUEST_TOO_LARGE"
  | "ORIGIN_NOT_ALLOWED"
  | "UNSUPPORTED_CONTENT_TYPE"
  | "RATE_LIMITED"
  | "RATE_LIMIT_UNAVAILABLE"
  | "CHAT_UNAVAILABLE"
  | "MODEL_UNAVAILABLE"
  | "MODEL_TIMEOUT"
  | "MODEL_PROVIDER_TIMEOUT"
  | "MODEL_RATE_LIMITED"
  | "MODEL_AUTH_ERROR"
  | "MODEL_ERROR"
  | "EMPTY_RESPONSE"
  | "INCOMPLETE_RESPONSE";

class RequestError extends Error {
  constructor(
    readonly status: number,
    readonly code: ChatErrorCode,
    readonly retryAfterSeconds?: number,
  ) {
    super(code);
  }
}

function jsonResponse(
  status: number,
  body: { error: ChatErrorCode } | { reply: string; mode: "gemini" | "guide" },
  headers?: HeadersInit,
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}

export function isAllowedOrigin(request: Request) {
  const originHeader = request.headers.get("origin");
  if (!originHeader) return true;

  let origin: URL;
  try {
    origin = new URL(originHeader);
  } catch {
    return false;
  }

  const requestUrl = new URL(request.url);
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const requestHost = forwardedHost ?? request.headers.get("host") ?? requestUrl.host;
  const forwardedProtocol = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();

  if (origin.host.toLowerCase() !== requestHost.toLowerCase()) return false;
  if (forwardedProtocol && origin.protocol !== `${forwardedProtocol}:`) return false;
  return origin.protocol === "https:" || origin.protocol === "http:";
}

async function readLimitedBody(request: Request) {
  const lengthHeader = request.headers.get("content-length");
  if (lengthHeader && Number(lengthHeader) > MAX_REQUEST_BYTES) {
    throw new RequestError(413, "REQUEST_TOO_LARGE");
  }
  if (!request.body) throw new RequestError(400, "INVALID_REQUEST");

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let body = "";
  let bytesRead = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytesRead += value.byteLength;
      if (bytesRead > MAX_REQUEST_BYTES) {
        await reader.cancel();
        throw new RequestError(413, "REQUEST_TOO_LARGE");
      }
      body += decoder.decode(value, { stream: true });
    }
    return body + decoder.decode();
  } finally {
    reader.releaseLock();
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function explicitResponseLanguage(message: string): ChatLanguage | null {
  const englishRequest =
    /\b(?:in english|use english|switch(?:\s+to)? english|answer(?:\s+me)? in english|respond(?:\s+to me)? in english|reply(?:\s+to me)? in english|speak in english|continue in english|write in english|english please|english from now on|english only|prefer english)\b/i;
  const arabicRequest =
    /\b(?:in arabic|use arabic|switch(?:\s+to)? arabic|answer(?:\s+me)? in arabic|respond(?:\s+to me)? in arabic|reply(?:\s+to me)? in arabic|speak in arabic|continue in arabic|write in arabic|arabic please|arabic from now on|arabic only|prefer arabic)\b/i;
  const arabicEnglishRequest =
    /(?:بال(?:لغة)?\s*(?:ال)?إنجليزي(?:ة)?|بال(?:لغة)?\s*(?:ال)?انجليزي(?:ة)?|(?:أجب|اجب|رد|تحدث|تكلم|اكتب|أكمل|اكمل)[\s\S]{0,30}(?:الإنجليزي|الانجليزي))/u;
  const arabicArabicRequest =
    /(?:بال(?:لغة)?\s*(?:ال)?عربي(?:ة)?|(?:أجب|اجب|رد|تحدث|تكلم|اكتب|أكمل|اكمل)[\s\S]{0,30}(?:العربية|العربي))/u;

  if (englishRequest.test(message) || arabicEnglishRequest.test(message)) return "en";
  if (arabicRequest.test(message) || arabicArabicRequest.test(message)) return "ar";
  return null;
}

function isAmbiguousMessage(message: string): boolean {
  const normalized = message
    .toLowerCase()
    .trim()
    .replace(/[.,!?،؛:؟\s]+$/u, "");
  return ambiguousMessages.has(normalized);
}

function writtenLanguage(message: string): ChatLanguage | null {
  const arabicWords =
    message.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+/gu) ?? [];
  const englishWords = message.match(/[A-Za-z]+/g) ?? [];

  if (arabicWords.length && englishWords.length) {
    if (arabicWords.length === englishWords.length) return null;
    return arabicWords.length > englishWords.length ? "ar" : "en";
  }
  if (arabicWords.length) return "ar";
  if (englishWords.length) return "en";
  return null;
}

export function selectResponseLanguage(
  message: string,
  history: ChatMessage[],
  interfaceLanguage: ChatLanguage,
): ChatLanguage {
  const explicitLanguage = explicitResponseLanguage(message);
  if (explicitLanguage) return explicitLanguage;

  if (!isAmbiguousMessage(message)) {
    const detectedLanguage = writtenLanguage(message);
    if (detectedLanguage) return detectedLanguage;
  }

  for (let index = history.length - 1; index >= 0; index -= 1) {
    const previousMessage = history[index];
    if (previousMessage.role !== "user") continue;

    const previousExplicitLanguage = explicitResponseLanguage(previousMessage.content);
    if (previousExplicitLanguage) return previousExplicitLanguage;
    if (isAmbiguousMessage(previousMessage.content)) continue;

    const previousLanguage = writtenLanguage(previousMessage.content);
    if (previousLanguage) return previousLanguage;
  }

  return interfaceLanguage;
}

function parseChatInput(value: unknown): ChatInput {
  if (!isRecord(value)) throw new RequestError(400, "INVALID_REQUEST");

  const message = typeof value.message === "string" ? value.message.trim() : "";
  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    throw new RequestError(400, "INVALID_REQUEST");
  }

  const interfaceLanguage =
    value.language === "ar" || value.language === "en" ? value.language : "en";
  const historyValue = value.history === undefined ? [] : value.history;
  if (
    !Array.isArray(historyValue) ||
    historyValue.length > MAX_HISTORY_MESSAGES ||
    historyValue.length % 2 !== 0
  ) {
    throw new RequestError(400, "INVALID_REQUEST");
  }

  const history: ChatMessage[] = historyValue.map((item, index) => {
    if (!isRecord(item)) throw new RequestError(400, "INVALID_REQUEST");
    const expectedRole = index % 2 === 0 ? "user" : "assistant";
    if (item.role !== expectedRole || typeof item.content !== "string") {
      throw new RequestError(400, "INVALID_REQUEST");
    }
    const content = item.content.trim();
    if (!content || content.length > MAX_MESSAGE_LENGTH) {
      throw new RequestError(400, "INVALID_REQUEST");
    }
    return { role: expectedRole, content };
  });

  return {
    message,
    history,
    responseLanguage: selectResponseLanguage(message, history, interfaceLanguage),
  };
}

function classifyModelError(error: unknown): {
  status: number;
  code: ChatErrorCode;
} {
  const candidate = isRecord(error) ? error : {};
  const response = isRecord(candidate.response) ? candidate.response : {};
  const status = Number(candidate.status ?? candidate.statusCode ?? response.status);
  const providerCode =
    typeof candidate.code === "string" ? candidate.code.toUpperCase() : "";
  const name = typeof candidate.name === "string" ? candidate.name : "";
  const message = error instanceof Error ? error.message : "";

  if (status === 504 && name === "ApiError") {
    return { status: 504, code: "MODEL_PROVIDER_TIMEOUT" };
  }
  if (
    name === "TimeoutError" ||
    name === "AbortError" ||
    name === "RequestTimeoutError" ||
    (!Number.isFinite(status) && /timed?\s*out|timeout|aborted/i.test(message))
  ) {
    return { status: 504, code: "MODEL_TIMEOUT" };
  }
  if (status === 401 || status === 403 || providerCode.includes("PERMISSION_DENIED") || /api.?key.{0,30}(invalid|not valid|expired)/i.test(message)) {
    return { status: 503, code: "MODEL_AUTH_ERROR" };
  }
  if (status === 429 || providerCode.includes("RESOURCE_EXHAUSTED")) {
    return { status: 503, code: "MODEL_RATE_LIMITED" };
  }
  if (
    status === 404 ||
    providerCode.includes("NOT_FOUND") ||
    /model.{0,30}(not found|unsupported|unavailable)/i.test(message)
  ) {
    return { status: 503, code: "MODEL_UNAVAILABLE" };
  }
  return { status: 502, code: "MODEL_ERROR" };
}

export async function handleChatRequest(
  request: Request,
  dependencies: ChatHandlerDependencies,
) {
  try {
    if (!isAllowedOrigin(request)) {
      throw new RequestError(403, "ORIGIN_NOT_ALLOWED");
    }

    const contentType = request.headers
      .get("content-type")
      ?.split(";")[0]
      ?.trim()
      .toLowerCase();
    if (contentType !== "application/json") {
      throw new RequestError(415, "UNSUPPORTED_CONTENT_TYPE");
    }

    const body = await readLimitedBody(request);
    let parsed: unknown;
    try {
      parsed = JSON.parse(body);
    } catch {
      throw new RequestError(400, "INVALID_REQUEST");
    }
    const input = parseChatInput(parsed);

    // Never bypass a configured shared limiter for calls to the paid model.
    // A bounded, non-generative guide is safe when the provider/config is down.
    async function guideReply(alreadyLimited: boolean, reason: ChatErrorCode) {
      if (!dependencies.guide || !dependencies.guideRateLimit) return null;
      if (!alreadyLimited) {
        const limit = await dependencies.guideRateLimit(request);
        if (limit.status === "limited") {
          throw new RequestError(429, "RATE_LIMITED", limit.retryAfterSeconds);
        }
        if (limit.status !== "allowed") return null;
      }
      const reply = dependencies.guide(input).text.trim();
      if (reply) dependencies.onGuide?.(reason);
      return reply ? jsonResponse(200, { reply, mode: "guide" }) : null;
    }

    if (!dependencies.apiKey?.trim() || !dependencies.model?.trim()) {
      const fallback = await guideReply(false, "CHAT_UNAVAILABLE");
      if (fallback) return fallback;
      throw new RequestError(503, "CHAT_UNAVAILABLE");
    }

    const rateLimit = await dependencies.rateLimit(request);
    if (rateLimit.status === "limited") {
      throw new RequestError(429, "RATE_LIMITED", rateLimit.retryAfterSeconds);
    }
    if (rateLimit.status === "unavailable") {
      const fallback = await guideReply(false, "RATE_LIMIT_UNAVAILABLE");
      if (fallback) return fallback;
      throw new RequestError(503, "RATE_LIMIT_UNAVAILABLE");
    }

    let result: ChatResult;
    try {
      result = await dependencies.generate({
        ...input,
        apiKey: dependencies.apiKey.trim(),
        model: dependencies.model.trim(),
      });
    } catch (error) {
      const classified = classifyModelError(error);
      const fallback = await guideReply(true, classified.code);
      if (fallback) return fallback;
      return jsonResponse(classified.status, { error: classified.code });
    }

    const reply = typeof result.text === "string" ? result.text.trim() : "";
    if (result.incomplete || !reply || reply.length > 8_000) {
      const reason = result.incomplete || reply ? "INCOMPLETE_RESPONSE" : "EMPTY_RESPONSE";
      const fallback = await guideReply(true, reason);
      if (fallback) return fallback;
      return jsonResponse(502, { error: reason });
    }

    return jsonResponse(200, { reply, mode: "gemini" });
  } catch (error) {
    if (error instanceof RequestError) {
      const headers =
        error.code === "RATE_LIMITED"
          ? { "Retry-After": String(error.retryAfterSeconds ?? 60) }
          : undefined;
      return jsonResponse(error.status, { error: error.code }, headers);
    }
    return jsonResponse(503, { error: "RATE_LIMIT_UNAVAILABLE" });
  }
}
