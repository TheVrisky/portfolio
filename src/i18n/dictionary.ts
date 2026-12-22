export type Locale = "en" | "fa";
export type Theme = "light" | "dark";

const en = {
  meta: {
    name: "Haydar",
    title: "Haydar — Independent Software & Game Creator",
    description:
      "Haydar is an independent software and game creator with a background in computer engineering.",
    role: "Independent Software & Game Creator",
    location: "",
  },
  a11y: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    avatarAlt: "Illustrated avatar",
  },
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    blog: "Articles",
    contact: "Contact",
    socials: "Socials",
    resume: "Read resume",
    role: "Independent Software & Game Creator",
    menu: "Menu",
  },
  preferences: {
    language: "Language",
    switchToFa: "Switch to Persian",
    switchToEn: "Switch to English",
    theme: "Theme",
    switchToDark: "Switch to dark theme",
    switchToLight: "Switch to light theme",
    faShort: "FA",
    enShort: "EN",
  },
  home: {
    heading: "Hi, I'm Haydar",
    intro1Before: "I'm an independent software and game creator. I build ",
    intro1Highlight: "software and games",
    intro1After: ", combining software engineering with creative problem-solving.",
    intro2Before: "My work spans ",
    intro2Highlight: "software development",
    intro2After:
      ", backend systems, Android applications and game development.",
    workingOn: "Projects I've built",
    techStack: "Tools I work with",
    techStackRoles: {
      nextjs: "Not listed",
      react: "Android development",
      typescript: "Programming language",
      nodejs: "Server runtime",
      tailwind: "Not listed",
      postgresql: "Database",
      prisma: "Not listed",
      figma: "Not listed",
    },
  },
  about: {
    heading: "About me",
    paragraphs: [
      "I'm Haydar, an independent software and game creator with a background in computer engineering. I work across software development and interactive experiences.",
      "I approach projects by understanding the problem first, then choosing a practical technical direction and building toward a usable result.",
      "My work includes backend development, APIs, Android applications and game-related projects. I value maintainable code, practical architecture and reliable implementation.",
      "I also explore game design and interactive systems, with an interest in building complete experiences rather than isolated technical demonstrations.",
      "This portfolio collects selected projects and technical work. For collaboration or project discussions, use the contact page.",
    ],
    imageAlts: [
      "A wooden desk with a monitor and a plant",
      "A code editor on a screen with a dark theme",
      "A stack of books and a cup of coffee on a desk",
      "A night city skyline with a location marker",
    ],
  },
  projects: {
    heading: "Projects I've built",
    thumbnailAlt: "Project thumbnail",
    productThumbnailAlt: "Project preview",
    backToProjects: "All projects",
    viewImage: "Show image",
  },
  blog: {
    heading: "Technical articles",
    introBefore: "Selected ",
    introHighlight: "technical notes",
    introAfter: " and learning resources.",
    backToArticles: "Back to articles",
    thumbnailAlt: "Article cover",
    authorLabel: "Written by",
  },
  contact: {
    heading: "Contact",
    intro:
      "For work or any question, fill in the form below or email me directly. I usually reply within one working day.",
    emailLabel: "Email",
    email: "",
    namePlaceholder: "Your name",
    emailPlaceholder: "Your email address",
    messagePlaceholder: "Your message",
    submit: "Send",
    copy: "Copy",
    copied: "Copied!",
    formNote: "This form opens your email app with the message pre-filled.",
  },
  resume: {
    heading: "Resume",
    introBefore: "I'm Haydar, an independent software and game creator with a background in ",
    introHighlight: "computer engineering",
    introAfter: " and hands-on software development.",
    experienceHeading: "Work history",
    educationHeading: "Education",
  },
  footer: {
    builtBy: "Built by Haydar",
  },
  notFound: {
    title: "Page not found",
    description: "The page you're looking for doesn't exist or has been moved.",
    backHome: "Back to home",
  },
};

export type Dictionary = typeof en;

