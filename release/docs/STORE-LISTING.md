# Chrome Web Store listing draft / پیش‌نویس معرفی فروشگاه

## Name / نام
PGB Signer

## Short description / توضیح کوتاه
Account Manager & Transaction Signer for Persian Gulf Blockchain

مدیریت حساب‌ها و امضاکننده تراکنش‌های شبکه پرشین گلف بلاکچین

## Full description — English
PGB Signer is an account manager and transaction signer for Persian Gulf Blockchain Testnet and compatible Substrate applications. It is an open-source distribution based on Polkadot.js Extension, with PGB branding and network defaults.

Create an account, restore from a recovery phrase or encrypted JSON backup, choose which accounts a DApp can see, and review signing requests in the extension. Other existing network choices remain available. PGB uses PGC, 18 decimals and SS58 prefix 42.

PGB Signer is a signer, not a full wallet dashboard. Your DApp handles network connections and transaction submission. Public account information is shared with a DApp only through the extension's permission flow; signatures are returned after approval. Secret key material stays local in the account/signing flow. The upstream phishing protection downloads public security lists. There are no added analytics or advertising services. Read the privacy policy for local storage, account sharing and third-party network requests.

This is an experimental Testnet build. Keep your recovery phrase offline and verify every site, network and signing request. Based on Polkadot.js Extension under Apache-2.0; not an official release of the Polkadot.js team.

## ترجمه کامل توضیح
PGB Signer مدیریت‌کننده حساب و امضاکننده تراکنش برای تست‌نت Persian Gulf Blockchain و برنامه‌های سازگار Substrate است. این توزیع متن‌باز بر Polkadot.js Extension بنا شده و برند و پیش‌فرض شبکه PGB دارد.

حساب بسازید، با عبارت بازیابی یا فایل JSON رمزگذاری‌شده بازیابی کنید، تعیین کنید DApp کدام حساب‌ها را ببیند و درخواست امضا را در افزونه بررسی کنید. گزینه‌های شبکه قبلی نیز باقی‌اند. توکن PGB برابر PGC با ۱۸ رقم اعشار و SS58 برابر ۴۲ است.

PGB Signer امضاکننده است و داشبورد کیف‌پول کامل نیست. اتصال شبکه و ارسال تراکنش را برنامه وب انجام می‌دهد. اطلاعات عمومی حساب از مسیر مجوز افزونه با DApp به اشتراک گذاشته می‌شود و امضا پس از تأیید بازگردانده می‌شود. در مسیر حساب و امضا اطلاعات کلید محرمانه محلی می‌مانند. حفاظت ضد فیشینگ اصلی فهرست‌های امنیتی عمومی را دریافت می‌کند. ابزار تحلیل یا تبلیغات اضافه نشده است. برای ذخیره محلی، اشتراک حساب و درخواست‌های شبکه طرف‌های ثالث، سیاست حریم خصوصی را بخوانید.

این ساخت آزمایشی تست‌نت است. عبارت بازیابی را آفلاین نگه دارید و هر سایت، شبکه و درخواست امضا را بررسی کنید. مبتنی بر Polkadot.js Extension با مجوز Apache-2.0 است و انتشار رسمی تیم اصلی نیست.

## Single purpose / هدف واحد
Manage locally controlled blockchain accounts and approve DApp signing requests for PGB and compatible Substrate networks.

مدیریت حساب‌های بلاکچین تحت کنترل محلی و تأیید درخواست امضای DApp برای PGB و شبکه‌های سازگار Substrate.

## Permission explanations / دلیل مجوزها
- `storage`: locally store encrypted account records, site permissions, network metadata and preferences. / ذخیره محلی حساب رمزگذاری‌شده، مجوز سایت، متادیتا و تنظیمات.
- `tabs`: associate authorization/signing requests with their initiating tabs, identify connected sites, and open/focus upstream notification windows. / ارتباط درخواست با تب مبدأ، شناسایی سایت متصل و بازکردن یا فعال‌کردن پنجره اعلان اصلی.
- Content scripts on HTTP/HTTPS sites: expose the existing DApp signer API and check sites with upstream phishing protection. This does not grant every site access to accounts; authorization still applies. / اسکریپت سایت‌ها برای API امضا و حفاظت ضد فیشینگ؛ این مجوز دسترسی خودکار همه سایت‌ها به حساب نیست.
- Remote code: no added remote executable code; bundled JS/WASM, local fonts and assets. Security-list JSON is data, not executed code. / کد اجرایی راه دور اضافه نشده؛ JS/WASM و فونت و دارایی محلی‌اند؛ JSON امنیتی داده است و اجرا نمی‌شود.

## Publisher actions before submission / موارد لازم پیش از ارسال
Confirm publisher identity, support contact and control of the product website. Host the supplied privacy policy at an actual public HTTPS URL and put that exact live URL in the store field; no policy URL is claimed as live in this kit. Confirm the dashboard's data categories against this build's actual local account data, site origins and DApp sharing; do not select a blanket “no data handled” declaration. Verify actual Chrome installation, account restoration, explorer approval and signing before public submission. Replace preview captures with runtime captures if required by review. No upload or publication is authorized by this document.

هویت ناشر، راه پشتیبانی و کنترل وب‌سایت را تأیید کنید. سیاست آماده‌شده را در یک URL عمومی واقعی HTTPS قرار دهید و همان URL را در فروشگاه ثبت کنید؛ این بسته ادعا نمی‌کند URL سیاست فعال شده است. دسته‌های داده فرم را با اطلاعات حساب محلی، مبدأ سایت و اشتراک DApp تطبیق دهید؛ گزینه کلی «هیچ داده‌ای پردازش نمی‌شود» را انتخاب نکنید. پیش از ارسال عمومی، نصب واقعی Chrome، بازیابی حساب، اجازه اکسپلورر و امضا را بررسی کنید. اگر بررسی فروشگاه لازم بداند، تصاویر پیش‌نمایش را با تصاویر اجرای واقعی جایگزین کنید. این سند مجوز بارگذاری یا انتشار نیست.
