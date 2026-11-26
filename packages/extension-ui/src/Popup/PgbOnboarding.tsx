// Copyright 2019-2026 @polkadot/extension-ui authors & contributors
// SPDX-License-Identifier: Apache-2.0
// PGB Signer: complete FA/EN onboarding; no account data or signing logic.

import React, { useCallback, useContext, useEffect, useState } from 'react';

import { ActionContext, Box, Button, ButtonArea, List } from '../components/index.js';
import { Header } from '../partials/index.js';
import { styled } from '../styled.js';

type Language = 'fa' | 'en';
type Stage = 'welcome' | 'security';

const copy = {
  en: {
    welcome: 'Welcome to PGB Signer',
    security: 'Security & Privacy',
    introduction: 'Account Manager & Transaction Signer for Persian Gulf Blockchain Testnet',
    account: 'Create and restore accounts, select accounts for connected applications, and manage website permissions.',
    local: 'Private keys are encrypted and stored on your device. Never share your recovery phrase or private key.',
    approval: 'Review every signing request. Approved applications receive selected public account information and the signatures you approve.',
    securityIntro: 'Protect your account before using this experimental Testnet extension.',
    seed: 'Keep the recovery phrase offline in a safe place. Anyone who has it can control the account, even without your account password.',
    transaction: 'Check the website origin, network, recipient, amount and fee before approving a transaction. Reject requests you do not recognize.',
    secret: 'Never put a phrase, private key or password in chat, support requests, screenshots or logs.',
    testnet: 'This build is for Testnet testing. Use separate test accounts; do not import accounts holding real assets.',
    privacy: 'No analytics or trackers are added. Approved public account details and signatures are shared with the requesting application. Phishing protection contacts an external service; see the privacy policy for details.',
    continue: 'Continue',
    finish: 'Understood — open PGB Signer',
    legal: 'Legal & open-source licenses',
    policy: 'Privacy policy',
    help: 'Help'
  },
  fa: {
    welcome: 'به PGB Signer خوش آمدید',
    security: 'امنیت و حریم خصوصی',
    introduction: 'مدیریت حساب‌ها و امضاکننده تراکنش‌های تست‌نت پرشین گلف بلاکچین',
    account: 'حساب بسازید یا بازیابی کنید، حساب‌های مجاز برنامه‌های متصل را انتخاب و دسترسی سایت‌ها را مدیریت کنید.',
    local: 'کلیدهای خصوصی به‌صورت رمزگذاری‌شده روی دستگاه شما نگه‌داری می‌شوند. عبارت بازیابی یا کلید خصوصی را در اختیار دیگران نگذارید.',
    approval: 'هر درخواست امضا را بررسی کنید. برنامه تأییدشده، اطلاعات عمومی حساب منتخب و امضاهایی را که تأیید می‌کنید دریافت می‌کند.',
    securityIntro: 'پیش از استفاده از این افزونه آزمایشی تست‌نت، از حساب خود محافظت کنید.',
    seed: 'عبارت بازیابی را آفلاین و در محل امن نگه دارید. دارنده عبارت، حتی بدون رمز حساب، می‌تواند حساب را کنترل کند.',
    transaction: 'پیش از تأیید تراکنش، مبدأ سایت، شبکه، گیرنده، مبلغ و کارمزد را بررسی کنید. درخواست ناشناس را رد کنید.',
    secret: 'عبارت بازیابی، کلید خصوصی یا رمز را در چت، درخواست پشتیبانی، تصویر یا لاگ قرار ندهید.',
    testnet: 'این نسخه برای آزمایش تست‌نت است. از حساب تست جدا استفاده کنید و حساب دارای دارایی واقعی را وارد نکنید.',
    privacy: 'ابزار تحلیل یا ردیابی اضافه نشده است. اطلاعات عمومی حساب و امضای تأییدشده با برنامه درخواست‌کننده به اشتراک گذاشته می‌شود. حفاظت در برابر فیشینگ با یک سرویس خارجی ارتباط دارد؛ جزئیات در سیاست حریم خصوصی است.',
    continue: 'ادامه',
    finish: 'متوجه شدم — ورود به PGB Signer',
    legal: 'اطلاعات حقوقی و مجوزهای متن‌باز',
    policy: 'سیاست حریم خصوصی',
    help: 'راهنما'
  }
};

