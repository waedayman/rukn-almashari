import type { Locale } from "./site-data";

export type ChatErrorCode =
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
  | "INCOMPLETE_RESPONSE"
  | "NETWORK_ERROR";

export const chatCopy = {
  ar: {
    name: "مساعد ركن الذكي",
    launcher: "افتح مساعد ركن الذكي",
    close: "إغلاق المحادثة",
    reset: "بدء محادثة جديدة",
    welcome:
      "مرحباً بك. أنا مساعد ركن الذكي. يمكنني مساعدتك في التعرف على خدماتنا ومعلومات التواصل.",
    intro: "مساعد ذكي للتعريف بخدمات الشركة ومعلوماتها",
    guideName: "دليل معلومات ركن",
    guideIntro: "دليل خدمات الشركة ومعلومات التواصل",
    guideNotice: "وضع دليل المعلومات: خدمة Gemini غير متاحة حالياً. يمكنك السؤال عن الخدمات ومعلومات الشركة المؤكدة.",
    guidePrivacy: "قد تُرسل رسالتك إلى Gemini عند عودة الخدمة. لا تشارك معلومات شخصية أو سرية.",
    inputLabel: "اكتب رسالتك",
    placeholder: "اكتب سؤالك هنا…",
    send: "إرسال الرسالة",
    sending: "جارٍ إعداد الرد…",
    you: "أنت",
    assistant: "مساعد ركن",
    privacy:
      "تُرسل رسالتك إلى Google Gemini لتوليد الرد. تجنب مشاركة المعلومات الشخصية أو السرية.",
    checking: "جارٍ التحقق من توفر المساعد…",
    unavailableTitle: "المساعد غير متاح حالياً",
    unavailableBody:
      "المساعد الذكي غير متاح حالياً. يمكنك التواصل مباشرة مع فريق الشركة.",
    contact: "تواصل مباشرة",
    call: "اتصال",
    email: "البريد الإلكتروني",
    whatsapp: "واتساب",
    retry: "إعادة المحاولة",
    errors: {
      INVALID_REQUEST: "تعذر فهم الرسالة. راجعها ثم حاول مرة أخرى.",
      REQUEST_TOO_LARGE: "الرسالة أو سجل المحادثة طويل جداً.",
      ORIGIN_NOT_ALLOWED: "تعذر التحقق من مصدر الطلب. حدّث الصفحة ثم حاول مجدداً.",
      UNSUPPORTED_CONTENT_TYPE: "تعذر إرسال الرسالة بهذه الصيغة.",
      RATE_LIMITED: "تم إرسال رسائل كثيرة خلال وقت قصير. انتظر قليلاً ثم حاول مجدداً.",
      RATE_LIMIT_UNAVAILABLE:
        "خدمة المحادثة غير متاحة مؤقتاً. تواصل معنا مباشرة.",
      CHAT_UNAVAILABLE:
        "خدمة المساعد غير مُهيأة حالياً. تواصل معنا عبر الهاتف أو واتساب أو البريد.",
      MODEL_UNAVAILABLE:
        "نموذج الذكاء الاصطناعي غير متاح حالياً. تواصل معنا مباشرة.",
      MODEL_TIMEOUT: "استغرق إعداد الرد وقتاً أطول من المتوقع. حاول مرة أخرى.",
      MODEL_PROVIDER_TIMEOUT:
        "انتهت مهلة استجابة خدمة الذكاء الاصطناعي. حاول مرة أخرى بعد قليل.",
      MODEL_RATE_LIMITED:
        "خدمة الذكاء الاصطناعي مشغولة حالياً. حاول بعد قليل أو تواصل معنا مباشرة.",
      MODEL_AUTH_ERROR: "تعذر الاتصال بخدمة الذكاء الاصطناعي. حاول لاحقاً أو تواصل معنا مباشرة.",
      MODEL_ERROR:
        "تعذر الحصول على رد موثوق حالياً. حاول مرة أخرى أو تواصل معنا مباشرة.",
      EMPTY_RESPONSE: "لم يصل رد مكتمل. حاول مرة أخرى.",
      INCOMPLETE_RESPONSE: "لم يصل رد مكتمل. أعد المحاولة بسؤال أقصر.",
      NETWORK_ERROR: "تعذر الاتصال بالخدمة. تحقق من اتصالك ثم أعد المحاولة.",
    },
  },
  en: {
    name: "Rukn AI Assistant",
    launcher: "Open Rukn AI Assistant",
    close: "Close chat",
    reset: "Start a new conversation",
    welcome:
      "Welcome. I’m Rukn AI Assistant. I can help with information about our services and how to contact us.",
    intro: "A helpful guide to our services and company information",
    guideName: "Rukn information guide",
    guideIntro: "Guide to our services and contact details",
    guideNotice: "Information guide mode: Gemini is currently unavailable. You can still ask about our services and confirmed company information.",
    guidePrivacy: "Your messages may be sent to Gemini when available. Avoid sharing personal or confidential information.",
    inputLabel: "Write your message",
    placeholder: "Type your question…",
    send: "Send message",
    sending: "Preparing a reply…",
    you: "You",
    assistant: "Rukn Assistant",
    privacy:
      "Your message is sent to Google Gemini to generate a reply. Avoid sharing personal or confidential information.",
    checking: "Checking assistant availability…",
    unavailableTitle: "Assistant currently unavailable",
    unavailableBody:
      "The AI assistant is currently unavailable. You can contact the company directly.",
    contact: "Contact us directly",
    call: "Call",
    email: "Email",
    whatsapp: "WhatsApp",
    retry: "Try again",
    errors: {
      INVALID_REQUEST: "We couldn’t understand that message. Please review it and try again.",
      REQUEST_TOO_LARGE: "That message or conversation is too long.",
      ORIGIN_NOT_ALLOWED: "We couldn’t verify the request origin. Refresh and try again.",
      UNSUPPORTED_CONTENT_TYPE: "The message could not be sent in this format.",
      RATE_LIMITED: "Too many messages were sent in a short time. Please wait and try again.",
      RATE_LIMIT_UNAVAILABLE: "Chat is temporarily unavailable. Please contact us directly.",
      CHAT_UNAVAILABLE:
        "The AI assistant is not configured yet. Contact us by phone, WhatsApp or email.",
      MODEL_UNAVAILABLE:
        "The AI model is currently unavailable. Please contact us directly.",
      MODEL_TIMEOUT: "The reply took longer than expected. Please try again.",
      MODEL_PROVIDER_TIMEOUT:
        "Google's AI service returned a gateway timeout. Please try again shortly.",
      MODEL_RATE_LIMITED:
        "The AI service is busy right now. Try shortly or contact us directly.",
      MODEL_AUTH_ERROR: "The AI service could not be accessed. Try later or contact us directly.",
      MODEL_ERROR:
        "We couldn’t get a reliable reply right now. Try again or contact us directly.",
      EMPTY_RESPONSE: "No complete reply was received. Please try again.",
      INCOMPLETE_RESPONSE: "No complete reply was received. Try again with a shorter question.",
      NETWORK_ERROR: "Couldn’t connect to the service. Check your connection and retry.",
    },
  },
} satisfies Record<
  Locale,
  {
    name: string;
    launcher: string;
    close: string;
    reset: string;
    welcome: string;
    intro: string;
    guideName: string;
    guideIntro: string;
    guideNotice: string;
    guidePrivacy: string;
    inputLabel: string;
    placeholder: string;
    send: string;
    sending: string;
    you: string;
    assistant: string;
    privacy: string;
    checking: string;
    unavailableTitle: string;
    unavailableBody: string;
    contact: string;
    call: string;
    email: string;
    whatsapp: string;
    retry: string;
    errors: Record<ChatErrorCode, string>;
  }
>;
