export const products = [
  {
    title: "IRTax / Tax Knowledge",
    description:
      "An Android tax-knowledge application for Iranian tax law, practice exams and tax calculations.",
    fa: {
      title: "IRTax / دانش مالیاتی",
      description:
        "اپلیکیشن اندرویدی دانش مالیاتی ایران با بانک قوانین، آزمون‌های تمرینی و محاسبه‌گر مالیاتی.",
      content: (
        <div>
          <p>
            Tax Knowledge (نام پیشین: IRTax) یک اپلیکیشن اندرویدی برای دسترسی به
            محتوای دانش مالیاتی ایران است. امکانات پروژه شامل بانک قوانین با
            جست‌وجو و کش آفلاین، آزمون‌های تمرینی و محاسبه‌گر مالیاتی است.
          </p>
          <p>
            این پروژه از یک API مبتنی بر Laravel برای احراز هویت، دریافت قوانین،
            آزمون‌ها و انجام محاسبات استفاده می‌کند.
          </p>
          <p>
            <a href="https://github.com/TheVrisky/irtax" target="_blank" rel="noreferrer">
              مشاهده مخزن پروژه در GitHub
            </a>
          </p>
        </div>
      ),
    },
    thumbnail: "/images/projects/irtax-overview.svg",
    images: ["/images/projects/irtax-overview.svg", "/images/projects/irtax-exams.svg"],
    stack: ["Kotlin", "Android", "Laravel", "PHP"],
    slug: "irtax",
    content: (
      <div>
        <p>
          Tax Knowledge (formerly IRTax) is an Android application focused on
          Iranian tax knowledge. It includes a searchable tax-law library with
          offline caching, practice exams and a tax calculator.
        </p>
        <p>
          The application uses a Laravel-based API for authentication, legal
          content, exams and tax calculations.
        </p>
        <p>
          <a href="https://github.com/TheVrisky/irtax" target="_blank" rel="noreferrer">
            View the project repository on GitHub
          </a>
        </p>
      </div>
    ),
  },
];