interface Props {
  className?: string;
  stage: Stage;
}

function PgbOnboarding ({ className, stage }: Props): React.ReactElement {
  const [language, setLanguage] = useState<Language>(() => window.localStorage.getItem('pgb_onboarding_language') === 'fa' ? 'fa' : 'en');
  const onAction = useContext(ActionContext);
  const text = copy[language];

  useEffect(() => {
    const previous = document.documentElement.getAttribute('dir');

    document.documentElement.setAttribute('dir', language === 'fa' ? 'rtl' : 'ltr');

    return () => {
      previous === null ? document.documentElement.removeAttribute('dir') : document.documentElement.setAttribute('dir', previous);
    };
  }, [language]);

  const onContinue = useCallback(() => {
    window.localStorage.setItem(stage === 'welcome' ? 'pgb_welcome_v1' : 'pgb_security_v1', 'ok');
    onAction('/');
  }, [onAction, stage]);

  return (
    <section className={className} data-onboarding-stage={stage} dir={language === 'fa' ? 'rtl' : 'ltr'} lang={language}>
      <Header className='onboardingHeader' text={text[stage]} />
      <div className='onboardingBody'>
        <label className='languageChoice'>
          <span>زبان / Language</span>
          <select
            aria-label='زبان / Language'
            onChange={(event) => {
              const value = event.target.value === 'en' ? 'en' : 'fa';

              window.localStorage.setItem('pgb_onboarding_language', value);
              setLanguage(value);
            }}
            value={language}
          >
            <option value='fa'>فارسی</option>
            <option value='en'>English</option>
          </select>
        </label>
        <p className='intro'>{stage === 'welcome' ? text.introduction : text.securityIntro}</p>
        <Box>
          <List>
            {(stage === 'welcome'
              ? [text.account, text.local, text.approval]
              : [text.seed, text.transaction, text.secret, text.testnet]).map((item) => <li key={item}>{item}</li>)}
          </List>
        </Box>
        {stage === 'security' && <p className='privacyNote'>{text.privacy}</p>}
        <nav aria-label={text.legal}>
          <a href='about.html' rel='noreferrer' target='_blank'>{text.legal}</a>
          <a href='privacy.html' rel='noreferrer' target='_blank'>{text.policy}</a>
          <a href='help.html' rel='noreferrer' target='_blank'>{text.help}</a>
        </nav>
      </div>
      <ButtonArea className='onboardingActions'><Button onClick={onContinue}>{stage === 'welcome' ? text.continue : text.finish}</Button></ButtonArea>
    </section>
  );
}

export default styled(PgbOnboarding)<Props>`
  display: flex;
  flex-direction: column;
  flex: 1 0 auto;
  min-height: 100%;
  height: auto;
  min-width: 0;
  box-sizing: border-box;
  padding: 0 !important;
  text-align: start;

  .onboardingBody { flex: 1 0 auto; min-width: 0; padding: 0 24px; overflow-wrap: anywhere; }
  .onboardingHeader, .onboardingActions { flex-shrink: 0; }
  .onboardingHeader .branding { flex: 1; justify-content: flex-start; margin: 0 24px; gap: 12px; min-width: 0; text-align: start; }
  .onboardingHeader .branding .logo { flex: 0 0 36px; margin: 0; }
  .onboardingHeader .branding .logoText { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .onboardingActions { margin-top: auto; }
  .languageChoice { display: flex; justify-content: space-between; align-items: center; gap: 12px; color: var(--subTextColor); font-size: 13px; }
  select { background: var(--inputBackground); border: 1px solid var(--inputBorderColor); color: var(--textColor); border-radius: 4px; padding: 6px 10px; }
  .intro { color: var(--textColor); margin: 18px 0 12px; }
  article { margin: 0; padding: 8px 12px; }
  ul { padding-inline-start: 22px; padding-inline-end: 0; margin: 4px 0; }
  li::before { position: absolute; inset-inline-start: -22px; top: 0; margin: 0; line-height: 23px; }
  li { position: relative; text-indent: 0; margin: 8px 0; line-height: 1.65; font-size: 14px; }
  .privacyNote { color: var(--subTextColor); font-size: 12px; line-height: 1.7; }
  nav { display: flex; flex-wrap: wrap; gap: 8px 16px; margin: 16px 0; font-size: 12px; }
  .logoText { font-size: 18px !important; }
`;
