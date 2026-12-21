/**
 * Per-route SEO for the marketing site. This is the only place page titles,
 * descriptions, canonicals and structured data are defined; scripts/prerender.mjs
 * substitutes the output into the <!-- SEO:START --> block of each built page.
 *
 * Every factual claim in the structured data below must be independently
 * checkable: the GitHub archive, the current role, the current study. No client
 * counts, no metrics, no awards, no testimonials.
 */

import { readFileSync } from "node:fs";

const SITE = "https://ibrahemahmed.com";
const OG_IMAGE = `${SITE}/og-image.png`;
const OG_IMAGE_AR = `${SITE}/og-image-ar.png`;
const PORTRAIT_IMAGE = `${SITE}/portrait.webp`;

/**
 * Every published photograph, from the same file the /press pages render, so
 * the page, the Person structured data and the image sitemap cannot disagree.
 */
const PHOTOS = JSON.parse(readFileSync(new URL("../src/config/photos.json", import.meta.url), "utf8")).map((photo) => ({
  ...photo,
  url: `${SITE}${photo.src}`,
}));
/**
 * Case studies, from the same file the /work pages render, so every case study
 * page has a route, a title, structured data and sitemap images, or none.
 */
const WORK = JSON.parse(readFileSync(new URL("../src/config/work.json", import.meta.url), "utf8"));

const PERSON_ID = `${SITE}/#person`;
const SITE_ID = `${SITE}/#website`;



export const PAGES = {
  "/": {
    path: "/",
    title: "Ibrahem Ahmed — Custom CRMs and Automation for Small Businesses",
    description:
      "I plan, build and run custom CRMs, client portals, workflow automation and internal tools for 5–50 person businesses with no CTO and no engineers of their own. Start with a Systems Teardown.",
    ogTitle: "The technical partner you don't have on staff.",
    ogType: "website",
    changefreq: "monthly",
    priority: "1.0",
    image: { loc: PORTRAIT_IMAGE, caption: "Ibrahem Ahmed Hassan Adam, founder of KanyouAI" },
  },
  "/press": {
    path: "/press",
    title: "Ibrahem Ahmed — Photos, Bio and Key Facts",
    description:
      "Photos of Ibrahem Ahmed Hassan Adam, founder of KanyouAI, with his name as written, role, studies and public code — for anyone writing about him.",
    ogTitle: "Ibrahem Ahmed: photos, bio and key facts",
    ogType: "profile",
    changefreq: "monthly",
    priority: "0.6",
    images: "all",
  },
  "/privacy": {
    path: "/privacy",
    title: "Privacy Policy | Ibrahem Ahmed",
    description: "What I collect through the site and the Systems Teardown assessment, why, who processes it, and how to have it removed.",
    ogTitle: "Privacy Policy",
    ogType: "website",
    robots: "noindex, follow",
    changefreq: "yearly",
    priority: "0.3",
  },
  "/terms": {
    path: "/terms",
    title: "Terms of Use | Ibrahem Ahmed",
    description: "Terms covering use of the site and the preliminary Systems Report produced by the assessment.",
    ogTitle: "Terms of Use",
    ogType: "website",
    robots: "noindex, follow",
    changefreq: "yearly",
    priority: "0.3",
  },
  "/ar/": {
    path: "/ar/",
    locale: "ar",
    pairedWith: "/",
    title: "إبراهيم أحمد — أنظمة CRM مخصصة وبوابات عملاء وأتمتة للشركات الصغيرة",
    description:
      "أخطط وأبني وأدير أنظمة CRM مخصصة وبوابات عملاء وأتمتة لسير العمل وأدوات تشغيل داخلية للشركات التي يعمل فيها من 5 إلى 50 شخصاً وليس لديها CTO ولا مهندسون داخليون. ابدأ بتفكيك الأنظمة.",
    ogTitle: "الشريك التقني الذي تفتقده شركتك.",
    ogType: "website",
    changefreq: "monthly",
    priority: "1.0",
    image: { loc: PORTRAIT_IMAGE, caption: "إبراهيم أحمد حسن أدم، مؤسس KanyouAI" },
  },
  "/ar/press/": {
    path: "/ar/press/",
    locale: "ar",
    pairedWith: "/press",
    title: "إبراهيم أحمد — صور وسيرة وحقائق أساسية",
    description:
      "صور إبراهيم أحمد حسن أدم، مؤسس KanyouAI، مع اسمه كما يُكتب ومنصبه ودراسته وشيفرته العامة، لمن يكتب عنه.",
    ogTitle: "إبراهيم أحمد: صور وسيرة وحقائق أساسية",
    ogType: "profile",
    changefreq: "monthly",
    priority: "0.6",
    images: "all",
  },
};

