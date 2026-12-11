# پورتفولیو سه‌بعدی امیرحسین (RTL)

پورتفولیوی استاتیک فارسی/RTL با جلوه‌های نئونی و تجربه تعاملی. شامل صفحات چندگانه و **Case Study** برای هر پروژه.

## امکانات تکمیل‌شده
- ریسپانسیو کامل (موبایل/تبلت/دسکتاپ) + پنهان‌سازی افکت‌های سنگین روی صفحه‌های کوچک
- RTL + فونت Vazirmatn
- بک‌گراند 3D/Abstract با CSS (Blob / Ring / Grid / Noise)
- Orb سه‌بعدی CSS در Hero
- Motion toggle + Reduced-motion friendly
- 3D Tilt / Spotlight / Magnetic buttons
- Scroll Reveal
- Achievements + Confetti + Project Lab
- Command Palette (Ctrl/⌘+K)
- **صفحه جزئیات پروژه (Case Study) با Storytelling**
- **Before/After slider** در کیس‌استادی
- **Sticky rail** برای نمایش مرحله و درصد پیشرفت اسکرول

## Entry URIs (صفحات)
- `GET /index.html` → خانه
- `GET /projects.html` → لیست پروژه‌ها + فیلتر تگ
- `GET /project.html?id={slug}` → صفحه جزئیات پروژه
  - مثال: `project.html?id=neon-landing`
- `GET /about.html` → درباره من
- `GET /contact.html` → تماس

## داده‌ها
- داده پروژه‌ها فعلاً در `js/main.js` به صورت آرایه `projects` نگهداری می‌شود (استاتیک).

## Public URLs
- برای آنلاین کردن سایت از **Publish tab** استفاده کنید.
