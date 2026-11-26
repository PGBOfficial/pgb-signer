# Visual assets / دارایی‌های بصری

The unchanged transparent mark is sourced from https://persiangulfchain.com/brand/logos/pgb-logo-emblem-icelight.png. It already has an alpha channel. No AI-redrawn mark is used. Empty transparent margins are removed only to improve small-icon legibility; the complete mark is scaled proportionally and padded with transparency. Chrome icons and the SVG wrappers retain alpha.

نشان شفاف بدون تغییر از URL رسمی بالا گرفته شده و از ابتدا کانال آلفا دارد. نشان بازطراحی‌شده هوش مصنوعی استفاده نشده است. فقط حاشیه شفاف خالی برای خوانایی اندازه کوچک کنار رفته و نشان کامل با نسبت ثابت و حاشیه شفاف اندازه‌بندی شده است. آیکون‌ها و SVGها شفاف‌اند.

UI previews are generated from the actual built extension bundle in JSDOM with simulated Chrome messaging and public test data, then rendered statically with WeasyPrint/PyMuPDF. They are not real Chrome screenshots or proof of an installed-extension/explorer test. Error and loading previews exercise the UI against the preview transport, not the production background. The visible preview footer makes this distinction explicit. No valid user recovery phrase, key or password appears in them.

پیش‌نمایش رابط از خود bundle ساخته‌شده در JSDOM با پیام‌رسانی شبیه‌سازی‌شده و داده عمومی تست گرفته شده و با WeasyPrint/PyMuPDF به تصویر ایستا تبدیل می‌شود. اسکرین‌شات واقعی Chrome یا مدرک تست افزونه نصب‌شده و اکسپلورر نیست. حالت خطا و بارگذاری نیز با پیام‌رسانی پیش‌نمایش بررسی می‌شود، نه Background تولیدی. برچسب پایین تصویر این تمایز را مشخص می‌کند و عبارت، کلید یا رمز واقعی کاربر در آن نیست.

Real Chrome startup was attempted again and blocked by the environment's socket permission. No security restriction was bypassed. Complete the manual checklist and actual browser captures before a public release. Optional artifact tooling does not change extension dependencies or yarn.lock.

راه‌اندازی Chrome واقعی دوباره تلاش شد و در محدودیت سوکت محیط متوقف شد. محدودیتی دور زده نشده است. پیش از انتشار عمومی، آزمون دستی و تصویربرداری واقعی مرورگر انجام شود. ابزارهای اختیاری تصویر، وابستگی افزونه و yarn.lock را تغییر نمی‌دهند.