/**
 * Search titles and descriptions for the case studies that answer a buyer's
 * search. The page copy stays in work.json; these only change what a search
 * result shows. Each phrase is chosen from what ranks for that search today
 * and must stay true to the page it describes: nothing here may claim more
 * than the case study itself says. Slugs without an entry keep the default
 * "<name>: <kind> | Ibrahem Ahmed" title and the summary as description.
 */
const SEARCH_COPY = {
  homing: {
    en: {
      title: "Homing: Self-Hosted Cold Email Outreach Server (Open Source) | Ibrahem Ahmed",
      description:
        "An open-source email server with cold outreach built in: upload leads, AI writes each email, follow-ups go out in the same thread, and replies land in one inbox.",
    },
    ar: { title: "Homing: خادم بريد للتواصل مع العملاء المحتملين تستضيفه بنفسك، مفتوح المصدر | إبراهيم أحمد" },
  },
  "dm-ai-chat": {
    en: {
      title: "DM AI Chat: AI Chat Agent That Qualifies Leads and Books Calls | Ibrahem Ahmed",
      description:
        "AI agents in your website chat that answer from your business information, ask qualifying questions and book calls. Open source under MIT and self-hosted.",
    },
    ar: { title: "DM AI Chat: وكيل محادثة بالذكاء الاصطناعي يؤهّل العملاء ويحجز المكالمات | إبراهيم أحمد" },
  },
  agencyos: {
    en: {
      title: "AgencyOS: CRM and Project Workspace for Small Agencies | Ibrahem Ahmed",
      description:
        "One private workspace for an agency owner: leads, clients, projects, tasks, proposals and basic invoices, on a Supabase project you own. Source on GitHub.",
    },
    ar: { title: "AgencyOS: نظام لإدارة العملاء والمشاريع للوكالات الصغيرة | إبراهيم أحمد" },
  },
  "training-crm": {
    en: {
      title: "Custom CRM for a Training Academy: Events, Registrations and Email | Ibrahem Ahmed",
      description:
        "A custom events and marketing CRM built for a training academy: registration forms, contacts, tracked email campaigns and Meta lead forms, in Arabic and English.",
    },
    ar: { title: "نظام CRM مخصص لأكاديمية تدريب: الفعاليات والتسجيل والبريد | إبراهيم أحمد" },
  },
  "consulting-os": {
    en: {
      title: "Custom CRM and Client Portal for a Consulting Firm | Ibrahem Ahmed",
      description:
        "A custom system built for a management consulting firm: pipeline, client health, projects, invoices, booking, a client portal and an AI assistant, in Arabic and English.",
    },
    ar: { title: "نظام CRM وبوابة عملاء مخصصة لشركة استشارات | إبراهيم أحمد" },
  },
  "ai-web-builder": {
    en: {
      title: "AI HTML Website Builder: Generate Pages You Edit and Export (Open Source) | Ibrahem Ahmed",
      description:
        "Describe a website in plain words and get an HTML, CSS and JavaScript page you edit in a live playground and export as a ZIP of plain files. Open source under MIT.",
    },
    ar: { title: "AI Web Builder: مولّد مواقع HTML بالذكاء الاصطناعي تعدّل كوده وتنزّله، مفتوح المصدر | إبراهيم أحمد" },
  },
};

const workImages = (work, locale) => work.images.map((image) => ({ loc: `${SITE}${image.file}`, caption: image[locale] }));

