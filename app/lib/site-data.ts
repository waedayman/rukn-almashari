export type Locale = "ar" | "en";

export const serviceSlugs = [
  "swimming-pools",
  "sauna",
  "jacuzzi-spa",
  "water-fountains",
  "landscaping",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export const serviceImages: Record<ServiceSlug, string> = {
  "swimming-pools": "/images/services/swimming-pools.jpg",
  sauna: "/images/services/sauna.jpg",
  "jacuzzi-spa": "/images/services/jacuzzi-spa.jpg",
  "water-fountains": "/images/services/water-fountains.jpg",
  landscaping: "/images/services/landscaping.jpg",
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
  },
  en: {
    company: "Rukn Al Mashari Al Motanawweiah",
    englishCompany: "Rukn Al Mashari Al Motanawweiah Company",
    home: "Home",
    services: "Our services",
    navServices: "What we do",
    about: "About us",
    contact: "Contact",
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
  },
} as const;

export const serviceNames: Record<Locale, Record<ServiceSlug, string>> = {
  ar: {
    "swimming-pools": "المسابح",
    sauna: "الساونا",
    "jacuzzi-spa": "الجاكوزي والسبا",
    "water-fountains": "النوافير والشلالات",
    landscaping: "تنسيق المواقع",
  },
  en: {
    "swimming-pools": "Swimming pools",
    sauna: "Sauna",
    "jacuzzi-spa": "Jacuzzi & spa",
    "water-fountains": "Water fountains",
    landscaping: "Landscaping",
  },
};

