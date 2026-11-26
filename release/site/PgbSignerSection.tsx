import './pgb-signer-section.css';

type Props = {
  locale?: 'fa' | 'en';
  /** Set only to a verified same-site HTTPS download or relative URL after release approval. */
  downloadUrl?: string;
  logoUrl?: string;
  installationUrl: string;
  privacyUrl: string;
};

export default function PgbSignerSection ({ locale = 'fa', downloadUrl, logoUrl = '/brand/logos/pgb-logo-emblem-icelight.png', installationUrl, privacyUrl }: Props) {
  const fa = locale === 'fa';
  const readyUrl = downloadUrl && (/^\/(?!\/)/.test(downloadUrl) || /^https:\/\//i.test(downloadUrl)) ? downloadUrl : undefined;
  return (
    <section className='pgb-signer-section' dir={fa ? 'rtl' : 'ltr'} aria-labelledby={`pgb-signer-title-${locale}`}>
      <div>
        <span className='signer-badge'>{fa ? 'افزونه آزمایشی · PGB Testnet' : 'Experimental extension · PGB Testnet'}</span>
        <h2 id={`pgb-signer-title-${locale}`}>PGB Signer</h2>
        <p className='signer-description'>{fa ? 'مدیریت حساب‌ها و امضاکننده تراکنش‌های شبکه پرشین گلف بلاکچین' : 'Account Manager & Transaction Signer for Persian Gulf Blockchain'}</p>
        <p className='signer-description'>{fa ? 'حساب بسازید یا بازیابی کنید، دسترسی برنامه‌های غیرمتمرکز را مدیریت کنید و درخواست‌های امضا را پیش از تأیید بررسی کنید.' : 'Create or restore accounts, manage DApp permissions, and review signing requests before you approve them.'}</p>
        <ul className='signer-features'>{(fa ? ['کلیدهای محلی رمزگذاری‌شده', 'مجوز اتصال سایت‌ها', 'امضای تراکنش'] : ['Encrypted local keys', 'Website permissions', 'Transaction signing']).map(text => <li key={text}>{text}</li>)}</ul>
        <div className='signer-actions'>
          {readyUrl ? <a className='signer-primary' href={readyUrl} download>{fa ? 'دانلود افزونه Chrome' : 'Download for Chrome'}</a> : <button className='signer-primary' type='button' disabled>{fa ? 'دانلود Chrome — در حال آماده‌سازی' : 'Chrome download — coming soon'}</button>}
          <a className='signer-secondary' href='https://github.com/PGBOfficial/pgb-signer' target='_blank' rel='noopener noreferrer'>{fa ? 'سورس متن‌باز' : 'Open-source code'}</a>
        </div>
        <div className='signer-links'><a href={installationUrl}>{fa ? 'راهنمای نصب' : 'Installation guide'}</a><a href={privacyUrl}>{fa ? 'حریم خصوصی' : 'Privacy policy'}</a></div>
        <p className='signer-note'>{fa ? 'مخصوص تست‌نت؛ داشبورد کیف‌پول کامل نیست. اتصال شبکه و ارسال تراکنش با برنامه وب است. مبتنی بر Polkadot.js Extension با مجوز Apache-2.0.' : 'For Testnet use. This is a signer, not a full wallet dashboard. Your DApp manages network connections and broadcasts. Based on Polkadot.js Extension under Apache-2.0.'}</p>
      </div>
      <figure className='signer-art'><img src={logoUrl} width={512} height={512} alt={fa ? 'نشان رسمی PGB Signer' : 'Official PGB Signer mark'} /></figure>
    </section>
  );
}