for (const work of WORK) {
  const en = `/work/${work.slug}`;
  const ar = `/ar/work/${work.slug}/`;
  PAGES[en] = {
    path: en,
    title: SEARCH_COPY[work.slug]?.en?.title ?? `${work.name}: ${work.en.kind} | Ibrahem Ahmed`,
    description: SEARCH_COPY[work.slug]?.en?.description ?? work.en.summary,
    ogTitle: `${work.name}: ${work.en.kind}`,
    ogType: "website",
    changefreq: "monthly",
    priority: "0.7",
    images: workImages(work, "en"),
    work,
  };
  PAGES[ar] = {
    path: ar,
    locale: "ar",
    pairedWith: en,
    title: SEARCH_COPY[work.slug]?.ar?.title ?? `${work.name}: ${work.ar.kind} | إبراهيم أحمد`,
    description: SEARCH_COPY[work.slug]?.ar?.description ?? work.ar.summary,
    ogTitle: `${work.name}: ${work.ar.kind}`,
    ogType: "website",
    changefreq: "monthly",
    priority: "0.7",
    images: workImages(work, "ar"),
    work,
  };
}

/** English route -> its Arabic translation. Derived so the two cannot drift. */
const TRANSLATION_PAIRS = Object.values(PAGES)
  .filter((page) => page.pairedWith)
  .reduce((map, page) => map.set(page.pairedWith, page.path), new Map());

/** FAQ answers here must match src/config/content.ts FAQS. */
const FAQ_ENTRIES = [
  [
    "What is a Systems Teardown?",
    "A 20-minute call about one process in your business, followed by a written map of where work leaks, what is worth fixing first, and a fixed quote for that fix. You get the written map within 48 hours of the call.",
  ],
  [
    "Do I need to know what I want built?",
    "No. Most owners know something is wasting time without knowing exactly where. That is what the Teardown is for. You describe how the work happens now, and I map where it leaks.",
  ],
  [
    "Who actually does the work?",
    "I do. You deal directly with the person writing the code. There is no account manager in between and no team being assembled behind the scenes.",
  ],
  [
    "What does it cost?",
    "Every build is quoted as fixed scope, fixed price, fixed date — after the Teardown, because the price depends on what the process actually needs. I don't publish price bands for work I haven't scoped.",
  ],
  [
    "Who owns the system and the data?",
    "You do. It runs on accounts in your name, your data stays yours, and you get written documentation. If you stop working with me, nothing breaks and nothing is held hostage.",
  ],
  [
    "Which businesses is this for?",
    "Owners, founders and operations managers of businesses with roughly 5 to 50 people that don't have an internal technical team. Most often trades and home services, clinics and allied health, professional services, real estate, logistics and education providers.",
  ],
];

/** Arabic FAQ entries, kept in step with FAQS_AR in src/config/content.ar.ts. */
const FAQ_ENTRIES_AR = [
  [
    "ما هو تفكيك الأنظمة؟",
    "مكالمة مدتها عشرون دقيقة حول عملية واحدة في شركتك، تتبعها خريطة مكتوبة لمواضع تسرّب العمل، وما يستحق الإصلاح أولاً، وسعر ثابت لذلك الإصلاح. تصلك الخريطة المكتوبة خلال 48 ساعة من المكالمة.",
  ],
  [
    "هل يجب أن أعرف ما الذي أريد بناءه؟",
    "لا. أغلب أصحاب الشركات يعرفون أن شيئاً ما يهدر الوقت دون أن يعرفوا أين بالضبط. أنت تصف كيف يسير العمل الآن، وأنا أرسم أين يتسرّب.",
  ],
  [
    "من الذي ينفّذ العمل فعلاً؟",
    "أنا. تتعامل مباشرة مع من يكتب الكود. لا مدير حسابات بيننا، ولا فريق يُجمَّع خلف الكواليس.",
  ],
  [
    "كم تبلغ التكلفة؟",
    "كل بناء يُسعَّر بنطاق ثابت وسعر ثابت وتاريخ ثابت، بعد التفكيك، لأن السعر يعتمد على ما تحتاجه العملية فعلاً. ولا أنشر نطاقات أسعار لعمل لم أحدد نطاقه.",
  ],
  [
    "من يملك النظام والبيانات؟",
    "أنت. النظام يعمل على حسابات باسمك، وبياناتك تبقى ملكك، وتحصل على توثيق مكتوب. وإن توقفت عن العمل معي، لا ينكسر شيء ولا يُحتجز شيء.",
  ],
  [
    "لمن هذه الخدمة؟",
    "أصحاب الشركات والمؤسسون ومديرو العمليات في شركات يعمل فيها من 5 إلى 50 شخصاً تقريباً وليس لديها فريق تقني داخلي.",
  ],
];

