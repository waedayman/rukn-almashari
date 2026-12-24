"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { contactDetails, type Locale } from "@/app/lib/site-data";
import { chatCopy, type ChatErrorCode } from "@/app/lib/chat-copy";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: "gemini" | "guide";
};

const MAX_MESSAGE_LENGTH = 2_000;

function isChatErrorCode(value: unknown): value is ChatErrorCode {
  return (
    typeof value === "string" &&
    [
      "INVALID_REQUEST",
      "REQUEST_TOO_LARGE",
      "ORIGIN_NOT_ALLOWED",
      "UNSUPPORTED_CONTENT_TYPE",
      "RATE_LIMITED",
      "RATE_LIMIT_UNAVAILABLE",
      "CHAT_UNAVAILABLE",
      "MODEL_UNAVAILABLE",
      "MODEL_TIMEOUT",
      "MODEL_PROVIDER_TIMEOUT",
      "MODEL_RATE_LIMITED",
      "MODEL_ERROR",
      "MODEL_AUTH_ERROR",
      "EMPTY_RESPONSE",
      "INCOMPLETE_RESPONSE",
      "NETWORK_ERROR",
    ].includes(value)
  );
}

function formatInline(text: string, keyPrefix: string) {
  const tokenPattern =
    /\[[^\]]+\]\(https?:\/\/[^)\s]+\)|\*\*[^*\n]+\*\*|__[^_\n]+__|`[^`\n]+`|\*[^*\n]+\*|_[^_\n]+_/g;
  const parts = text.split(tokenPattern);
  const tokens = [...text.matchAll(tokenPattern)].map((match) => match[0]);
  const nodes: React.ReactNode[] = [];

  for (let index = 0; index < parts.length; index += 1) {
    const part = parts[index];
    if (part) nodes.push(part.replace(/[*_`~]/g, ""));
    const token = tokens[index];
    if (!token) continue;
    const key = `${keyPrefix}-${index}`;
    const link = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    if (link) {
      nodes.push(
        <a href={link[2]} key={key} target="_blank" rel="noreferrer">
          {link[1]}
        </a>,
      );
      continue;
    }
    if (
      (token.startsWith("**") && token.endsWith("**")) ||
      (token.startsWith("__") && token.endsWith("__"))
    ) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
      continue;
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
      continue;
    }
    if (
      (token.startsWith("*") && token.endsWith("*")) ||
      (token.startsWith("_") && token.endsWith("_"))
    ) {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
      continue;
    }
  }

  return nodes;
}

function AssistantReply({ text }: { text: string }) {
  const lines = text
    .replace(/```[\w-]*\s*/g, "")
    .replace(/```/g, "")
    .split(/\r?\n/);
  const blocks: Array<{ type: "paragraph"; lines: string[] } | { type: "list"; items: string[] }> = [];
  let listItems: string[] = [];

  function flushList() {
    if (listItems.length) {
      blocks.push({ type: "list", items: listItems });
      listItems = [];
    }
  }

  for (const rawLine of lines) {
    const line = rawLine
      .trim()
      .replace(/!\[([^\]]*)\]\(https?:\/\/[^)\s]+\)/g, "$1")
      .replace(/\|/g, " ");
    if (!line || /^(?:-{3,}|\*{3,}|_{3,})$/.test(line)) {
      flushList();
      continue;
    }
    const item = line.match(/^(?:[-*+]|\d+[.)])\s+(.+)$/);
    if (item) {
      listItems.push(item[1]);
      continue;
    }
    flushList();
    const heading = line.replace(/^#{1,6}\s+/, "").replace(/^>\s?/, "");
    const previous = blocks.at(-1);
    if (previous?.type === "paragraph") previous.lines.push(heading);
    else blocks.push({ type: "paragraph", lines: [heading] });
  }
  flushList();

  return (
    <div className="chat-formatted-reply">
      {blocks.map((block, index) =>
        block.type === "list" ? (
          <ul key={`list-${index}`}>
            {block.items.map((item, itemIndex) => (
              <li key={`list-${index}-${itemIndex}`}>
                {formatInline(item, `list-${index}-${itemIndex}`)}
              </li>
            ))}
          </ul>
        ) : (
          <p key={`paragraph-${index}`}>
            {formatInline(block.lines.join(" "), `paragraph-${index}`)}
          </p>
        ),
      )}
    </div>
  );
}

function createWelcome(lang: Locale, text: string): Message {
  return { id: `welcome-${lang}`, role: "assistant", content: text };
}

