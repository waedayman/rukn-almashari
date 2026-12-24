export type Locale = "ar" | "en";

export const managerNames: Record<Locale, string> = {
  ar: "عبدالرحمن عمر صالحية",
  en: "Abdelrahman Omar Salheya",
};

export const serviceSlugs = [
  "swimming-pools",
  "sauna",
  "jacuzzi-spa",
  "water-fountains",
  "landscaping",
  "maintenance-renovation",
  "equipment-spare-parts",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export const serviceImages: Record<ServiceSlug, string> = {
  "swimming-pools": "/images/services/swimming-pools.webp",
  sauna: "/images/services/sauna.webp",
  "jacuzzi-spa": "/images/services/jacuzzi-hydrotherapy.webp",
  "water-fountains": "/images/services/waterfall-feature.webp",
  landscaping: "/images/services/landscaping.webp",
  "maintenance-renovation": "/images/services/pump-servicing.webp",
  "equipment-spare-parts": "/images/services/water-heating-equipment.webp",
};

export const labels = {
  ar: {
    company: "شركة ركن المشاريع المتنوعة",
    englishCompany: "Rukn Almashari Almutanawwia Company",
    home: "الرئيسية",
    services: "خدماتنا",
    navServices: "مجالات العمل",
    about: "من نحن",
    contact: "تواصل معنا",
    chatAssistant: "تحدث مع مساعدنا الذكي",
    projects: "الأعمال السابقة",
    catalogues: "الكتالوجات",
    language: "English",
    languageLabel: "عرض الموقع باللغة الإنجليزية",
    menu: "القائمة",
    closeMenu: "إغلاق القائمة",
    explore: "اكتشف الخدمة",
    relatedServices: "استكشف مجالات أخرى",
    learnMore: "اعرف المزيد",
    reference: "صور توضيحية",
    call: "اتصل بنا",
    email: "البريد الإلكتروني",
    whatsapp: "واتساب",
    address: "العنوان",
    hours: "ساعات العمل",
    allDay: "على مدار الساعة — 24/7",
    locationTitle: "موقعنا في الرياض",
    mapLink: "افتح الموقع في خرائط Google",
    manager: "المدير العام",
    legal: "بيانات المنشأة",
    commercialRegistration: "السجل التجاري / الرقم الوطني",
    vat: "الرقم الضريبي",
    municipalLicense: "رخصة البلدية",
    footerTagline: "حلول متكاملة للمياه والعافية والمساحات الخارجية.",
    copyright: "جميع الحقوق محفوظة.",
    backHome: "العودة إلى الرئيسية",
    imageNote: "صور تصورية توضيحية وليست لمشاريع منفذة من الشركة.",
    projectsEyebrow: "الأعمال السابقة",
    projectsTitle: "أمثلة الأعمال قريباً",
    projectsMessage:
      "نعمل على إعداد أمثلة موثقة للأعمال. ستُضاف هنا عند توفر صور ومعلومات معتمدة.",
    cataloguesEyebrow: "الكتالوجات والمواد التعريفية",
    cataloguesTitle: "مواد الشركة قريباً",
    cataloguesMessage:
      "لا تتوفر كتالوجات أو ملفات تنزيل معتمدة حالياً. سنضيف المواد هنا عند اعتمادها.",
  },
  en: {
    company: "Rukn Almashari Almutanawwia Company",
    englishCompany: "Rukn Almashari Almutanawwia Company",
    home: "Home",
    services: "Our services",
    navServices: "What we do",
    about: "About us",
    contact: "Contact us",
    chatAssistant: "Chat with our AI assistant",
    projects: "Previous work",
    catalogues: "Catalogues",
    language: "العربية",
    languageLabel: "View this website in Arabic",
    menu: "Menu",
    closeMenu: "Close menu",
    explore: "Explore service",
    relatedServices: "Explore related services",
    learnMore: "Learn more",
    reference: "Illustrative imagery",
    call: "Call us",
    email: "Email",
    whatsapp: "WhatsApp",
    address: "Address",
    hours: "Working hours",
    allDay: "Available around the clock — 24/7",
    locationTitle: "Find us in Riyadh",
    mapLink: "Open location in Google Maps",
    manager: "General Manager",
    legal: "Business information",
    commercialRegistration: "Commercial registration / national number",
    vat: "VAT registration number",
    municipalLicense: "Municipal licence",
    footerTagline:
      "Integrated solutions for water, wellness and outdoor spaces.",
    copyright: "All rights reserved.",
    backHome: "Back to home",
    imageNote:
      "Illustrative concept imagery; none of these depict completed Rukn projects.",
    projectsEyebrow: "Previous work",
    projectsTitle: "Project examples coming soon",
    projectsMessage:
      "Verified examples are being prepared. Project photographs and details will be added when approved.",
    cataloguesEyebrow: "Catalogues and brochures",
    cataloguesTitle: "Company materials coming soon",
    cataloguesMessage:
      "No approved catalogues or download files are available yet. Materials will be added here when ready.",
  },
} as const;

export const serviceNames: Record<Locale, Record<ServiceSlug, string>> = {
  ar: {
    "swimming-pools": "المسابح",
    sauna: "الساونا وحمامات البخار",
    "jacuzzi-spa": "الجاكوزي والسبا",
    "water-fountains": "النوافير والشلالات",
    landscaping: "تنسيق الحدائق والأعمال الخارجية",
    "maintenance-renovation": "الصيانة والترميم والتجديد",
    "equipment-spare-parts": "المعدات والإكسسوارات وقطع الغيار",
  },
  en: {
    "swimming-pools": "Swimming pools",
    sauna: "Sauna & steam rooms",
    "jacuzzi-spa": "Jacuzzi & spa",
    "water-fountains": "Fountains & water features",
    landscaping: "Landscaping & outdoor works",
    "maintenance-renovation": "Maintenance & renovation",
    "equipment-spare-parts": "Equipment, accessories & spare parts",
  },
};

export const homeContent = {
  ar: {
    eyebrow: "خبرة متراكمة في السوق السعودي",
    headline: "نصمم مساحات استثنائية، وننفذ حلولاً تدوم",
    intro:
      "حلول متكاملة للتصميم والتنفيذ والتوريد والتركيب والصيانة، ترتقي بجودة المساحات المائية والخارجية.",
    aboutEyebrow: "من نحن",
    aboutTitle: "خبرة راسخة. ورؤية متجددة.",
    aboutBody:
      "تمتد خبرة الشركة المتراكمة في السوق السعودي لنحو 30 عاماً. أما الكيان القانوني الحالي، فقد تأسس قبل نحو عامين كشركة استثمار أجنبي؛ وهو تمييز مهم بين الخبرة المتراكمة وتاريخ تأسيس الشركة.",
    aboutSecond:
      "نعمل في تصميم وإنشاء وتوريد وتركيب وصيانة وتشغيل المسابح والساونا وغرف البخار والجاكوزي والسبا والنوافير والحدائق والمساحات الخارجية في الرياض، إلى جانب الترميم والتجديد والمعدات وقطع الغيار.",
    servicesEyebrow: "مجالات العمل",
    servicesTitle: "مساحات ترتقي بأسلوب الحياة",
    servicesIntro:
      "سبعة مجالات مترابطة تغطي التصميم والتخطيط والتنفيذ والتوريد والتركيب والصيانة والتجديد، مع وضوح في نطاق العمل.",
    processEyebrow: "منهجية العمل",
    processTitle: "خطوات واضحة من البداية",
    processIntro:
      "نتعامل مع كل طلب وفق احتياجه وموقعه ونطاقه، ونوضح الخطوات قبل بدء التنفيذ.",
    process: [
      {
        title: "فهم الاحتياج",
        body: "نستمع إلى رؤيتك ونجمع تفاصيل المساحة والاستخدام المتوقع.",
      },
      {
        title: "التصميم والتخطيط",
        body: "نناقش الحل المناسب ونحدد نطاق الأعمال والمتطلبات.",
      },
      {
        title: "التنفيذ والتوريد",
        body: "تنسيق أعمال الإنشاء والتوريد والتركيب بحسب نطاق المشروع.",
      },
      {
        title: "الصيانة والتشغيل",
        body: "خدمات متابعة وصيانة وتشغيل وفق ما يتم الاتفاق عليه.",
      },
    ],
    capabilitiesEyebrow: "منهجية متكاملة",
    capabilitiesTitle: "من التصميم إلى التجديد",
    capabilitiesIntro:
      "مسار عمل مترابط يواكب احتياج المشروع من الفكرة الأولى إلى العناية المستمرة.",
    capabilities: [
      "التصميم",
      "الإنشاء",
      "التوريد",
      "التركيب",
      "الصيانة",
      "التجديد",
    ],
    differenceEyebrow: "لماذا ركن المشاريع",
    differenceTitle: "شريك يركز على احتياج المشروع",
    reasons: [
      {
        title: "خبرة متراكمة",
        body: "نحو 30 عاماً من الخبرة المتراكمة في السوق السعودي.",
      },
      {
        title: "مجالات متكاملة",
        body: "خدمات للمياه والعافية والمساحات الخارجية ضمن جهة واحدة.",
      },
      {
        title: "وضوح في التعامل",
        body: "تحديد نطاق العمل ومراحله بالتفاهم مع العميل.",
      },
    ],
    ctaEyebrow: "مساحتك القادمة تبدأ بفكرة",
    ctaTitle: "مساحتك القادمة تبدأ بحوار.",
    contactEyebrow: "تواصل معنا",
    contactTitle: "نحن في خدمتك",
    location:
      "حي الياسمين، طريق أنس بن مالك، الرياض، المملكة العربية السعودية",
    postalCode: "الرمز البريدي 13325",
  },
  en: {
    eyebrow: "Accumulated experience in the Saudi market",
    headline: "Spaces shaped by water. Built to endure.",
    intro:
      "Integrated design, construction, supply, installation and maintenance for exceptional water and outdoor spaces.",
    aboutEyebrow: "About us",
    aboutTitle: "Rooted in experience. Shaped by purpose.",
    aboutBody:
      "The company’s accumulated experience in the Saudi market spans approximately 30 years. The current legal entity was established around two years ago as a foreign-investment company—a distinction between accumulated experience and the company’s founding date.",
    aboutSecond:
      "Based in Riyadh, our work spans pools, saunas and steam rooms, jacuzzis and spas, fountains, gardens and outdoor spaces, alongside renovation, equipment and spare parts.",
    servicesEyebrow: "What we do",
    servicesTitle: "Spaces made for living",
    servicesIntro:
      "Seven connected disciplines spanning design, planning, implementation, supply, installation, maintenance and renovation, with a clearly discussed scope.",
    processEyebrow: "How we work",
    processTitle: "A clear process from the outset",
    processIntro:
      "Every enquiry is considered in light of its requirements, location and scope, with next steps discussed before work begins.",
    process: [
      {
        title: "Understand the brief",
        body: "We listen to your vision and gather details about the space and intended use.",
      },
      {
        title: "Design and plan",
        body: "We discuss a suitable approach and establish the scope and requirements.",
      },
      {
        title: "Deliver and install",
        body: "Construction, supply and installation are coordinated to the agreed scope.",
      },
      {
        title: "Maintain and operate",
        body: "Ongoing maintenance and operation can be discussed as part of the brief.",
      },
    ],
    capabilitiesEyebrow: "Connected capabilities",
    capabilitiesTitle: "From design to renewal",
    capabilitiesIntro:
      "A connected project lifecycle, from the first concept through ongoing care.",
    capabilities: [
      "Design",
      "Construction",
      "Supply",
      "Installation",
      "Maintenance",
      "Renovation",
    ],
    differenceEyebrow: "Why Rukn Almashari Almutanawwia Company",
    differenceTitle: "A partner focused on your requirements",
    reasons: [
      {
        title: "Accumulated experience",
        body: "Approximately 30 years of accumulated experience in the Saudi market.",
      },
      {
        title: "Connected disciplines",
        body: "Water, wellness and outdoor-space services brought together.",
      },
      {
        title: "A considered approach",
        body: "Scope and stages are discussed in coordination with each client.",
      },
    ],
    ctaEyebrow: "Your next space starts with an idea",
    ctaTitle: "Your next space begins with a conversation.",
    contactEyebrow: "Contact",
    contactTitle: "We’re here to help",
    location:
      "Al Yasmin District, Anas Bin Malik Road, Riyadh, Saudi Arabia",
    postalCode: "Postal code 13325",
  },
} as const;

export type ServicePageContent = {
  title: string;
  eyebrow: string;
  description: string;
  alt: string;
  introduction: string;
  overviewTitle: string;
  overview: string;
  workTitle: string;
  work: string[];
  equipmentTitle: string;
  equipment: string;
};

export const serviceContent: Record<
  Locale,
  Record<ServiceSlug, ServicePageContent>
> = {
  ar: {
    "swimming-pools": {
      title: "المسابح",
      eyebrow: "تصميم وتنفيذ المسابح",
      description:
        "نحوّل المساحات المائية إلى جزء أصيل من المكان؛ من تصميم المسبح وإنشائه إلى اختيار التشطيبات وتجهيز أنظمة المياه والعناية به.",
      alt: "صورة مرجعية لمسبح خارجي بجوار فيلا حجرية مضاءة عند الغروب",
      introduction:
        "المسبح الذي ينسجم مع تفاصيل المكان يبدأ بتصميم مدروس. نقدّم حلولاً للمسابح تشمل التخطيط والإنشاء والعزل والتشطيب، مع تجهيز أنظمة تدوير المياه والترشيح والمعالجة بما يناسب احتياجات المشروع.",
      overviewTitle: "تصميم يتجاوز الشكل",
      overview:
        "نبدأ بفهم المساحة والغرض من الاستخدام، ثم ننسّق شكل الحوض وأبعاده وتشطيباته مع العزل المائي والمعدات اللازمة. يجمع هذا النهج بين المظهر المعماري ومتطلبات التشغيل والصيانة منذ مرحلة التخطيط.",
      workTitle: "الخدمات ضمن هذا المجال",
      work: [
        "التصميم والتخطيط الهندسي للمسابح",
        "الإنشاء والعزل المائي وأعمال التشطيب",
        "أنظمة الترشيح والتدوير والمضخات ومعالجة المياه",
        "التوريد والتركيب والصيانة والتشغيل",
        "الترميم والتجديد وقطع الغيار",
      ],
      equipmentTitle: "التجهيزات والعناية",
      equipment:
        "تُختار المضخات والمرشحات ومكونات معالجة المياه والإضاءة والملحقات وفق أبعاد المسبح واحتياجاته الفنية، وتُراجع احتياجات الصيانة وتوفر قطع الغيار مع الفريق.",
    },
    sauna: {
      title: "الساونا وحمامات البخار",
      eyebrow: "تصميم وتجهيز مساحات العافية",
      description:
        "مساحات استرخاء تجمع دفء الساونا وهدوء البخار. نخطط الغرف ونجهزها بالمواد وأنظمة التسخين والتحكم الملائمة لطبيعة الاستخدام.",
      alt: "صورة مرجعية لساونا خشبية بمقاعد ومدفأة أحجار",
      introduction:
        "نصمّم ونجهّز غرف الساونا وحمامات البخار كمساحات عافية متكاملة، مع مراعاة توزيع المقاعد والتشطيبات والعزل والتهوية والتجهيزات المناسبة للحرارة والرطوبة.",
      overviewTitle: "أجواء هادئة بتفاصيل مدروسة",
      overview:
        "تختلف متطلبات الساونا الجافة عن غرف البخار، لذا ندرس مساحة الغرفة وظروفها قبل تحديد أنظمة التسخين أو توليد البخار والتحكم. يشمل العمل تجهيز الغرفة وتركيب المكونات ومراجعة الوصول إليها لأغراض الصيانة.",
      workTitle: "الخدمات ضمن هذا المجال",
      work: [
        "تصميم غرف الساونا والبخار وتجهيز المساحات",
        "تنفيذ وتركيب المعدات وأنظمة التحكم",
        "توريد معدات التسخين والبخار بحسب نطاق المشروع",
        "الصيانة والتشغيل واستبدال المكونات",
        "الإكسسوارات وقطع الغيار ذات الصلة",
      ],
      equipmentTitle: "التجهيزات والعناية",
      equipment:
        "نناقش السخانات ومولدات البخار ووحدات التحكم والأبواب والمقاعد والمكونات البديلة، مع مراعاة مواصفات النظام ومتطلبات الغرفة والتوفر الفعلي.",
    },
    "jacuzzi-spa": {
      title: "الجاكوزي والسبا",
      eyebrow: "حلول الجاكوزي والسبا",
      description:
        "نصمّم ونجهّز أحواض الجاكوزي ومناطق السبا بتوزيع مريح للمقاعد والنفاثات المائية، وأنظمة تدفئة وترشيح وتحكم ملائمة.",
      alt: "صورة تصورية لجاكوزي حجري خارجي ونفاثات مائية",
      introduction:
        "نجمع بين التصميم المريح وحركة المياه والتجهيزات الفنية لتطوير مناطق الجاكوزي والسبا. يمتد نطاق خدماتنا من تخطيط المكان إلى التوريد والتركيب والتشغيل والصيانة وفق متطلبات الموقع.",
      overviewTitle: "الراحة تبدأ من التفاصيل",
      overview:
        "ندرس شكل الحوض وموقعه وكيفية استخدامه، ثم ننسّق توزيع المقاعد والنفاثات وأنظمة التدوير والتسخين والترشيح. كما نراعي سهولة الوصول إلى المكونات عند الحاجة إلى الصيانة أو الاستبدال.",
      workTitle: "الخدمات ضمن هذا المجال",
      work: [
        "تخطيط وتصميم مساحات الجاكوزي والسبا",
        "أعمال الإنشاء والتنفيذ",
        "توريد وتركيب معدات التدوير والعلاج المائي وأنظمة التحكم",
        "الصيانة والتشغيل",
        "الإكسسوارات وقطع الغيار ذات الصلة",
      ],
      equipmentTitle: "التجهيزات والعناية",
      equipment:
        "يمكن مناقشة المضخات والنفاثات وأجهزة التسخين والتحكم وملحقات الأحواض، على أن تُحدد المواصفات والتوافق والتوفر وفق النظام المطلوب.",
    },
    "water-fountains": {
      title: "النوافير والشلالات",
      eyebrow: "عناصر مائية معمارية",
      description:
        "نوافير وشلالات تضيف حركة الماء وصوته إلى العمارة والحدائق. نهتم بتكوين العنصر المائي وتشطيباته وإضاءته وأنظمة تشغيله.",
      alt: "صورة مرجعية لشلال جداري معاصر بجوار حوض مائي وحجر طبيعي",
      introduction:
        "نصمّم وننفّذ النوافير والشلالات والعناصر المائية لتنسجم مع المشهد المعماري، من أحواض الانعكاس الهادئة إلى شلالات الجدران ونوافير المداخل.",
      overviewTitle: "الماء عنصر من عناصر العمارة",
      overview:
        "تبدأ الفكرة بتحديد المشهد المرغوب وحركة المياه المناسبة للمكان، ثم ندرس تكوين الحوض والتشطيبات والمضخات والترشيح والإضاءة. يُحدّد نطاق الإنشاء والتوريد والتركيب والتشغيل وفق التصميم ومتطلبات الموقع.",
      workTitle: "الخدمات ضمن هذا المجال",
      work: [
        "تصميم النوافير والشلالات",
        "أعمال الإنشاء والتنفيذ",
        "توريد وتركيب المضخات وأنظمة الترشيح والإضاءة",
        "الصيانة والتشغيل",
        "المعدات والإكسسوارات وقطع الغيار",
      ],
      equipmentTitle: "التجهيزات والعناية",
      equipment:
        "نعرض خيارات المضخات والفوهات والتدوير والإضاءة وأنظمة التحكم بحسب طبيعة العنصر المائي، مع التنسيق بشأن الصيانة وملحقات النظام.",
    },
    landscaping: {
      title: "تنسيق الحدائق والأعمال الخارجية",
      eyebrow: "المساحات الخارجية والحدائق",
      description:
        "ننسّق الحدائق والأفنية والممرات والجلسات الخارجية بدمج النباتات والمواد والإضاءة والري في تصميم يتلاءم مع الموقع.",
      alt: "صورة تصورية لحديقة صحراوية تضم أشجار نخيل ونباتات وممرات حجرية",
      introduction:
        "نقدّم حلولاً للمساحات الخارجية تجمع بين الزراعة والتنسيق المعماري للممرات والأسطح وأنظمة الري والإضاءة. يُبنى التصميم على طبيعة الموقع والبيئة وطريقة استخدام المساحة.",
      overviewTitle: "مساحات خارجية تتناغم مع البيئة",
      overview:
        "ندرس حركة الأشخاص والمناطق المفتوحة والجلسات والمسارات، ثم ننسّق العناصر النباتية والأعمال الصلبة وأنظمة الري والإضاءة. نراعي إمكانات العناية المستمرة عند مناقشة المواد والنباتات المناسبة.",
      workTitle: "الخدمات ضمن هذا المجال",
      work: [
        "تصميم وتخطيط المساحات الخارجية",
        "أعمال الزراعة والتنسيق الخارجي",
        "أنظمة الري والممرات والأعمال الصلبة",
        "توريد وتركيب الإضاءة والعناصر الخارجية",
        "الصيانة والتشغيل",
        "المعدات والإكسسوارات وقطع الغيار ذات الصلة",
      ],
      equipmentTitle: "التجهيزات والعناية",
      equipment:
        "يتم تحديد عناصر الري والإضاءة والملحقات الزراعية والأعمال الخارجية وفق طبيعة الموقع والتصميم، مع مناقشة توريدها وتركيبها وصيانتها.",
    },
    "maintenance-renovation": {
      title: "الصيانة والترميم والتجديد",
      eyebrow: "العناية المستمرة وتحديث المساحات",
      description:
        "نعيد الاهتمام بالمرافق القائمة عبر فحص حالتها ومعالجة الأعطال وتجديد الأسطح والمكونات وتحديث المعدات حسب الحاجة.",
      alt: "صورة مرجعية لفني يعمل على صيانة مضخة مياه",
      introduction:
        "تستحق المسابح ومرافق العافية والعناصر المائية عناية تحافظ على مظهرها وأدائها. نقدّم خدمات الفحص والصيانة والإصلاح والترميم والتجديد بناءً على حالة الموقع ونطاق العمل المتفق عليه.",
      overviewTitle: "عناية بالمرافق القائمة",
      overview:
        "نراجع الحالة الحالية للمكونات والأسطح والتجهيزات، ونحدّد المجالات التي تحتاج إلى صيانة دورية أو إصلاح أو تحديث. يُناقش نطاق العمل قبل التنفيذ، سواء تعلّق بمعدات المياه أو التشطيبات أو أنظمة التشغيل.",
      workTitle: "الخدمات ضمن هذا المجال",
      work: [
        "الفحص ومراجعة حالة العناصر القائمة",
        "الصيانة الوقائية والتصحيحية",
        "الإصلاح والترميم والتجديد",
        "تحديث المعدات وتوريد وتركيب المكونات بحسب نطاق المشروع",
        "التشغيل والصيانة المتفق عليها",
      ],
      equipmentTitle: "العناية بالمرافق",
      equipment:
        "تتحدد أعمال الخدمة وقطع الغيار بعد مراجعة العطل أو حالة النظام. لا تُعتمد مواصفات بديلة أو مواعيد توريد إلا بعد تأكيدها مع الفريق.",
    },
    "equipment-spare-parts": {
      title: "المعدات والإكسسوارات وقطع الغيار",
      eyebrow: "تجهيزات لمجالات المياه والعافية",
      description:
        "نساعدك على اختيار معدات المياه والعافية والإكسسوارات وقطع الغيار بناءً على توافقها مع النظام ومتطلبات التركيب والتوفر.",
      alt: "صورة تصورية لمعدات ترشيح المياه ومضخة وقطع غيار",
      introduction:
        "تبدأ كفاءة أي نظام من اختيار مكوناته. نقدّم خدمات التوريد للمضخات والمرشحات والتجهيزات المرتبطة بالمسابح والساونا والسبا والنوافير والمساحات الخارجية، وفق المواصفات المطلوبة والتوفر.",
      overviewTitle: "كل نظام يحتاج إلى التجهيز المناسب",
      overview:
        "نراجع نوع النظام والمكوّن المطلوب واستخدامه قبل مناقشة خيارات المعدات أو الملحقات أو قطع الغيار. يساعد تحديد المواصفات الفنية والتوافق على توجيه اختيار المنتجات الملائمة للمشروع.",
      workTitle: "فئات يمكن الاستفسار عنها",
      work: [
        "المضخات وأنظمة الترشيح والتدوير",
        "أنظمة التحكم والإضاءة",
        "معدات التسخين والبخار",
        "الإكسسوارات ذات الصلة بالخدمات",
        "قطع الغيار وفق التوافق والتوفر",
      ],
      equipmentTitle: "التوافق والتوفر",
      equipment:
        "تُراجع تفاصيل العلامات التجارية والمقاسات والمواصفات والتوافق والتوفر عند الاستفسار. لا يُفترض وجود مخزون أو قطعة معينة قبل التأكيد.",
    },
  },
  en: {
    "swimming-pools": {
      title: "Swimming pools",
      eyebrow: "Pool design and delivery",
      description:
        "Create a pool that feels like a natural extension of the architecture. From the first layout to the finish, we bring construction, water systems and ongoing care together.",
      alt: "Reference image of a clear outdoor pool beside a modern home",
      introduction:
        "A pool designed around the way a space is used. We bring together planning, construction, waterproofing and finishes with circulation, filtration and water-treatment equipment, tailored to the needs of the project.",
      overviewTitle: "Designed beyond appearances",
      overview:
        "We start with the setting and intended use, then coordinate the pool layout, dimensions and finishes with waterproofing and essential water systems. Considering the architecture and technical requirements together keeps maintenance and operation in view from the planning stage.",
      workTitle: "Services in this discipline",
      work: [
        "Pool design and engineering planning",
        "Construction, waterproofing and finishes",
        "Filtration, circulation, pumps and water treatment",
        "Supply, installation, maintenance and operation",
        "Renovation, upgrades and spare parts",
      ],
      equipmentTitle: "Equipment and care",
      equipment:
        "Pump, filter, treatment, lighting and accessory requirements are assessed against the pool dimensions and system design. Maintenance needs and spare-parts availability are discussed with our team.",
    },
    sauna: {
      title: "Sauna & steam rooms",
      eyebrow: "Design and fit-out for wellness spaces",
      description:
        "Create a quiet retreat with carefully planned sauna and steam-room interiors, suitable materials, heating systems and controls for the intended experience.",
      alt: "Reference image of a wooden sauna with tiered benches and a stone heater",
      introduction:
        "We design and fit out sauna and steam rooms as complete wellness environments, considering seating, finishes, insulation, ventilation and the equipment needed for their different heat and moisture requirements.",
      overviewTitle: "Comfort through considered details",
      overview:
        "A dry sauna and a steam room require different technical approaches. We consider the room conditions and layout before discussing heaters or steam generators, controls, fit-out and access to the equipment for maintenance.",
      workTitle: "Services in this discipline",
      work: [
        "Sauna and steam-room design",
        "Space preparation and installation",
        "Heating and steam equipment and controls",
        "Maintenance, operation and component replacement",
        "Related accessories and spare parts",
      ],
      equipmentTitle: "Equipment and care",
      equipment:
        "Heaters, steam generators, controls, doors, benches and replacement components can be discussed against the room’s requirements, manufacturer specifications and confirmed availability.",
    },
    "jacuzzi-spa": {
      title: "Jacuzzi & spa",
      eyebrow: "Jacuzzi and spa solutions",
      description:
        "Turn a spa or jacuzzi into a thoughtfully designed place to unwind, combining comfortable seating, water movement, heating, filtration and controls.",
      alt: "Concept image of a stone courtyard jacuzzi with bubbling water",
      introduction:
        "We bring comfort and technical planning together for jacuzzi and spa environments, from the initial layout and equipment requirements through supply, installation, operation and ongoing maintenance as agreed.",
      overviewTitle: "The details behind a relaxing experience",
      overview:
        "We consider the shape and position of the bath, seating and intended use, then coordinate the jet layout with circulation, heating, filtration and controls. Access for servicing or replacing components is also part of the plan.",
      workTitle: "Services in this discipline",
      work: [
        "Jacuzzi and spa planning and design",
        "Construction and implementation",
        "Supply and installation of circulation, hydrotherapy equipment and controls",
        "Maintenance and operation",
        "Related accessories and spare parts",
      ],
      equipmentTitle: "Equipment and care",
      equipment:
        "Jet, pump, heating, control and bath-fitting requirements can be discussed with our team. Final specifications, compatibility and availability depend on the intended system.",
    },
    "water-fountains": {
      title: "Fountains & water features",
      eyebrow: "Architectural water features",
      description:
        "Bring movement, reflection and the sound of water into your architecture. We design and deliver fountains and waterfalls with carefully coordinated finishes, lighting and water systems.",
      alt: "Reference image of a contemporary wall waterfall beside a pool and stonework",
      introduction:
        "From quiet reflection features to entrance fountains and architectural wall cascades, we design and implement water features shaped by the architecture, landscape and intended character of the space.",
      overviewTitle: "Water as part of the architecture",
      overview:
        "We consider the desired visual effect, water movement and surrounding surfaces before discussing basin construction, finishes, pumping, filtration and lighting. Installation and ongoing care are scoped around the approved design and conditions on site.",
      workTitle: "Services in this discipline",
      work: [
        "Fountain and water-feature design",
        "Construction and implementation",
        "Pumps, filtration and lighting supply and installation",
        "Maintenance and operation",
        "Equipment, accessories and spare parts",
      ],
      equipmentTitle: "Equipment and care",
      equipment:
        "Pump, nozzle, circulation, lighting and control requirements vary by feature. We discuss suitable equipment and accessories along with operating and maintenance needs.",
    },
    landscaping: {
      title: "Landscaping & outdoor works",
      eyebrow: "Gardens and outdoor spaces",
      description:
        "Make outdoor space an extension of everyday living with coordinated gardens, planted areas, pathways, hardscaping, irrigation and lighting.",
      alt: "Concept image of a modern desert garden with palms and stone paths",
      introduction:
        "We plan outdoor environments where planting and architectural elements work together, taking the site, climate and intended use into account. Our services cover landscape design and implementation, irrigation, paths, outdoor lighting and maintenance within scope.",
      overviewTitle: "Outdoor spaces shaped around the setting",
      overview:
        "We consider movement through the site, garden areas, seating and circulation before coordinating planting, hard surfaces, irrigation and outdoor lighting. Material and plant choices are discussed with long-term care in mind.",
      workTitle: "Services in this discipline",
      work: [
        "Outdoor-space and landscape design",
        "Planting and outdoor landscaping",
        "Irrigation, walkways and hardscaping",
        "Supply and installation of outdoor lighting and elements",
        "Maintenance and operation",
        "Related equipment, accessories and spare parts",
      ],
      equipmentTitle: "Equipment and care",
      equipment:
        "Irrigation, lighting, planting accessories and landscape components are considered according to the site and approved design, together with installation and maintenance requirements.",
    },
    "maintenance-renovation": {
      title: "Maintenance & renovation",
      eyebrow: "Ongoing care and renewal",
      description:
        "Give existing pools, wellness facilities and water features renewed attention through condition reviews, servicing, repairs, refurbishment and equipment upgrades.",
      alt: "Reference image of a technician servicing water-pump equipment",
      introduction:
        "We provide inspection, maintenance, repair and renovation services for existing facilities. We assess the condition of the site and agree a suitable scope to address wear, operational issues or improvements to the appearance and equipment.",
      overviewTitle: "Care for what is already built",
      overview:
        "We review the condition of existing surfaces, fittings and equipment, then discuss which areas require scheduled care, corrective repair or refurbishment. The scope can cover water systems, finishes and operating components, based on the assessment.",
      workTitle: "Services in this discipline",
      work: [
        "Inspection of existing features",
        "Preventive and corrective maintenance",
        "Repairs, renovation and restoration",
        "Supply, installation and upgrades of components within scope",
        "Operation and ongoing care as agreed",
      ],
      equipmentTitle: "Care for existing spaces",
      equipment:
        "The service and replacement parts required depend on the condition or fault in the existing installation. Alternative specifications and supply schedules are confirmed before they are agreed.",
    },
    "equipment-spare-parts": {
      title: "Equipment, accessories & spare parts",
      eyebrow: "Equipment for water and wellness spaces",
      description:
        "Find suitable water and wellness equipment, fittings and spare parts with guidance on the system, intended use, compatibility and confirmed availability.",
      alt: "Concept image of pool filtration equipment and spare parts",
      introduction:
        "We help identify and source equipment and accessories for pools, sauna and steam rooms, spas, fountains and outdoor works. Product requirements are considered against the installation’s specifications, system compatibility and availability.",
      overviewTitle: "The right component for the installation",
      overview:
        "We discuss the equipment type, existing system and required function before considering product or replacement options. Clear technical requirements and compatibility information help guide the choice for both new installations and existing facilities.",
      workTitle: "Categories to enquire about",
      work: [
        "Pumps, filtration and circulation systems",
        "Controls and lighting",
        "Heating and steam equipment",
        "Accessories related to the services",
        "Spare parts subject to compatibility and availability",
      ],
      equipmentTitle: "Compatibility and availability",
      equipment:
        "Brands, sizes, technical specifications, compatibility and availability are checked on enquiry. Specific stock and product models are not guaranteed before confirmation.",
    },
  },
};


export const contactDetails = {
  // Phone calls only
  phone: "+966 50 547 0772",
  phoneHref: "tel:+966505470772",

  // WhatsApp only
  whatsapp: "+966 50 260 0068",
  whatsappHref: "https://wa.me/966502600068",

  // Company email
  email: "info@ruknalmashari.sa",
  emailHref: "mailto:info@ruknalmashari.sa",

  // Google Maps
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=Al%20Yasmin%20District%2C%20Anas%20Bin%20Malik%20Road%2C%20Riyadh%2C%20Saudi%20Arabia",

  mapEmbed:
    "https://maps.google.com/maps?q=Al%20Yasmin%20District%2C%20Anas%20Bin%20Malik%20Road%2C%20Riyadh%2C%20Saudi%20Arabia&z=13&output=embed",
};