const SERVICES_AR_LD = [
  {
    id: "systems-teardown",
    name: "تفكيك الأنظمة",
    description:
      "مكالمة عشرين دقيقة تتبعها خريطة مكتوبة توضح أين يتسرّب العمل، وما يستحق الإصلاح أولاً، وسعر ثابت لأعلى إصلاح أولوية، تصل خلال 48 ساعة من المكالمة.",
  },
  {
    id: "core-system-build",
    name: "بناء النظام الأساسي",
    description:
      "نظام تشغيلي واحد مبني حول عملية حقيقية: نظام CRM مخصص أو بوابة عملاء أو نظام مهام وحجوزات أو لوحة تشغيل داخلية أو نظام تسعير، مع النشر ونقل البيانات والتدريب والتوثيق.",
  },
  {
    id: "automation-sprint",
    name: "جولة الأتمتة",
    description:
      "ربط الأنظمة الحالية حتى يتوقف النسخ اليدوي والمتابعة المتكررة، ويُسلَّم العمل كأتمتة مختبرة مع دليل تشغيل.",
  },
  {
    id: "care-plan",
    name: "خطة الرعاية",
    description: "مراقبة وإصلاحات وتعديلات صغيرة لنظام قائم، مع تحسين واحد كل شهر.",
  },
  {
    id: "homing-setup",
    slug: "homing",
    name: "نظام التواصل البريدي (Homing)",
    description:
      "تثبيت Homing، خادم بريد مفتوح المصدر مع حملات التواصل مدمجة، على خادم ونطاق باسمك، مع إعداد SPF وDKIM وDMARC، وكتابة العرض وأول تسلسل رسائل، ودليل تشغيل.",
  },
  {
    id: "dm-agent-setup",
    slug: "dm-ai-chat",
    name: "نظام وكلاء الرسائل (DM AI Chat)",
    description:
      "تثبيت DM AI Chat على خادم باسمك: دردشة للموقع يرد فيها وكلاء ذكاء اصطناعي من معلوماتك، ويطرحون أسئلة التأهيل ويحجزون المكالمات. قنوات Meta تحتاج موصّلاً يُحدَّد نطاقه بشكل منفصل.",
  },
];

const AR_PERSON = {
  jobTitle: "الشريك التقني للشركات الصغيرة التي ليس لديها CTO",
  description:
    "يخطط ويبني ويدير أنظمة CRM مخصصة وبوابات عملاء وأتمتة لسير العمل وأدوات تشغيل داخلية للشركات التي يعمل فيها من 5 إلى 50 شخصاً تقريباً وليس لديها CTO ولا مهندسون داخليون.",
  knowsAbout: [
    "أنظمة إدارة علاقات العملاء",
    "بوابات العملاء",
    "أتمتة العمليات",
    "برمجيات الأعمال الداخلية",
    "تصميم سير العمل",
    "تشغيل الشركات الصغيرة",
  ],
};

const personNode = (locale) => ({
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Ibrahem Ahmed Hassan Adam",
  alternateName: [
    "Ibrahem Ahmed",
    "Ibrahim Ahmed Hassan Adam",
    "ibrahembuilds",
    "إبراهيم أحمد حسن أدم",
    "إبراهيم أحمد",
  ],
  givenName: "Ibrahem",
  familyName: "Adam",
  jobTitle: locale === "ar" ? AR_PERSON.jobTitle : "Technical partner for small businesses without a CTO",
  description:
    locale === "ar"
      ? AR_PERSON.description
      : "Plans, builds and runs custom CRMs, client portals, workflow automation and internal tools for businesses of roughly 5 to 50 people that have no CTO and no engineers of their own.",
  url: `${SITE}/`,
  email: "mailto:hello@ibrahemahmed.com",
  image: PHOTOS.map((photo) => ({
    "@type": "ImageObject",
    "@id": `${photo.url}#image`,
    url: photo.url,
    contentUrl: photo.url,
    width: photo.width,
    height: photo.height,
    caption: photo[locale].caption,
    inLanguage: locale,
  })),
  sameAs: [
    "https://github.com/ibrahembuilds",
    "https://www.linkedin.com/in/ibrahem-ahmed-hassan/",
    "https://x.com/ibrahembuilds",
    "https://www.instagram.com/ibrahembuilds/",
    "https://www.youtube.com/@ibrahembuilds",
  ],
  worksFor: { "@type": "Organization", name: "KanyouAI" },
  // Still studying there, so a university affiliation rather than alumniOf,
  // which states he has graduated.
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Multimedia University",
    address: { "@type": "PostalAddress", addressCountry: "MY" },
  },
  knowsAbout:
    locale === "ar"
      ? AR_PERSON.knowsAbout
      : [
          "Customer relationship management systems",
          "Client portals",
          "Business process automation",
          "Internal business software",
          "Workflow design",
          "Small business operations",
        ],
});