export function ChatWidget({
  lang,
}: {
  lang: Locale;
}) {
  const copy = chatCopy[lang];
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [availability, setAvailability] = useState<
    "unknown" | "available" | "unavailable"
  >("unknown");
  const [mode, setMode] = useState<"gemini" | "guide">("gemini");
  const [messages, setMessages] = useState<Message[]>([
    createWelcome(lang, copy.welcome),
  ]);
  const [isSending, setIsSending] = useState(false);
  const [errorCode, setErrorCode] = useState<ChatErrorCode | null>(null);
  const sendingRef = useRef(false);
  const transcriptRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function openChat() {
      setIsOpen(true);
    }

    window.addEventListener("rukn:open-chat", openChat);
    return () => window.removeEventListener("rukn:open-chat", openChat);
  }, []);

  useEffect(() => {
    if (!isOpen || availability !== "unknown") return;
    let active = true;

    async function checkAvailability() {
      try {
        const response = await fetch("/api/chat", { cache: "no-store", signal: AbortSignal.timeout(6000) });
        const result: unknown = await response.json();
        const isAvailable =
          response.ok &&
          typeof result === "object" &&
          result !== null &&
          "available" in result &&
          result.available === true;
        if (active) {
          if (isAvailable && typeof result === "object" && result !== null && "mode" in result) {
            setMode(result.mode === "guide" ? "guide" : "gemini");
          }
          setAvailability(isAvailable ? "available" : "unavailable");
        }
      } catch {
        if (active) setAvailability("unavailable");
      }
    }

    void checkAvailability();
    return () => {
      active = false;
    };
  }, [availability, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    transcriptRef.current?.scrollTo({
      top: transcriptRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [isOpen, isSending, messages, errorCode]);

  useEffect(() => {
    if (isOpen && availability === "available") inputRef.current?.focus();
  }, [isOpen, availability]);

  useEffect(() => {
    if (!isOpen) return;

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  async function sendMessage(message: string, history: Message[]) {
    if (sendingRef.current || availability !== "available") return;
    sendingRef.current = true;
    setIsSending(true);
    setErrorCode(null);

    try {
      // Preserve complete turns and keep the serialized request within the server's 16KB bound.
      let safeHistory = history.slice(-12).map(({ role, content }) => ({ role, content: content.slice(0, MAX_MESSAGE_LENGTH) }));
      if (safeHistory[0]?.role === "assistant") safeHistory = safeHistory.slice(1);
      if (safeHistory.at(-1)?.role === "user") safeHistory = safeHistory.slice(0, -1);
      const body = () => JSON.stringify({ message, history: safeHistory, language: lang });
      while (safeHistory.length && new TextEncoder().encode(body()).length > 15_500) safeHistory = safeHistory.slice(2);
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: body(),
        signal: AbortSignal.timeout(18_000),
      });

      const payload: unknown = await response.json();
      if (
        !response.ok ||
        typeof payload !== "object" ||
        payload === null ||
        !("reply" in payload) ||
        typeof payload.reply !== "string" ||
        !payload.reply.trim()
      ) {
        const apiError =
          typeof payload === "object" && payload !== null && "error" in payload
            ? payload.error
            : null;
        throw isChatErrorCode(apiError) ? apiError : "MODEL_ERROR";
      }

      const reply = payload.reply.trim();
      const replyMode = "mode" in payload && payload.mode === "guide" ? "guide" : "gemini";
      setMode(replyMode);
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: reply,
        mode: replyMode,
      };

      setMessages((current) => {
        const welcome = current[0];
        const completeHistory = [...current.slice(1), assistantMessage];
        let recentHistory = completeHistory.slice(-12);
        if (recentHistory[0]?.role === "assistant") {
          recentHistory = recentHistory.slice(1);
        }
        return [welcome, ...recentHistory];
      });
    } catch (error) {
      setErrorCode(
        isChatErrorCode(error)
          ? error
          : error instanceof DOMException && error.name === "TimeoutError"
            ? "MODEL_TIMEOUT"
            : "NETWORK_ERROR",
      );
    } finally {
      sendingRef.current = false;
      setIsSending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || isSending || availability !== "available") return;

    const history = messages.at(-1)?.role === "user" ? messages.slice(1, -1) : messages.slice(1);
    setMessages((current) => [
      current[0], ...history,
      { id: crypto.randomUUID(), role: "user", content: message },
    ]);
    setDraft("");
    void sendMessage(message, history);
  }

  function retryLastMessage() {
    if (isSending) return;
    const lastMessage = messages.at(-1);
    if (!lastMessage || lastMessage.role !== "user") return;
    void sendMessage(lastMessage.content, messages.slice(1, -1));
  }

  function resetConversation() {
    if (isSending) return;
    setMessages([createWelcome(lang, copy.welcome)]);
    setDraft("");
    setErrorCode(null);
    inputRef.current?.focus();
  }

  function handleComposerKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <div className={`chat-widget ${isOpen ? "chat-widget-open" : ""}`} dir={lang === "ar" ? "rtl" : "ltr"}>
      {isOpen && (
        <section
          id="chat-panel"
          className="chat-panel"
          aria-labelledby="chat-title"
          aria-modal="false"
          role="dialog"
          lang={lang}
        >
          <header className="chat-header">
            <div className="chat-header-copy">
              <span className="chat-status-dot" aria-hidden="true" />
              <div>
                <h2 id="chat-title">{copy.name}</h2>
                <p>{mode === "guide" && availability === "available" ? copy.guideIntro : copy.intro}</p>
              </div>
            </div>
            <div className="chat-header-actions">
              {availability === "available" && (
                <button
                  type="button"
                  className="chat-icon-button"
                  onClick={resetConversation}
                  disabled={isSending}
                  aria-label={copy.reset}
                  title={copy.reset}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4.5 8.5A8 8 0 1 1 4 14" />
                    <path d="M4.5 3.5v5h5" />
                  </svg>
                </button>
              )}
              <button
                type="button"
                className="chat-icon-button"
                onClick={() => setIsOpen(false)}
                aria-label={copy.close}
                title={copy.close}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
          </header>

          {availability === "available" ? (
            <>
              <div
                className="chat-transcript"
                ref={transcriptRef}
                role="log"
                aria-live="polite"
                aria-relevant="additions text"
                aria-label={copy.name}
                aria-busy={isSending}
              >
                {mode === "guide" && (
                  <div className="chat-mode-note" role="status">{copy.guideNotice}</div>
                )}
                {messages.map((message) => (
                  <article
                    className={`chat-message chat-message-${message.role}`}
                    key={message.id}
                  >
                    <span className="chat-message-author">
                      {message.role === "user" ? copy.you : message.mode === "guide" ? copy.guideName : copy.assistant}
                    </span>
                    <div className="chat-bubble">
                      {message.role === "assistant" ? (
                        <AssistantReply text={message.content} />
                      ) : (
                        <p>{message.content}</p>
                      )}
                    </div>
                  </article>
                ))}
                {isSending && (
                  <div className="chat-typing" role="status" aria-label={copy.sending}>
                    <span />
                    <span />
                    <span />
                  </div>
                )}
                {errorCode && (
                  <div className="chat-error" role="alert">
                    <p>{copy.errors[errorCode]}</p>
                    {messages.at(-1)?.role === "user" && (
                      <button type="button" onClick={retryLastMessage} disabled={isSending}>
                        {copy.retry}
                      </button>
                    )}
                  </div>
                )}
              </div>
              <p className="chat-privacy">{mode === "guide" ? copy.guidePrivacy : copy.privacy}</p>
              <form className="chat-composer" onSubmit={handleSubmit}>
                <label className="sr-only" htmlFor="chat-message">
                  {copy.inputLabel}
                </label>
                <textarea
                  ref={inputRef}
                  id="chat-message"
                  name="message"
                  rows={2}
                  maxLength={MAX_MESSAGE_LENGTH}
                  placeholder={copy.placeholder}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={handleComposerKeyDown}
                  disabled={isSending}
                />
                <button
                  type="submit"
                  className="chat-send-button"
                  aria-label={copy.send}
                  title={copy.send}
                  disabled={!draft.trim() || isSending}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12 20 4l-5 16-3-7-8-1Z" />
                    <path d="m12 13 4-4" />
                  </svg>
                </button>
              </form>
            </>
          ) : (
            <div className="chat-unavailable" role="status">
              {availability === "unavailable" && (
                <div className="chat-unavailable-mark" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 5.5h16v11H9l-5 3v-14Z" />
                    <path d="M8 10h8M8 13h5" />
                  </svg>
                </div>
              )}
              <h3>
                {availability === "unknown"
                  ? copy.checking
                  : copy.unavailableTitle}
              </h3>
              {availability === "unavailable" && (
                <>
                  <p>{copy.unavailableBody}</p>
                  <button className="chat-reconnect" type="button" onClick={() => setAvailability("unknown")}>{copy.retry}</button>
                </>
              )}
              <div className="chat-contact-actions">
                <a href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">
                  {copy.whatsapp}
                  <span dir="ltr">{contactDetails.whatsapp}</span>
                </a>
                <a href={contactDetails.phoneHref}>
                  {copy.call}
                  <span dir="ltr">{contactDetails.phone}</span>
                </a>
                <a href={contactDetails.emailHref}>
                  {copy.email}
                  <span>{contactDetails.email}</span>
                </a>
              </div>
            </div>
          )}
        </section>
      )}

      <button
        ref={launcherRef}
        id="chat-launcher"
        className="chat-launcher"
        type="button"
        onClick={() => {
          if (!isOpen && availability === "unavailable") setAvailability("unknown");
          setIsOpen((open) => !open);
        }}
        aria-label={isOpen ? copy.close : copy.launcher}
        aria-expanded={isOpen}
        aria-controls="chat-panel"
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 5.5h16v11H9l-5 3v-14Z" />
            <path d="M8 10h8M8 13h5" />
          </svg>
        )}
        <span className="chat-launcher-label">{lang === "ar" ? "اسأل مساعد ركن" : "Chat with us"}</span>
      </button>
    </div>
  );
}
