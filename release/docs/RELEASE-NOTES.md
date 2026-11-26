# Final candidate / نسخه نهایی برای بررسی

20 November 2026 / ۲۰ نوامبر ۲۰۲۶

Added versioned bilingual Welcome and Security & Privacy notices, RTL/LTR selection, and a subtle transparent official-logo watermark. Replaced the unrelated migration notice.

دو معرفی یک‌باره دو زبانه با RTL/LTR و واترمارک ملایم لوگوی رسمی اضافه و اطلاعیه نامرتبط مهاجرت جایگزین شد.

Fixed a reproduced startup race by awaiting encrypted account hydration before background dispatch. Startup does not rewrite records; safe missing-key codes were added. Crypto/signature algorithms, authorization policy, namespaces, dependencies and manifest permissions remain unchanged. The specific user account incident still requires device logs.

رقابت زمانی بازتولیدشده با انتظار برای بارگذاری حساب رمزگذاری‌شده پیش از dispatch اصلاح شد؛ هنگام راه‌اندازی رکورد بازنویسی نمی‌شود و خطاهای بدون اطلاعات حساس اضافه شد. الگوریتم رمزنگاری/امضا، سیاست مجوز، namespace، وابستگی و مجوز Manifest حفظ شد. علت رخداد اختصاصی حساب کاربر همچنان نیازمند لاگ دستگاه است.

74 automated tests passed; live read-only WSS checks passed. Chrome was blocked before installation by the environment socket permission. No real transaction was signed/broadcast/finalized. UI previews use simulated Chrome transport, not real Chrome screenshots. See FINAL-TEST-REPORT.md and MANUAL-TEST.md before approval.

۷۴ تست خودکار و بررسی واقعی خواندنی WSS موفق بود. Chrome پیش از نصب با محدودیت سوکت متوقف شد. تراکنش واقعی امضا/ارسال/نهایی نشده است. پیش‌نمایش UI مبتنی بر پیام‌رسانی شبیه‌سازی‌شده است، نه اسکرین‌شات Chrome. پیش از تأیید، گزارش و چک‌لیست دستی را کامل کنید.

Manifest stays 0.64.1; binaries are identified by SHA-256. Nothing published. / Manifest همان ۰.۶۴.۱ است؛ باینری‌ها با SHA-256 مشخص می‌شوند. چیزی منتشر نشده است.
