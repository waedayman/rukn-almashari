import { contactDetails, serviceContent, serviceNames, serviceSlugs, type ServiceSlug } from "./site-data";
import type { ChatInput, ChatResult } from "./chat-handler";

// A deterministic, bilingual company-information guide. It does not imitate a
// generative model, make estimates, or infer unavailable business information.
const aliases: Record<ServiceSlug, RegExp> = {
  "swimming-pools": /\b(pool|pools|swimming)\b|مسبح|مسابح|سباح/u,
  sauna: /\b(sauna|saunas|steam)\b|ساونا|بخار/u,
  "jacuzzi-spa": /\b(jacuzzi|jacuzzis|spa|spas|hydrotherapy)\b|جاكوزي|سبا|علاج مائي/u,
  "water-fountains": /\b(fountain|fountains|waterfall|waterfalls|water feature|water features)\b|نافون|نافور|نوافير|شلال|عناصر مائي/u,
  landscaping: /\b(landscape|landscaping|garden|gardens|outdoor|planting|irrigation)\b|حديق|حدائق|تنسيق|زراع|ري المساح|خارجي/u,
  "maintenance-renovation": /\b(maintenance|maintain|repair|renovation|renovate|restore|restoration)\b|صيان|ترميم|تجديد|اصلاح/u,
  "equipment-spare-parts": /\b(equipment|spare parts?|pump|pumps|filter|filters|filtration|accessories|catalogue|catalogues|catalog|catalogs)\b|معدات|قطع غيار|مضخ|فلاتر|ترشيح|اكسسوار|كتالوج/u,
};

function normalize(message: string) {
  return message.toLowerCase().normalize("NFKC").replace(/[\u064B-\u065F\u0670\u0640]/gu, "").replace(/[أإآ]/gu, "ا").trim();
}

export function generateCompanyGuide(input: ChatInput): ChatResult {
  const ar = input.responseLanguage === "ar";
  const lang = ar ? "ar" : "en";
  const q = normalize(input.message);
  const contact = ar
    ? `هاتف: ${contactDetails.phone}\nواتساب: ${contactDetails.whatsapp}\nالبريد الإلكتروني: ${contactDetails.email}`
    : `Phone: ${contactDetails.phone}\nWhatsApp: ${contactDetails.whatsapp}\nEmail: ${contactDetails.email}`;
  const askTeam = ar ? "يرجى التواصل مع فريق الشركة لتأكيد التفاصيل والمتطلبات." : "Please contact the company team to confirm details and requirements.";
  const services = () => (ar ? "تشمل خدماتنا:" : "Our seven service areas are:") + "\n" + serviceSlugs.map(slug => "- " + serviceNames[lang][slug]).join("\n");
  const matched = serviceSlugs.filter(slug => aliases[slug].test(q));
  let text: string;
  if (/\b(price|prices|pricing|cost|quote|quotation|estimate|discount|warranty|guarantee|stock|availability|available|timeline|duration|book|booking|reserve)\b|سعر|اسعار|تكلف|كم يكلف|عرض سعر|ضمان|متوفر|متاح|مده التنفيذ|مدة التنفيذ|حجز/u.test(q)) {
    text = (ar ? "تُحدد الأسعار والمواصفات والتوفر والضمان والمدة بعد مراجعة نطاق العمل واحتياجك. لا أستطيع تأكيدها مسبقاً." : "Prices, specifications, availability, warranties and delivery times require confirmation after reviewing your requirements. I cannot confirm them in advance.") + "\n\n" + contact;
  } else if (/\b(vat|tax|commercial registration|registration number|national number|cr)\b|ضريب|سجل تجاري|رقم السجل|رقم وطني/u.test(q)) {
    text = ar ? "السجل التجاري / الرقم الوطني: 7050076301\nالرقم الضريبي: 313005417500003" : "Commercial registration / national number: 7050076301\nVAT registration: 313005417500003";
  } else if (/\b(location|address|where|riyadh|office|postal|map)\b|عنوان|موقع|وين|اين|الرياض|حي الياسمين|بريد.*رمز/u.test(q)) {
    text = (ar ? "حي الياسمين، طريق أنس بن مالك، الرياض، المملكة العربية السعودية. الرمز البريدي: 13325." : "Al Yasmin District, Anas Bin Malik Road, Riyadh, Saudi Arabia. Postal code: 13325.") + "\n\n" + contact;
  } else if (/\b(hours|opening|open|working hours)\b|ساعات|دوام|مواعيد العمل/u.test(q)) {
    text = ar ? "ساعات العمل بحسب معلومات الشركة: على مدار الساعة (24/7)." : "Working hours supplied by the company: 24/7.";
  } else if (/\b(contact|phone|call|email|whats\s*app|number|reach)\b|تواصل|اتصال|هاتف|جوال|واتساب|ايميل|بريد الكتروني|رقمكم/u.test(q)) {
    text = contact;
  } else if (/\b(manager|founder|established|experience|years|about company)\b|مدير|خبرة|تاسست|تاسيس|سنوات|من انتم|عن الشركة/u.test(q)) {
    text = ar ? "لدى شركة ركن المشاريع المتنوعة نحو 30 عاماً من الخبرة المتراكمة في السوق السعودي، بينما تأسس الكيان القانوني الحالي قبل نحو عامين كشركة استثمار أجنبي. المدير العام: عبدالرحمن عمر صالحية." : "Rukn Almashari Almutanawwia Company has approximately 30 years of accumulated experience in the Saudi market. The current legal entity was established around two years ago as a foreign-investment company. General Manager: Abdelrahman Omar Salheya.";
  } else if (/\b(career|careers|jobs?|employment|apply)\b|وظيف|وظائف|توظيف/u.test(q)) {
    text = ar ? "يمكنك تقديم طلب عبر صفحة الوظائف في الموقع من قائمة التنقل." : "You can apply through the Careers page in the website navigation.";
  } else if (/\b(completed projects|portfolio|past projects|references|testimonials)\b|مشاريع سابق|مشاريع منفذ|اعمال سابق|سابقة/u.test(q)) {
    text = ar ? "ستُضاف صور المشاريع الفعلية ودراسات الحالات بعد اعتمادها من الشركة. الصور الحالية في الموقع توضيحية وليست إثباتاً لمشاريع منفذة." : "Actual project photographs and case studies will be added once approved by the company. Current site imagery is illustrative, not evidence of completed projects.";
  } else if (matched.length) {
    text = matched.slice(0, 3).map(slug => serviceNames[lang][slug] + ": " + serviceContent[lang][slug].description).join("\n\n") + "\n\n" + askTeam;
  } else if (/\b(services?|offer|what do you do|hello|hi|hey|help)\b|خدمات|تقدم|مرحبا|السلام عليكم|اهلا|هلا|مساعد/u.test(q)) {
    text = services();
  } else {
    // For short follow-ups, retain a recent service topic without inventing answers.
    const recent = [...input.history].reverse().find(m => m.role === "user");
    const prior = recent && serviceSlugs.find(slug => aliases[slug].test(normalize(recent.content)));
    if (prior && /\b(details|more|tell me|what about|how)\b|تفاصيل|المزيد|كيف/u.test(q)) {
      text = serviceNames[lang][prior] + ": " + serviceContent[lang][prior].description + "\n\n" + askTeam;
    } else {
      text = (ar ? "أستطيع مساعدتك بمعلومات الشركة المؤكدة وخدماتها وطرق التواصل. لم أتمكن من تأكيد إجابة هذا السؤال." : "I can help with confirmed company services and contact details. I cannot confirm an answer to that question.") + "\n\n" + contact;
    }
  }
  return { text };
}