const fa: Dictionary = {
  meta: {
    name: "حیدر",
    title: "حیدر — سازنده مستقل نرم‌افزار و بازی",
    description:
      "حیدر، سازنده مستقل نرم‌افزار و بازی و دارای پیش‌زمینه مهندسی کامپیوتر.",
    role: "سازنده مستقل نرم‌افزار و بازی",
    location: "",
  },
  a11y: {
    openMenu: "باز کردن منو",
    closeMenu: "بستن منو",
    avatarAlt: "تصویر نمادین",
  },
  nav: {
    home: "خانه",
    about: "درباره من",
    projects: "پروژه‌ها",
    blog: "مقالات",
    contact: "تماس",
    socials: "شبکه‌های اجتماعی",
    resume: "مشاهده‌ی رزومه",
    role: "سازنده مستقل نرم‌افزار و بازی",
    menu: "منو",
  },
  preferences: {
    language: "زبان",
    switchToFa: "تغییر زبان به فارسی",
    switchToEn: "تغییر زبان به انگلیسی",
    theme: "تم",
    switchToDark: "تغییر به تم تیره",
    switchToLight: "تغییر به تم روشن",
    faShort: "فا",
    enShort: "EN",
  },
  home: {
    heading: "سلام، من حیدرم",
    intro1Before: "من حیدر هستم؛ سازنده مستقل نرم‌افزار و بازی. ",
    intro1Highlight: "نرم‌افزار و بازی",
    intro1After: " می‌سازم و به ترکیب مهندسی نرم‌افزار با حل خلاقانه مسئله علاقه دارم.",
    intro2Before: "حوزه فعالیت من شامل ",
    intro2Highlight: "توسعه نرم‌افزار",
    intro2After: "، توسعه بک‌اند، اپلیکیشن اندروید و طراحی بازی است.",
    workingOn: "پروژه‌هایی که ساخته‌ام",
    techStack: "ابزارهایی که با آن‌ها کار می‌کنم",
    techStackRoles: {
      nextjs: "در فهرست نیست",
      react: "توسعه اندروید",
      typescript: "زبان برنامه‌نویسی",
      nodejs: "محیط اجرای سرور",
      tailwind: "در فهرست نیست",
      postgresql: "پایگاه داده",
      prisma: "در فهرست نیست",
      figma: "در فهرست نیست",
    },
  },
  about: {
    heading: "درباره من",
    paragraphs: [
      "من حیدر هستم؛ سازنده مستقل نرم‌افزار و بازی و دارای پیش‌زمینه مهندسی کامپیوتر. در حوزه‌های مختلف توسعه نرم‌افزار و تجربه‌های تعاملی فعالیت می‌کنم.",
      "در شروع هر پروژه ابتدا مسئله را بررسی می‌کنم، سپس مسیر فنی عملی را انتخاب می‌کنم و آن را به یک نتیجه قابل استفاده تبدیل می‌کنم.",
      "بخشی از فعالیت من توسعه بک‌اند و API، ساخت اپلیکیشن‌های اندرویدی و پروژه‌های مرتبط با بازی است. به کد قابل نگهداری، معماری عملی و پیاده‌سازی قابل اتکا اهمیت می‌دهم.",
      "در کنار توسعه نرم‌افزار، طراحی بازی و سیستم‌های تعاملی را نیز دنبال می‌کنم و به ساخت تجربه‌های کامل علاقه‌مندم.",
      "در این پورتفولیو، پروژه‌ها و فعالیت‌های فنی منتخبم را معرفی می‌کنم. برای همکاری یا گفت‌وگو درباره پروژه‌ها می‌توانی از صفحه تماس استفاده کنی.",
    ],
    imageAlts: [
      "میز کار چوبی با مانیتور و گیاه",
      "ویرایشگر کد روی صفحه‌نمایش با تم تیره",
      "چند کتاب و فنجان قهوه روی میز",
      "نمای شبانه‌ی شهر با نشانه‌ی موقعیت",
    ],
  },
  projects: {
    heading: "پروژه‌هایی که ساخته‌ام",
    thumbnailAlt: "تصویر بندانگشتی پروژه",
    productThumbnailAlt: "پیش‌نمایش پروژه",
    backToProjects: "همه‌ی پروژه‌ها",
    viewImage: "نمایش تصویر",
  },
  blog: {
    heading: "مقاله‌های فنی",
    introBefore: "مجموعه‌ای از ",
    introHighlight: "یادداشت‌های فنی",
    introAfter: " و مطالب آموزشی.",
    backToArticles: "بازگشت به مقالات",
    thumbnailAlt: "تصویر جلد مقاله",
    authorLabel: "نوشته‌ی",
  },
  contact: {
    heading: "تماس",
    intro:
      "برای همکاری یا هر سؤالی، فرم زیر را پر کن یا مستقیم ایمیل بزن. معمولاً تا یک روز کاری جواب می‌دهم.",
    emailLabel: "ایمیل",
    email: "",
    namePlaceholder: "نام تو",
    emailPlaceholder: "ایمیل تو",
    messagePlaceholder: "پیام تو",
    submit: "ارسال",
    copy: "کپی",
    copied: "کپی شد!",
    formNote: "این فرم برنامه‌ی ایمیل تو را با متن آماده باز می‌کند.",
  },
  resume: {
    heading: "رزومه",
    introBefore: "من حیدر هستم؛ سازنده مستقل نرم‌افزار و بازی با پیش‌زمینه ",
    introHighlight: "مهندسی کامپیوتر",
    introAfter: " و تجربه عملی در توسعه نرم‌افزار.",
    experienceHeading: "سابقه‌ی کاری",
    educationHeading: "تحصیلات",
  },
  footer: {
    builtBy: "ساخته‌شده توسط حیدر",
  },
  notFound: {
    title: "صفحه پیدا نشد",
    description: "صفحه‌ای که دنبالش می‌گردی وجود ندارد یا جابه‌جا شده است.",
    backHome: "بازگشت به خانه",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, fa };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "fa";
}

export function isTheme(value: string | undefined | null): value is Theme {
  return value === "light" || value === "dark";
}