const serviceNodes = (locale) =>
  locale === "ar"
    ? SERVICES_AR_LD.map((service) => ({
        "@type": "Service",
        "@id": `${SITE}/ar/#${service.id}`,
        name: service.name,
        description: service.description,
        provider: { "@id": PERSON_ID },
        ...(service.slug ? { url: `${SITE}/ar/work/${service.slug}/` } : {}),
        areaServed: ["SA", "AE", "QA", "KW", "BH", "OM", "EG", "JO"],
        inLanguage: "ar",
        audience: {
          "@type": "BusinessAudience",
          name: "شركات من 5 إلى 50 موظفاً بلا فريق تقني داخلي",
        },
      }))
    :
  [
    {
      id: "systems-teardown",
      name: "Systems Teardown",
      description:
        "A 20-minute call followed by a written map showing where work leaks, what is worth fixing first, and a fixed quote for the highest-priority fix, delivered within 48 hours of the call.",
    },
    {
      id: "core-system-build",
      name: "Core System Build",
      description:
        "One custom operational system built around a real process: a custom CRM, client portal, job or booking system, internal dashboard or quoting system, including deployment, data migration, training and documentation.",
    },
    {
      id: "automation-sprint",
      name: "Automation Sprint",
      description:
        "Connecting existing systems so repetitive manual copying and follow-up work stops, delivered as live tested automations with a runbook.",
    },
    {
      id: "care-plan",
      name: "Care Plan",
      description:
        "Ongoing monitoring, fixes and small changes for a system already built, including one improvement per month.",
    },
    {
      id: "homing-setup",
      slug: "homing",
      name: "Outreach System (Homing)",
      description:
        "Homing, an open-source mail server with outreach built in, installed on a server and domain in your name, with SPF, DKIM and DMARC set up, your offer and first sequence written, and a runbook.",
    },
    {
      id: "dm-agent-setup",
      slug: "dm-ai-chat",
      name: "DM Agent System (DM AI Chat)",
      description:
        "DM AI Chat installed on a server in your name: website chat where AI agents answer from your own information, ask qualifying questions and book calls. Meta channels need a connector, scoped separately.",
    },
  ].map((service) => ({
    "@type": "Service",
    "@id": `${SITE}/#${service.id}`,
    name: service.name,
    description: service.description,
    provider: { "@id": PERSON_ID },
    ...(service.slug ? { url: `${SITE}/work/${service.slug}` } : {}),
    areaServed: ["US", "GB", "AU", "CA", "EU", "AE", "SA"],
    audience: { "@type": "BusinessAudience", name: "Businesses of 5 to 50 employees without an internal technical team" },
  }));

