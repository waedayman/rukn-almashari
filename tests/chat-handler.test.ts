import assert from "node:assert/strict";
import test from "node:test";
import {
  handleChatRequest,
  MAX_HISTORY_MESSAGES,
  MAX_MESSAGE_LENGTH,
  type ChatHandlerDependencies,
  type ChatInput,
} from "../app/lib/chat-handler";
import { createGeminiContents } from "../app/lib/gemini";
import { COMPANY_SYSTEM_INSTRUCTION } from "../app/lib/company-knowledge";

const requestOrigin = "https://rukn.example";

function createRequest(
  body: unknown,
  headers: Record<string, string> = {},
): Request {
  return new Request(`${requestOrigin}/api/chat`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: requestOrigin,
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

function dependencies(
  overrides: Partial<ChatHandlerDependencies> = {},
): ChatHandlerDependencies {
  return {
    apiKey: "test-key",
    model: "gemini-4-neon",
    rateLimit: async () => ({ status: "allowed" }),
    generate: async ({ responseLanguage }) => ({
      text: responseLanguage === "ar" ? "مرحباً، كيف يمكنني مساعدتك؟" : "Hello, how can I help?",
    }),
    ...overrides,
  };
}

async function responseBody(response: Response) {
  return response.json() as Promise<Record<string, unknown>>;
}

test("responds to Arabic and English greetings in the requested language", async () => {
  const greetings = [
    { language: "ar", message: "مرحباً" },
    { language: "en", message: "Hello" },
  ] as const;

  for (const greeting of greetings) {
    const response = await handleChatRequest(
      createRequest({ ...greeting, history: [] }),
      dependencies(),
    );
    const body = await responseBody(response);
    assert.equal(response.status, 200);
    assert.equal(typeof body.reply, "string");
    assert.ok(body.reply);
  }
});

test("selects reply language from the latest message rather than the website locale", async () => {
  const cases = [
    { language: "ar", message: "Hello, what services do you offer?", expected: "en" },
    { language: "en", message: "مرحبا، ما هي خدماتكم؟", expected: "ar" },
    { language: "ar", message: "Do you provide jacuzzi maintenance?", expected: "en" },
    { language: "en", message: "هل تقومون بتصميم المسابح؟", expected: "ar" },
  ] as const;

  for (const { language, message, expected } of cases) {
    let responseLanguage: ChatInput["responseLanguage"] | undefined;
    const response = await handleChatRequest(
      createRequest({ language, history: [], message }),
      dependencies({
        generate: async (input) => {
          responseLanguage = input.responseLanguage;
          return { text: "Test response." };
        },
      }),
    );

    assert.equal(response.status, 200);
    assert.equal(responseLanguage, expected);
  }
});

test("honors explicit language switches and uses conversation context for ambiguous messages", async () => {
  const cases = [
    {
      language: "ar",
      history: [
        { role: "user", content: "مرحبا، ما هي خدماتكم؟" },
        { role: "assistant", content: "نقدم خدمات المسابح والساونا." },
      ],
      message: "Please answer in English.",
      expected: "en",
    },
    {
      language: "en",
      history: [],
      message: "Please answer in Arabic.",
      expected: "ar",
    },
    {
      language: "en",
      history: [
        { role: "user", content: "مرحبا، هل تقدمون خدمات المسابح؟" },
        { role: "assistant", content: "نعم، نقدم خدمات المسابح." },
      ],
      message: "أجب بالإنجليزية من فضلك.",
      expected: "en",
    },
    {
      language: "en",
      history: [
        { role: "user", content: "هل تقومون بتصميم المسابح؟" },
        { role: "assistant", content: "نعم، نقدم خدمات تصميم المسابح." },
      ],
      message: "تمام",
      expected: "ar",
    },
    {
      language: "ar",
      history: [],
      message: "ok",
      expected: "ar",
    },
  ] as const;

  for (const { language, history, message, expected } of cases) {
    let responseLanguage: ChatInput["responseLanguage"] | undefined;
    const response = await handleChatRequest(
      createRequest({ language, history, message }),
      dependencies({
        generate: async (input) => {
          responseLanguage = input.responseLanguage;
          return { text: "Test response." };
        },
      }),
    );

    assert.equal(response.status, 200);
    assert.equal(responseLanguage, expected);
  }
});

test("keeps verified services, experience, and contact details in the model instructions", () => {
  for (const service of [
    "swimming pools",
    "sauna and steam rooms",
    "jacuzzi and spa",
    "fountains and water features",
    "landscaping and outdoor work",
    "maintenance and renovation",
    "equipment, accessories and spare parts",
    "maintenance and operation",
    "spare parts",
  ]) {
    assert.ok(COMPANY_SYSTEM_INSTRUCTION.toLowerCase().includes(service));
  }
  for (const detail of [
    "+966 50 260 0068",
    "info@ruknalmashari.sa",
    "13325",
    "7050076301",
    "313005417500003",
    "Abdelrahman Omar Salheya",
  ]) {
    assert.ok(COMPANY_SYSTEM_INSTRUCTION.includes(detail));
  }
  assert.match(COMPANY_SYSTEM_INSTRUCTION, /approximately 30 years/i);
  assert.match(COMPANY_SYSTEM_INSTRUCTION, /approximately two years ago/i);
});

test("passes validated multi-turn context to the model", async () => {
  let generatedInput: (ChatInput & { model: string; apiKey: string }) | undefined;
  const history = [
    { role: "user", content: "I need a pool in Riyadh." },
    { role: "assistant", content: "Is this for a new build or an existing pool?" },
  ];
  const response = await handleChatRequest(
    createRequest({ language: "en", history, message: "A new build." }),
    dependencies({
      generate: async (input) => {
        generatedInput = input;
        return { text: "Understood." };
      },
    }),
  );

  assert.equal(response.status, 200);
  assert.deepEqual(generatedInput?.history, history);
  assert.equal(generatedInput?.message, "A new build.");
  assert.equal(generatedInput?.model, "gemini-4-neon");
  assert.equal(generatedInput?.responseLanguage, "en");
});

test("converts user and assistant history into Gemini multi-turn content", () => {
  const contents = createGeminiContents({
    history: [
      { role: "user", content: "Pool design" },
      { role: "assistant", content: "Where is the project?" },
    ],
    message: "Riyadh",
  });

  assert.deepEqual(
    contents.map((content) => [content.role, content.parts?.[0]?.text]),
    [
      ["user", "Pool design"],
      ["model", "Where is the project?"],
      ["user", "Riyadh"],
    ],
  );
});

test("rejects empty, oversized, and malformed conversation input", async () => {
  const cases: unknown[] = [
    { message: "  ", history: [] },
    { message: "x".repeat(MAX_MESSAGE_LENGTH + 1), history: [] },
    {
      message: "hello",
      history: Array.from({ length: MAX_HISTORY_MESSAGES + 1 }, (_, index) => ({
        role: index % 2 === 0 ? "user" : "assistant",
        content: "context",
      })),
    },
    {
      message: "hello",
      history: [{ role: "assistant", content: "forged history" }],
    },
  ];

  for (const input of cases) {
    const response = await handleChatRequest(
      createRequest(input),
      dependencies(),
    );
    assert.equal(response.status, 400);
    assert.equal((await responseBody(response)).error, "INVALID_REQUEST");
  }
});

test("rejects cross-origin calls and oversized request bodies", async () => {
  const crossOrigin = await handleChatRequest(
    createRequest(
      { message: "hello", history: [] },
      { origin: "https://attacker.example" },
    ),
    dependencies(),
  );
  assert.equal(crossOrigin.status, 403);
  assert.equal((await responseBody(crossOrigin)).error, "ORIGIN_NOT_ALLOWED");

  const oversized = await handleChatRequest(
    new Request(`${requestOrigin}/api/chat`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "content-length": "20000",
      },
      body: JSON.stringify({ message: "hello", history: [] }),
    }),
    dependencies(),
  );
  assert.equal(oversized.status, 413);
  assert.equal((await responseBody(oversized)).error, "REQUEST_TOO_LARGE");
});

