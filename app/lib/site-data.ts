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
  "swimming-pools": "/images/services/swimming-pools.jpg",
  sauna: "/images/services/sauna.jpg",
  "jacuzzi-spa": "/images/services/jacuzzi-spa.jpg",
  "water-fountains": "/images/services/water-fountains.jpg",
  landscaping: "/images/services/landscaping.jpg",
  "maintenance-renovation": "/images/services/swimming-pools.jpg",
  "equipment-spare-parts": "/images/services/sauna.jpg",
};

export const labels = {
  ar: {
    company: "شركة ركن المشاريع المتنوعة",
    englishCompany: "Rukn Al Mashari Al Motanawweiah Company",
    home: "الرئيسية",
    services: "خدماتنا",
    navServices: "مجالات العمل",
    about: "من نحن",
    contact: "تواصل معنا",
    quote: "طلب عرض سعر",
    projects: "المشاريع",
    catalogues: "الكتالوجات",
    language: "English",
    languageLabel: "عرض الموقع باللغة الإنجليزية",
    menu: "القائمة",
    closeMenu: "إغلاق القائمة",
    explore: "اكتشف الخدمة",
    learnMore: "اعرف المزيد",
    reference: "صورة مرجعية",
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
    imageNote: "صور مرجعية توضيحية وليست لمشاريع منفذة من الشركة.",
    projectsEyebrow: "الأعمال والمشاريع",
    projectsTitle: "أمثلة الأعمال قريباً",
    projectsMessage:
      "نعمل على إعداد أمثلة موثقة للأعمال. ستُضاف هنا عند توفر صور ومعلومات معتمدة.",
    cataloguesEyebrow: "الكتالوجات والمواد التعريفية",
    cataloguesTitle: "مواد الشركة قريباً",
    cataloguesMessage:
      "لا تتوفر كتالوجات أو ملفات تنزيل معتمدة حالياً. سنضيف المواد هنا عند اعتمادها.",
    quoteEyebrow: "ابدأ بمشاركة تفاصيل مشروعك",
    quoteTitle: "اطلب عرض سعر",
    quoteIntro:
      "أخبرنا عن احتياجك. سيفتح النموذج واتساب برسالة مُعدة مسبقاً؛ راجعها ثم أرسلها بنفسك.",
    quotePrivacy:
      "لا يحفظ الموقع بيانات النموذج ولا يرسلها إلى خادمه. عند المتابعة، تُمرر الرسالة إلى واتساب؛ ولا تصل إلى الشركة إلا بعد الضغط على إرسال.",
    quoteSubmit: "متابعة عبر واتساب",
    quoteSendNotice:
      "سيتم فتح واتساب برسالة جاهزة. يجب عليك مراجعة الرسالة والضغط على إرسال لتصل إلى الشركة.",
    quoteFullName: "الاسم الكامل",
    quoteCompany: "اسم الشركة (اختياري)",
    quotePhone: "رقم الهاتف",
    quoteEmail: "البريد الإلكتروني",
    quoteService: "الخدمة المطلوبة",
    quoteLocation: "موقع المشروع",
    quoteRequirements: "متطلبات المشروع",
    quotePreferredContact: "وسيلة التواصل المفضلة",
    quoteContactOptions: ["واتساب", "اتصال هاتفي", "البريد الإلكتروني"],
    quotePlaceholder: "اذكر ما تحتاجه وأي تفاصيل تساعد على فهم المشروع.",
    quoteUnavailableAttachment:
      "إرفاق الملفات غير متاح حالياً لعدم توفر تخزين آمن للملفات.",
    quoteInvalidService: "يرجى اختيار فئة خدمة صالحة.",
    quoteInvalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",
    required: "مطلوب",
  },
  en: {
    company: "Rukn Al Mashari Al Motanawweiah",
    englishCompany: "Rukn Al Mashari Al Motanawweiah Company",
    home: "Home",
    services: "Our services",
    navServices: "What we do",
    about: "About us",
    contact: "Contact",
    quote: "Request a quote",
    projects: "Projects",
    catalogues: "Catalogues",
    language: "العربية",
    languageLabel: "View this website in Arabic",
    menu: "Menu",
    closeMenu: "Close menu",
    explore: "Explore service",
    learnMore: "Learn more",
    reference: "Reference image",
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
      "Illustrative reference photography; these are not company project images.",
    projectsEyebrow: "Previous work & projects",
    projectsTitle: "Project examples coming soon",
    projectsMessage:
      "Verified examples are being prepared. Project photographs and details will be added when approved.",
    cataloguesEyebrow: "Catalogues and brochures",
    cataloguesTitle: "Company materials coming soon",
    cataloguesMessage:
      "No approved catalogues or download files are available yet. Materials will be added here when ready.",
    quoteEyebrow: "Start with a few project details",
    quoteTitle: "Request a quote",
    quoteIntro:
      "Tell us what you need. The form opens WhatsApp with a prepared message for you to review and send.",
    quotePrivacy:
      "This site does not store form details or send them to its server. Continuing passes the prefilled message to WhatsApp; the company receives it only if you press Send.",
    quoteSubmit: "Continue with WhatsApp",
    quoteSendNotice:
      "WhatsApp will open with a prepared message. Review it and press Send to contact the company.",
    quoteFullName: "Full name",
    quoteCompany: "Company name (optional)",
    quotePhone: "Phone number",
    quoteEmail: "Email address",
    quoteService: "Service category",
    quoteLocation: "Project location",
    quoteRequirements: "Project requirements",
    quotePreferredContact: "Preferred contact method",
    quoteContactOptions: ["WhatsApp", "Phone call", "Email"],
    quotePlaceholder: "Describe what you need and any details that help explain the project.",
    quoteUnavailableAttachment:
      "File attachments are unavailable until secure file storage is configured.",
    quoteInvalidService: "Please choose a valid service category.",
    quoteInvalidEmail: "Please enter a valid email address.",
    required: "Required",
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
    headline: "نصمم مساحات استثنائية،\nوننفذ حلولاً تدوم",
    intro:
      "حلول متكاملة للمسابح والساونا وغرف البخار والجاكوزي والنوافير والحدائق — من الفكرة والتصميم إلى التنفيذ والتشغيل.",
    aboutEyebrow: "من نحن",
    aboutTitle: "خبرة السوق، برؤية متجددة",
    aboutBody:
      "تمتد خبرة الشركة المتراكمة في السوق السعودي لنحو 30 عاماً. أما الكيان القانوني الحالي، فقد تأسس قبل نحو عامين كشركة استثمار أجنبي؛ وهو تمييز مهم بين الخبرة المتراكمة وتاريخ تأسيس الشركة.",
    aboutSecond:
      "نعمل في تصميم وإنشاء وتوريد وتركيب وصيانة وتشغيل المسابح والساونا وغرف البخار والجاكوزي والسبا والنوافير والحدائق والمساحات الخارجية في الرياض، إلى جانب الترميم والتجديد والمعدات وقطع الغيار.",
    servicesEyebrow: "مجالات العمل",
    servicesTitle: "حلول متكاملة لمساحاتك",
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
    ctaTitle: "شاركنا تفاصيل مشروعك واطلب عرض سعر.",
    ctaButton: "طلب عرض سعر",
    contactEyebrow: "تواصل معنا",
    contactTitle: "نحن في خدمتك",
    location:
      "حي الياسمين، طريق أنس بن مالك، الرياض، المملكة العربية السعودية",
    postalCode: "الرمز البريدي 13325",
  },
  en: {
    eyebrow: "Accumulated experience in the Saudi market",
    headline: "Thoughtful spaces.\nEnduring solutions.",
    intro:
      "Integrated solutions for pools, sauna and steam rooms, jacuzzis, fountains and gardens—from design through delivery, installation and operation.",
    aboutEyebrow: "About us",
    aboutTitle: "Market experience, a renewed perspective",
    aboutBody:
      "The company’s accumulated experience in the Saudi market spans approximately 30 years. The current legal entity was established around two years ago as a foreign-investment company—a distinction between accumulated experience and the company’s founding date.",
    aboutSecond:
      "Based in Riyadh, our work spans pools, saunas and steam rooms, jacuzzis and spas, fountains, gardens and outdoor spaces, alongside renovation, equipment and spare parts.",
    servicesEyebrow: "What we do",
    servicesTitle: "Considered solutions for your space",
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
    differenceEyebrow: "Why Rukn Al Mashari",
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
    ctaTitle: "Share your project details and request a quote.",
    ctaButton: "Request a quote",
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
        "تصميم المسابح وإنشاؤها وعزلها وتشطيبها وتجهيزها بأنظمة الترشيح والتدوير والمعالجة، مع خدمات الصيانة والتجديد.",
      alt: "صورة مرجعية لمسبح خارجي بمياه صافية بجوار منزل عصري",
      introduction:
        "من المسابح الخاصة إلى المساحات المائية المتكاملة، نناقش احتياج المشروع ونطاقه لتقديم حل مناسب للموقع والاستخدام.",
      overviewTitle: "حل متكامل للمسبح",
      overview:
        "تشمل الخدمات تخطيط وتصميم المسبح، وأعمال الإنشاء والعزل المائي والتشطيب، وتوريد وتركيب أنظمة الترشيح وتدوير المياه والمضخات ومعالجة المياه، إضافة إلى الصيانة والتشغيل والتجديد.",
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
        "نناقش احتياجات المعدات والإكسسوارات وقطع الغيار ضمن نطاق كل مشروع، مع توضيح متطلبات الصيانة والتشغيل.",
    },
    sauna: {
      title: "الساونا وحمامات البخار",
      eyebrow: "تصميم وتجهيز مساحات العافية",
      description:
        "تصميم وتجهيز غرف الساونا وحمامات البخار، مع توريد وتركيب معدات التسخين والبخار وأنظمة التحكم والصيانة.",
      alt: "صورة مرجعية لساونا خشبية بمقاعد ومدفأة أحجار",
      introduction:
        "حلول الساونا وغرف البخار تبدأ بفهم المساحة وطريقة الاستخدام، ثم مناقشة التصميم ومعدات التسخين أو البخار وأنظمة التحكم المناسبة.",
      overviewTitle: "من التخطيط إلى العناية",
      overview:
        "تشمل الخدمات تصميم غرفة الساونا أو البخار، وتجهيز المساحة، وتوريد وتركيب معدات التسخين والبخار وأنظمة التحكم، إلى جانب الصيانة واستبدال المكونات وقطع الغيار.",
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
        "يتم تحديد التجهيزات والإكسسوارات واحتياجات الصيانة بحسب المساحة ونطاق العمل المتفق عليه.",
    },
    "jacuzzi-spa": {
      title: "الجاكوزي والسبا",
      eyebrow: "حلول الجاكوزي والسبا",
      description:
        "تصميم وإنشاء وتوريد وتركيب وصيانة وتشغيل حلول الجاكوزي والسبا.",
      alt: "صورة مرجعية لجاكوزي خارجي مع نفاثات مائية ظاهرة",
      introduction:
        "نساعد على تخطيط مساحات الجاكوزي والسبا بما يتناسب مع الموقع والاستخدام، من الفكرة الأولية حتى التجهيز.",
      overviewTitle: "عناية بكل تفاصيل التجربة",
      overview:
        "تشمل الخدمات تخطيط الجاكوزي والسبا، والتوريد والتركيب، ومعدات تدوير المياه والعلاج المائي وأنظمة التحكم، إضافة إلى الصيانة وقطع الغيار.",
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
        "تُناقش متطلبات المعدات وقطع الغيار وخدمات الصيانة وفق خصائص الموقع ونطاق المشروع.",
    },
    "water-fountains": {
      title: "النوافير والشلالات",
      eyebrow: "عناصر مائية معمارية",
      description:
        "تصميم وتنفيذ وتوريد وتركيب وصيانة وتشغيل النوافير والشلالات المائية.",
      alt: "صورة مرجعية لنافورة معمارية مضاءة ليلاً أمام مبنى حديث",
      introduction:
        "تضيف العناصر المائية حضوراً هادئاً للمكان. نناقش الفكرة والموقع وطريقة الاستخدام قبل تحديد الحل المناسب.",
      overviewTitle: "عنصر مائي ينسجم مع المكان",
      overview:
        "تشمل الخدمات تصميم النوافير المعمارية والشلالات والعناصر المائية، وإنشاءها وتوريد وتركيب المضخات وأنظمة الترشيح والإضاءة، ثم تشغيلها وصيانتها.",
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
        "يتم بحث المعدات والملحقات ومتطلبات الصيانة والتشغيل بما يتناسب مع العنصر المائي وموقعه.",
    },
    landscaping: {
      title: "تنسيق الحدائق والأعمال الخارجية",
      eyebrow: "المساحات الخارجية والحدائق",
      description:
        "حلول تنسيق المواقع تشمل التصميم والتنفيذ والتوريد والتركيب والصيانة والتشغيل.",
      alt: "صورة مرجعية لممر حديقة مضاء تحيط به أشجار النخيل والنباتات",
      introduction:
        "نخطط للمساحات الخارجية مع مراعاة طبيعة الموقع والاستخدام المطلوب، لربط العناصر المختلفة ضمن تصور متناسق.",
      overviewTitle: "مساحات خارجية مدروسة",
      overview:
        "تشمل الأعمال تصميم الحدائق والمساحات الخارجية، والزراعة والري والممرات والأعمال الصلبة والإضاءة الخارجية، مع التوريد والتركيب والصيانة.",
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
        "يُحدد نطاق التجهيزات والصيانة بحسب احتياج المساحة وطبيعة العناصر التي يشملها المشروع.",
    },
    "maintenance-renovation": {
      title: "الصيانة والترميم والتجديد",
      eyebrow: "العناية المستمرة وتحديث المساحات",
      description:
        "خدمات الفحص والصيانة الوقائية والتصحيحية والإصلاح والترميم وتحديث المعدات لمجالات الشركة.",
      alt: "صورة مرجعية لمسبح خارجي كأحد المجالات التي قد تشملها أعمال الصيانة",
      introduction:
        "نناقش احتياج الصيانة أو التجديد وفق حالة الموقع والعناصر القائمة ونطاق العمل المطلوب، دون افتراض توافر قطع أو مواعيد مسبقة.",
      overviewTitle: "صيانة وتجديد بحسب نطاق العمل",
      overview:
        "قد تشمل الأعمال فحصاً وصيانة وقائية أو تصحيحية وإصلاحات وترميماً وتحديثاً للمعدات في مجالات المسابح والساونا والجاكوزي والنوافير والمساحات الخارجية.",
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
        "يتم تحديد نوع الصيانة أو الترميم والمكونات المطلوبة بعد مناقشة حالة الموقع، ولا يعني ذلك توافر قطعة معينة أو مواصفة أو موعد محدد.",
    },
    "equipment-spare-parts": {
      title: "المعدات والإكسسوارات وقطع الغيار",
      eyebrow: "تجهيزات لمجالات المياه والعافية",
      description:
        "معدات وإكسسوارات وقطع غيار مرتبطة بالمسابح والساونا والجاكوزي والنوافير والمساحات الخارجية وفق التوفر والنطاق.",
      alt: "صورة مرجعية لمعدات تسخين الساونا ضمن تجهيزات العافية",
      introduction:
        "نساعد في تحديد فئة التجهيزات أو المكونات المطلوبة ضمن مجال المشروع، ثم مناقشة التوافق والتوفر مع الفريق قبل اعتماد أي طلب.",
      overviewTitle: "تجهيزات مرتبطة باحتياج المشروع",
      overview:
        "يمكن تنظيم الاستفسارات بحسب الفئة، مثل المضخات والترشيح وأنظمة التحكم والإضاءة والتسخين والإكسسوارات وقطع الغيار المرتبطة بالخدمات.",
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
        "تُراجع المواصفات والتوافق والتوفر مع الفريق لكل حالة. لا نعرض علامات تجارية أو مخزوناً أو مواصفات محددة غير مؤكدة.",
    },
  },
  en: {
    "swimming-pools": {
      title: "Swimming pools",
      eyebrow: "Pool design and delivery",
      description:
        "Pool design, construction, waterproofing, finishes, filtration, circulation, water treatment, maintenance and renovation in Riyadh.",
      alt: "Reference image of a clear outdoor pool beside a modern home",
      introduction:
        "From private pools to integrated water spaces, we discuss the project brief and scope to shape a solution for the site and its intended use.",
      overviewTitle: "A considered pool solution",
      overview:
        "Services include pool planning and design, construction, waterproofing and finishes, and the supply and installation of filtration, circulation, pumps and water-treatment equipment, alongside maintenance, operation and renovation.",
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
        "Equipment, accessories and spare-parts requirements are discussed within each project scope, alongside maintenance and operational needs.",
    },
    sauna: {
      title: "Sauna & steam rooms",
      eyebrow: "Design and fit-out for wellness spaces",
      description:
        "Sauna and steam-room design, fit-out, heating and steam equipment, installation, controls and maintenance.",
      alt: "Reference image of a wooden sauna with tiered benches and a stone heater",
      introduction:
        "Sauna and steam-room solutions start with understanding the space and intended use, then discussing a suitable design, heating or steam equipment and controls.",
      overviewTitle: "From planning to ongoing care",
      overview:
        "Services can include sauna or steam-room design, fit-out, supply and installation of heating and steam equipment and controls, plus maintenance and replacement components.",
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
        "Equipment, accessories and maintenance requirements are discussed in relation to the space and agreed scope of work.",
    },
    "jacuzzi-spa": {
      title: "Jacuzzi & spa",
      eyebrow: "Jacuzzi and spa solutions",
      description:
        "Design, construction, supply, installation, maintenance and operation for jacuzzi and spa spaces.",
      alt: "Reference image of an outdoor whirlpool spa with visible water jets",
      introduction:
        "We help plan jacuzzi and spa spaces around the site and intended use, from early concepts through to fit-out.",
      overviewTitle: "Considered details for wellbeing",
      overview:
        "Services can include jacuzzi and spa planning, supply and installation, circulation and hydrotherapy equipment, controls, maintenance and related spare parts.",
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
        "Equipment, spare-parts and maintenance needs are discussed in line with site conditions and the project scope.",
    },
    "water-fountains": {
      title: "Fountains & water features",
      eyebrow: "Architectural water features",
      description:
        "Design, construction, supply, installation, maintenance and operation of fountains and water features.",
      alt: "Reference photo of an illuminated architectural fountain beside a modern building at night",
      introduction:
        "Water features bring a quiet presence to a space. We discuss the concept, setting and intended use before defining a suitable approach.",
      overviewTitle: "A water feature in its setting",
      overview:
        "Services include architectural fountains, decorative waterfalls and other water features, with pumps, filtration, lighting, installation, operation and maintenance discussed within the project scope.",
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
        "Equipment, components and maintenance requirements are considered in relation to the water feature and its location.",
    },
    landscaping: {
      title: "Landscaping & outdoor works",
      eyebrow: "Gardens and outdoor spaces",
      description:
        "Landscaping services include design, implementation, supply, installation, maintenance and operation.",
      alt: "Reference image of an illuminated garden walkway framed by palm trees and planted greenery",
      introduction:
        "We plan outdoor spaces with the site and intended use in mind, bringing the different elements together in a coherent proposal.",
      overviewTitle: "Thoughtful outdoor spaces",
      overview:
        "Work can include garden and outdoor-space design, planting, irrigation, walkways, hardscaping and outdoor lighting, with installation and maintenance discussed for each project.",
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
        "The scope for equipment and maintenance is determined by the space and the elements included in the project.",
    },
    "maintenance-renovation": {
      title: "Maintenance & renovation",
      eyebrow: "Ongoing care and renewal",
      description:
        "Inspection, preventive and corrective maintenance, repairs, renovation and equipment upgrades across relevant service areas.",
      alt: "Reference image of an outdoor swimming pool, one of the areas that may require maintenance",
      introduction:
        "Maintenance and renovation needs are discussed in light of the site, existing elements and requested scope, without assuming item availability or lead times.",
      overviewTitle: "Maintenance and renewal by scope",
      overview:
        "Work may include inspection, preventive and corrective maintenance, repairs, renovation, restoration and equipment upgrades for pools, saunas, jacuzzis, fountains and outdoor spaces.",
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
        "The type of maintenance, renovation and required components is determined after discussing the site. Specific stock, specifications or schedules are not assumed.",
    },
    "equipment-spare-parts": {
      title: "Equipment, accessories & spare parts",
      eyebrow: "Equipment for water and wellness spaces",
      description:
        "Equipment, accessories and spare parts related to pools, saunas, jacuzzis, fountains and outdoor spaces, subject to scope and confirmation.",
      alt: "Reference image of sauna heating equipment as an example of wellness equipment",
      introduction:
        "We help identify the equipment or component category related to a project, then discuss compatibility and availability with the team before any order is confirmed.",
      overviewTitle: "Equipment considered for the project",
      overview:
        "Enquiries can be organized by category, including pumps, filtration, controls, lighting, heating, accessories and related spare parts for the company’s service areas.",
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
        "Specifications, compatibility and availability must be confirmed with the team for each request. No specific brands, inventory or specifications are assumed.",
    },
  },
};

export const contactDetails = {
  phone: "+966 50 260 0068",
  phoneHref: "tel:+966502600068",
  email: "info@ruknalmashari.sa",
  emailHref: "mailto:info@ruknalmashari.sa",
  whatsappHref: "https://wa.me/966502600068",
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=Al%20Yasmin%20District%2C%20Anas%20Bin%20Malik%20Road%2C%20Riyadh%2C%20Saudi%20Arabia",
  mapEmbed:
    "https://maps.google.com/maps?q=Al%20Yasmin%20District%2C%20Anas%20Bin%20Malik%20Road%2C%20Riyadh%2C%20Saudi%20Arabia&z=13&output=embed",
};