const graphFor = (page) => {
  const locale = page.locale === "ar" ? "ar" : "en";
  const url = `${SITE}${page.path === "/" ? "/" : page.path}`;
  const graph = [
    personNode(locale),
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: `${SITE}/`,
      name: "Ibrahem Ahmed — Internal Systems for Small Businesses",
      publisher: { "@id": PERSON_ID },
      inLanguage: locale,
    },
    {
      "@type": page.ogType === "profile" ? "ProfilePage" : "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { "@id": SITE_ID },
      about: { "@id": PERSON_ID },
      inLanguage: locale,
      // A profile page is, by definition, about one entity, and its lead
      // image is that person's photograph.
      ...(page.ogType === "profile"
        ? { mainEntity: { "@id": PERSON_ID }, primaryImageOfPage: { "@id": `${PHOTOS[0].url}#image` } }
        : {}),
    },
  ];

  // A case study is about one piece of software, published with its source.
  // A product is also an application people use, so it gets a
  // SoftwareApplication node as the page's subject, built from that source.
  // Client work has no public source or URL: it is described as an
  // application only, with no repository, link or client name.
  if (page.work) {
    const work = page.work;
    const softwareId = `${url}#software`;
    const sourceId = work.group === "product" ? `${url}#source` : softwareId;
    const images = work.images.map((image) => ({
      "@type": "ImageObject",
      "@id": `${SITE}${image.file}`,
      contentUrl: `${SITE}${image.file}`,
      width: image.width,
      height: image.height,
      caption: image[locale],
    }));
    graph[2].mainEntity = { "@id": softwareId };
    graph[2].about = { "@id": softwareId };
    graph[2].primaryImageOfPage = { "@id": `${SITE}${work.images[0].file}` };
    graph[2].breadcrumb = { "@id": `${url}#breadcrumb` };
    if (work.group !== "client") {
      graph.push({
        "@type": "SoftwareSourceCode",
        "@id": sourceId,
        name: work.name,
        description: work[locale].summary,
        codeRepository: work.href,
        programmingLanguage: work.stack.filter((tag) => ["Python", "TypeScript"].includes(tag)),
        author: { "@id": PERSON_ID },
        ...(work.group === "product" ? { targetProduct: { "@id": softwareId } } : { image: images }),
        inLanguage: locale,
      });
    }
    if (work.group === "client") {
      graph.push({
        "@type": "SoftwareApplication",
        "@id": softwareId,
        name: work.name,
        description: work[locale].summary,
        applicationCategory: work.category,
        operatingSystem: "Web",
        author: { "@id": PERSON_ID },
        image: images,
        inLanguage: locale,
      });
    }
    if (work.group === "product") {
      graph.push({
        "@type": "SoftwareApplication",
        "@id": softwareId,
        name: work.name,
        description: work[locale].summary,
        applicationCategory: work.category,
        operatingSystem: "Web",
        ...(work.live ? { url: work.live } : {}),
        sameAs: [work.href],
        author: { "@id": PERSON_ID },
        image: images,
        inLanguage: locale,
      });
    }
    const home = locale === "ar" ? `${SITE}/ar/` : `${SITE}/`;
    const section = { product: "products", system: "systems", client: "projects" }[work.group];
    const sectionName = {
      en: { products: "Products", systems: "Systems & agents", projects: "Projects" },
      ar: { products: "المنتجات", systems: "الأنظمة والوكلاء", projects: "المشاريع" },
    }[locale][section];
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "ar" ? "الرئيسية" : "Home", item: home },
        { "@type": "ListItem", position: 2, name: sectionName, item: `${home}#${section}` },
        { "@type": "ListItem", position: 3, name: work.name, item: url },
      ],
    });
  }

  // The homepage of each language carries the service catalogue and the FAQ,
  // which is what answer engines quote from.
  if (page.path === "/" || page.path === "/ar/") {
    graph.push(...serviceNodes(locale));
    // Every case study, so a crawler or answer engine reaching the homepage
    // finds the page that explains each system and product.
    graph.push({
      "@type": "ItemList",
      "@id": `${url}#case-studies`,
      name: locale === "ar" ? "دراسات حالة للأنظمة والمنتجات" : "Case studies of systems and products",
      itemListElement: WORK.map((work, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: work.name,
        description: work[locale].kind,
        url: locale === "ar" ? `${SITE}/ar/work/${work.slug}/` : `${SITE}/work/${work.slug}`,
      })),
    });
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: locale,
      mainEntity: (locale === "ar" ? FAQ_ENTRIES_AR : FAQ_ENTRIES).map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
};

/**
 * Resolves the English/Arabic pair a page belongs to, from whichever side it is
 * asked about. Returns null when the page has no translation.
 */
const translationPair = (page) => {
  if (page.pairedWith) return { en: page.pairedWith, ar: page.path };
  const arabic = TRANSLATION_PAIRS.get(page.path);
  return arabic ? { en: page.path, ar: arabic } : null;
};