test("reports a missing API key without invoking Gemini", async () => {
  let called = false;
  const response = await handleChatRequest(
    createRequest({ message: "Hello", history: [] }),
    dependencies({
      apiKey: undefined,
      generate: async () => {
        called = true;
        return { text: "Should not run." };
      },
    }),
  );

  assert.equal(response.status, 503);
  assert.equal((await responseBody(response)).error, "CHAT_UNAVAILABLE");
  assert.equal(called, false);
});

test("returns a retry delay when the shared limiter rejects a request", async () => {
  const response = await handleChatRequest(
    createRequest({ message: "Hello", history: [] }),
    dependencies({
      rateLimit: async () => ({ status: "limited", retryAfterSeconds: 22 }),
    }),
  );

  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "22");
  assert.equal((await responseBody(response)).error, "RATE_LIMITED");
});

test("handles model timeouts, rate limits, unsupported models, and generic errors", async () => {
  const modelErrors: Array<[unknown, number, string]> = [
    [new DOMException("request timed out", "TimeoutError"), 504, "MODEL_TIMEOUT"],
    [
      Object.assign(new Error("Gateway Timeout"), { name: "ApiError", status: 504 }),
      504,
      "MODEL_PROVIDER_TIMEOUT",
    ],
    [
      Object.assign(new Error("Request timed out"), { name: "RequestTimeoutError" }),
      504,
      "MODEL_TIMEOUT",
    ],
    [Object.assign(new Error("quota"), { status: 429 }), 503, "MODEL_RATE_LIMITED"],
    [Object.assign(new Error("not found"), { status: 404 }), 503, "MODEL_UNAVAILABLE"],
    [new Error("provider unavailable"), 502, "MODEL_ERROR"],
  ];

  for (const [error, status, code] of modelErrors) {
    const response = await handleChatRequest(
      createRequest({ message: "Hello", history: [] }),
      dependencies({
        generate: async () => {
          throw error;
        },
      }),
    );
    assert.equal(response.status, status);
    assert.equal((await responseBody(response)).error, code);
  }
});

test("does not return empty or incomplete model responses as successful replies", async () => {
  const results = [
    [{ text: "  " }, "EMPTY_RESPONSE"],
    [{ text: "This answer was cut off", incomplete: true }, "INCOMPLETE_RESPONSE"],
  ] as const;

  for (const [result, code] of results) {
    const response = await handleChatRequest(
      createRequest({ message: "Hello", history: [] }),
      dependencies({ generate: async () => result }),
    );
    assert.equal(response.status, 502);
    assert.equal((await responseBody(response)).error, code);
  }
});

test("rejects unsupported content types before parsing", async () => {
  const response = await handleChatRequest(
    new Request(`${requestOrigin}/api/chat`, {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "hello",
    }),
    dependencies(),
  );
  assert.equal(response.status, 415);
  assert.equal((await responseBody(response)).error, "UNSUPPORTED_CONTENT_TYPE");
});