export const homeContent = {
  ar: {
    eyebrow: "خبرة متراكمة في السوق السعودي",
    headline: "نصمم مساحات استثنائية،\nوننفذ حلولاً تدوم",
    intro:
      "حلول متكاملة للمسابح والساونا والجاكوزي والنوافير وتنسيق المواقع — من الفكرة والتصميم إلى التنفيذ والتشغيل.",
    aboutEyebrow: "من نحن",
    aboutTitle: "خبرة السوق، برؤية متجددة",
    aboutBody:
      "تمتد خبرة الشركة المتراكمة في السوق السعودي لنحو 30 عاماً. أما الكيان القانوني الحالي، فقد تأسس قبل نحو عامين كشركة استثمار أجنبي؛ وهو تمييز مهم بين الخبرة المتراكمة وتاريخ تأسيس الشركة.",
    aboutSecond:
      "نعمل في تصميم وإنشاء وتوريد وتركيب وصيانة وتشغيل المسابح والساونا والجاكوزي والسبا والنوافير وحلول تنسيق المواقع في الرياض.",
    servicesEyebrow: "مجالات العمل",
    servicesTitle: "حلول متكاملة لمساحاتك",
    servicesIntro:
      "خدمات مترابطة تغطي مراحل المشروع، مع اهتمام بالتفاصيل ووضوح في نطاق العمل.",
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
    ctaTitle: "شاركنا تصورك، ولنناقش ما يناسب مشروعك.",
    ctaButton: "واتساب",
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
      "Integrated solutions for pools, saunas, jacuzzis, fountains and landscapes—from design through delivery, installation and operation.",
    aboutEyebrow: "About us",
    aboutTitle: "Market experience, a renewed perspective",
    aboutBody:
      "The company’s accumulated experience in the Saudi market spans approximately 30 years. The current legal entity was established around two years ago as a foreign-investment company—a distinction between accumulated experience and the company’s founding date.",
    aboutSecond:
      "Based in Riyadh, we work across the design, construction, supply, installation, maintenance and operation of pools, saunas, jacuzzis, spas, fountains and landscaping solutions.",
    servicesEyebrow: "What we do",
    servicesTitle: "Considered solutions for your space",
    servicesIntro:
      "Connected services across project stages, with close attention to detail and a clearly discussed scope of work.",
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
    ctaTitle: "Tell us what you have in mind. Let’s discuss what fits.",
    ctaButton: "WhatsApp",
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
        "حلول المسابح تشمل التصميم والإنشاء والتوريد والتركيب والصيانة والتشغيل في الرياض.",
      alt: "صورة مرجعية لمسبح خارجي بمياه صافية بجوار منزل عصري",
      introduction:
        "من المسابح الخاصة إلى المساحات المائية المتكاملة، نناقش احتياج المشروع ونطاقه لتقديم حل مناسب للموقع والاستخدام.",
      overviewTitle: "حل متكامل للمسبح",
      overview:
        "تغطي خدماتنا تصميم المسابح وإنشاءها، وتوريد وتركيب التجهيزات، إلى جانب الصيانة والتشغيل وقطع الغيار بحسب متطلبات المشروع.",
      workTitle: "الخدمات ضمن هذا المجال",
      work: [
        "تصميم المسابح وتخطيطها",
        "أعمال الإنشاء والتنفيذ",
        "توريد وتركيب التجهيزات",
        "الصيانة والتشغيل",
        "المعدات والإكسسوارات وقطع الغيار",
      ],
      equipmentTitle: "التجهيزات والعناية",
      equipment:
        "نناقش احتياجات المعدات والإكسسوارات وقطع الغيار ضمن نطاق كل مشروع، مع توضيح متطلبات الصيانة والتشغيل.",
    },
    sauna: {
      title: "الساونا",
      eyebrow: "مساحات العافية والساونا",
      description:
        "تصميم وتجهيز وتركيب وصيانة وتشغيل غرف الساونا وفق احتياج المساحة.",
      alt: "صورة مرجعية لساونا خشبية بمقاعد ومدفأة أحجار",
      introduction:
        "مساحة ساونا متوازنة تبدأ بفهم المكان وطريقة الاستخدام، ثم مناقشة التصميم والتجهيزات المناسبة.",
      overviewTitle: "من التخطيط إلى العناية",
      overview:
        "تغطي خدمات الساونا التصميم والتنفيذ والتوريد والتركيب والصيانة والتشغيل، إضافة إلى المعدات والإكسسوارات وقطع الغيار.",
      workTitle: "الخدمات ضمن هذا المجال",
      work: [
        "تصميم مساحة الساونا",
        "أعمال الإنشاء والتجهيز",
        "توريد وتركيب المعدات",
        "الصيانة والتشغيل",
        "الإكسسوارات وقطع الغيار",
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
        "تشمل الخدمات التصميم والإنشاء والتوريد والتركيب والصيانة والتشغيل، إلى جانب المعدات والإكسسوارات وقطع الغيار.",
      workTitle: "الخدمات ضمن هذا المجال",
      work: [
        "تصميم مساحات الجاكوزي والسبا",
        "أعمال الإنشاء والتنفيذ",
        "توريد وتركيب التجهيزات",
        "الصيانة والتشغيل",
        "المعدات والإكسسوارات وقطع الغيار",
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
      alt: "صورة مرجعية لنافورة حدائق معمارية تحيط بها المساحات الخضراء",
      introduction:
        "تضيف العناصر المائية حضوراً هادئاً للمكان. نناقش الفكرة والموقع وطريقة الاستخدام قبل تحديد الحل المناسب.",
      overviewTitle: "عنصر مائي ينسجم مع المكان",
      overview:
        "نقدم خدمات التصميم والإنشاء والتوريد والتركيب والصيانة والتشغيل للنوافير والشلالات، مع توفير المعدات والإكسسوارات وقطع الغيار بحسب نطاق العمل.",
      workTitle: "الخدمات ضمن هذا المجال",
      work: [
        "تصميم النوافير والشلالات",
        "أعمال الإنشاء والتنفيذ",
        "توريد وتركيب التجهيزات",
        "الصيانة والتشغيل",
        "المعدات والإكسسوارات وقطع الغيار",
      ],
      equipmentTitle: "التجهيزات والعناية",
      equipment:
        "يتم بحث المعدات والملحقات ومتطلبات الصيانة والتشغيل بما يتناسب مع العنصر المائي وموقعه.",
    },
    landscaping: {
      title: "تنسيق المواقع",
      eyebrow: "المساحات الخارجية والحدائق",
      description:
        "حلول تنسيق المواقع تشمل التصميم والتنفيذ والتوريد والتركيب والصيانة والتشغيل.",
      alt: "صورة مرجعية لمسار حجري بين المسطحات الخضراء والأشجار في حديقة منسقة",
      introduction:
        "نخطط للمساحات الخارجية مع مراعاة طبيعة الموقع والاستخدام المطلوب، لربط العناصر المختلفة ضمن تصور متناسق.",
      overviewTitle: "مساحات خارجية مدروسة",
      overview:
        "تشمل خدمات تنسيق المواقع التصميم والتنفيذ والتوريد والتركيب والصيانة والتشغيل، إضافة إلى المعدات والإكسسوارات وقطع الغيار عند الحاجة.",
      workTitle: "الخدمات ضمن هذا المجال",
      work: [
        "تصميم وتخطيط المساحات الخارجية",
        "أعمال التنفيذ والتنسيق",
        "توريد وتركيب العناصر",
        "الصيانة والتشغيل",
        "المعدات والإكسسوارات وقطع الغيار",
      ],
      equipmentTitle: "التجهيزات والعناية",
      equipment:
        "يُحدد نطاق التجهيزات والصيانة بحسب احتياج المساحة وطبيعة العناصر التي يشملها المشروع.",
    },
  },
  en: {
    "swimming-pools": {
      title: "Swimming pools",
      eyebrow: "Pool design and delivery",
      description:
        "Pool services cover design, construction, supply, installation, maintenance and operation in Riyadh.",
      alt: "Reference image of a clear outdoor pool beside a modern home",
      introduction:
        "From private pools to integrated water spaces, we discuss the project brief and scope to shape a solution for the site and its intended use.",
      overviewTitle: "A considered pool solution",
      overview:
        "Our scope can include pool design and construction, equipment supply and installation, as well as maintenance, operation and spare parts to suit project requirements.",
      workTitle: "Services in this discipline",
      work: [
        "Pool design and planning",
        "Construction and implementation",
        "Equipment supply and installation",
        "Maintenance and operation",
        "Equipment, accessories and spare parts",
      ],
      equipmentTitle: "Equipment and care",
      equipment:
        "Equipment, accessories and spare-parts requirements are discussed within each project scope, alongside maintenance and operational needs.",
    },
    sauna: {
      title: "Sauna",
      eyebrow: "Sauna and wellness spaces",
      description:
        "Design, fit-out, installation, maintenance and operation for sauna spaces.",
      alt: "Reference image of a wooden sauna with tiered benches and a stone heater",
      introduction:
        "A well-considered sauna starts with understanding the space and how it will be used, then discussing an appropriate design and equipment.",
      overviewTitle: "From planning to ongoing care",
      overview:
        "Sauna services can include design, construction, supply, installation, maintenance and operation, together with equipment, accessories and spare parts.",
      workTitle: "Services in this discipline",
      work: [
        "Sauna-space design",
        "Construction and fit-out",
        "Equipment supply and installation",
        "Maintenance and operation",
        "Accessories and spare parts",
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
        "Services include design, construction, supply, installation, maintenance and operation, as well as equipment, accessories and spare parts.",
      workTitle: "Services in this discipline",
      work: [
        "Jacuzzi and spa-space design",
        "Construction and implementation",
        "Equipment supply and installation",
        "Maintenance and operation",
        "Equipment, accessories and spare parts",
      ],
      equipmentTitle: "Equipment and care",
      equipment:
        "Equipment, spare-parts and maintenance needs are discussed in line with site conditions and the project scope.",
    },
    "water-fountains": {
      title: "Water fountains",
      eyebrow: "Architectural water features",
      description:
        "Design, construction, supply, installation, maintenance and operation of fountains and water features.",
      alt: "Reference image of an architectural garden fountain surrounded by greenery",
      introduction:
        "Water features bring a quiet presence to a space. We discuss the concept, setting and intended use before defining a suitable approach.",
      overviewTitle: "A water feature in its setting",
      overview:
        "Our services cover design, construction, supply, installation, maintenance and operation of fountains and water features, including equipment, accessories and spare parts as required.",
      workTitle: "Services in this discipline",
      work: [
        "Fountain and water-feature design",
        "Construction and implementation",
        "Equipment supply and installation",
        "Maintenance and operation",
        "Equipment, accessories and spare parts",
      ],
      equipmentTitle: "Equipment and care",
      equipment:
        "Equipment, components and maintenance requirements are considered in relation to the water feature and its location.",
    },
    landscaping: {
      title: "Landscaping",
      eyebrow: "Gardens and outdoor spaces",
      description:
        "Landscaping services include design, implementation, supply, installation, maintenance and operation.",
      alt: "Reference image of a landscaped garden path through lawn and trees",
      introduction:
        "We plan outdoor spaces with the site and intended use in mind, bringing the different elements together in a coherent proposal.",
      overviewTitle: "Thoughtful outdoor spaces",
      overview:
        "Landscaping services include design, implementation, supply, installation, maintenance and operation, with equipment, accessories and spare parts where required.",
      workTitle: "Services in this discipline",
      work: [
        "Outdoor-space and landscape design",
        "Implementation and landscaping",
        "Supply and installation of elements",
        "Maintenance and operation",
        "Equipment, accessories and spare parts",
      ],
      equipmentTitle: "Equipment and care",
      equipment:
        "The scope for equipment and maintenance is determined by the space and the elements included in the project.",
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