const escapeAttr = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const escapeText = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * index.html preloads the two Geist faces for every route. An Arabic route's
 * primary typeface is a different file again, so without this the Arabic pages
 * paint in the fallback and reflow once the real face lands. Geist stays
 * preloaded there too — Latin words and digits inside Arabic copy use it.
 */
const fontPreloads = (locale) =>
  locale === "ar"
    ? `    <link rel="preload" href="/fonts/plex-arabic-400-normal.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/plex-arabic-600-normal.woff2" as="font" type="font/woff2" crossorigin />`
    : "";

export const buildSeoBlock = (routePath) => {
  const page = PAGES[routePath];
  if (!page) throw new Error(`No SEO entry for route ${routePath}`);

  const url = `${SITE}${page.path === "/" ? "/" : page.path}`;
  const locale = page.locale === "ar" ? "ar" : "en";
  const robots = page.robots ?? "index, follow, max-image-preview:large, max-snippet:-1";

  // hreflang is declared only where a real translation exists on both sides.
  // A page with no counterpart declares nothing, because claiming one is a
  // false signal that search engines act on.
  const pair = translationPair(page);
  const alternates = pair
    ? `    <link rel="alternate" hreflang="en" href="${SITE}${pair.en}" />
    <link rel="alternate" hreflang="ar" href="${SITE}${pair.ar}" />
    <link rel="alternate" hreflang="x-default" href="${SITE}${pair.en}" />
`
    : "";

  // JSON-LD is embedded in a <script> tag, so the only sequence that can break
  // out of it is "</". Escaping it keeps the payload inert.
  const jsonLd = JSON.stringify(graphFor(page), null, 2).replace(/<\//g, "<\\/");

  return `<title>${escapeText(page.title)}</title>
    <meta name="description" content="${escapeAttr(page.description)}" />
    <meta name="author" content="Ibrahem Ahmed Hassan Adam" />
    <meta name="robots" content="${escapeAttr(robots)}" />
    <link rel="canonical" href="${escapeAttr(url)}" />
${alternates}
    <meta property="og:type" content="${escapeAttr(page.ogType)}" />
    <meta property="og:url" content="${escapeAttr(url)}" />
    <meta property="og:title" content="${escapeAttr(page.ogTitle)}" />
    <meta property="og:description" content="${escapeAttr(page.description)}" />
    <meta property="og:image" content="${locale === "ar" ? OG_IMAGE_AR : OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${
      locale === "ar"
        ? "إبراهيم أحمد — أنظمة تشغيل داخلية للشركات الصغيرة"
        : "Ibrahem Ahmed — internal systems for small businesses"
    }" />
    <meta property="og:site_name" content="Ibrahem Ahmed" />
    <meta property="og:locale" content="${locale === "ar" ? "ar_AR" : "en_US"}" />
${pair ? `    <meta property="og:locale:alternate" content="${locale === "ar" ? "en_US" : "ar_AR"}" />\n` : ""}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(page.ogTitle)}" />
    <meta name="twitter:description" content="${escapeAttr(page.description)}" />
    <meta name="twitter:image" content="${locale === "ar" ? OG_IMAGE_AR : OG_IMAGE}" />

${fontPreloads(locale)}

    <script type="application/ld+json">
${jsonLd}
    </script>`;
};

export const buildSitemap = () => {
  const today = new Date().toISOString().slice(0, 10);
  const entries = Object.values(PAGES)
    .filter((page) => !(page.robots ?? "").includes("noindex"))
    .map((page) => {
      const url = `${SITE}${page.path === "/" ? "/" : page.path}`;
      const pair = translationPair(page);
      const alternates = pair
        ? `    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${pair.en}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${SITE}${pair.ar}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${pair.en}" />
`
        : "";
      // Google Images crawls this extension independently of the page itself,
      // which is how a photo ends up indexed even before the page is.
      const locale = page.locale === "ar" ? "ar" : "en";
      const images =
        page.images === "all"
          ? PHOTOS.map((photo) => ({ loc: photo.url, caption: photo[locale].caption }))
          : Array.isArray(page.images)
            ? page.images
            : page.image
              ? [page.image]
              : [];
      const image = images
        .map(
          (entry) => `    <image:image>
      <image:loc>${entry.loc}</image:loc>
      <image:caption>${escapeText(entry.caption)}</image:caption>
    </image:image>
`,
        )
        .join("");
      return `  <url>
    <loc>${url}</loc>
${alternates}${image}    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
${entries}
</urlset>
`;
};

/**
 * Every case study as plain Markdown, one file per language, for answer
 * engines that read /llms-full.txt. Built from work.json at build time, so it
 * says exactly what the pages say.
 */
export const buildLlmsFull = (locale = "en") => {
  const ar = locale === "ar";
  const t = ar
    ? {
        title: "# إبراهيم أحمد — دراسات حالة الأنظمة والمنتجات",
        intro:
          "> النص الكامل لكل دراسة حالة على ibrahemahmed.com: المشكلة، ومثال استخدام، وكيف يعمل، والبنية، والحدود. كل ادعاء مأخوذ من مستودع المشروع نفسه. الملخص في https://ibrahemahmed.com/ar/llms.txt",
        groups: {
          system: "## الأنظمة ووكلاء الذكاء الاصطناعي",
          product: "## المنتجات",
          client: "## أعمال لعملاء (خاصة، تُعرض بعلامة تجريبية اسمها Mentora، دون اسم العميل)",
        },
        privateSource: "خاص: الكود ملك للعميل",
        page: "الصفحة",
        source: "الكود",
        live: "التطبيق",
        status: "الحالة",
        stack: "مبني بـ",
        problem: "### المشكلة",
        useCase: "### مثال استخدام",
        how: "### كيف يعمل",
        architecture: "### البنية",
        limits: "### الحدود",
        screenshots: "### لقطات الشاشة",
      }
    : {
        title: "# Ibrahem Ahmed — case studies of systems and products",
        intro:
          "> The full text of every case study on ibrahemahmed.com: the problem, a use case, how it works, the architecture and the limits. Every claim comes from the project's own repository. Summary at https://ibrahemahmed.com/llms.txt",
        groups: {
          system: "## Systems and AI agents",
          product: "## Products",
          client: "## Client work (private, shown under a demo brand, Mentora; the client is not named)",
        },
        privateSource: "Private: the code belongs to the client",
        page: "Page",
        source: "Source",
        live: "Live app",
        status: "Status",
        stack: "Built with",
        problem: "### The problem",
        useCase: "### Use case",
        how: "### How it works",
        architecture: "### Architecture",
        limits: "### Limits",
        screenshots: "### Screenshots",
      };

  const lines = [t.title, "", t.intro, ""];
  for (const group of ["system", "product", "client"]) {
    lines.push(t.groups[group], "");
    for (const work of WORK.filter((item) => item.group === group)) {
      const copy = work[locale];
      const page = ar ? `${SITE}/ar/work/${work.slug}/` : `${SITE}/work/${work.slug}`;
      lines.push(`### ${work.name} — ${copy.kind}`, "", copy.summary, "");
      lines.push(`- ${t.page}: ${page}`, `- ${t.source}: ${work.href ?? t.privateSource}`);
      if (work.live) lines.push(`- ${t.live}: ${work.live}`);
      lines.push(`- ${t.status}: ${copy.status}`, `- ${t.stack}: ${work.stack.join(", ")}`, "");
      lines.push(`#${t.problem}`, "", ...copy.problem.flatMap((p) => [p, ""]));
      lines.push(`#${t.useCase}`, "", copy.useCase.who, "", ...copy.useCase.steps.map((s, i) => `${i + 1}. ${s}`), "");
      lines.push(`#${t.how}`, "", ...copy.how.map((h) => `- ${h.title}: ${h.body}`), "");
      lines.push(`#${t.architecture}`, "");
      for (const layer of copy.architecture.layers) {
        lines.push(`- ${layer.label}: ${layer.nodes.map((n) => `${n.name} (${n.detail})`).join("; ")}`);
      }
      lines.push(...copy.architecture.notes.map((n) => `- ${n}`), "");
      lines.push(`#${t.limits}`, "", copy.limits, "");
      lines.push(`#${t.screenshots}`, "", work.imageSource[locale], "");
      lines.push(...work.images.map((image) => `- ${SITE}${image.file} — ${image[locale]}`), "");
    }
  }
  return `${lines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd()}\n`;
};
