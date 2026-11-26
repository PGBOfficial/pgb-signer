// Capture the shipped UI bundle with simulated Chrome transport, without installing an extension.
// These are test-only visual previews, not real Chrome or network signing evidence.
import {JSDOM,ResourceLoader,VirtualConsole} from 'jsdom';
import fs from 'node:fs';
import path from 'node:path';
import {TextEncoder,TextDecoder} from 'node:util';

const root=process.cwd();
const fixture=JSON.parse(fs.readFileSync('signer-reports/preview/fixtures.json','utf8'));
const output='release/ui-previews';fs.mkdirSync(output,{recursive:true});
class Files extends ResourceLoader {
  fetch(url){
    const u=new URL(url);let p;
    if(u.pathname.startsWith('/packages/extension/build/'))p=path.join(root,u.pathname);
    else if(u.pathname.endsWith('/preview.js'))p=path.join(root,'tests/visual/preview.js');
    else if(u.pathname.startsWith('/signer-reports/preview/'))p=path.join(root,u.pathname);
    if(p&&fs.existsSync(p))return Promise.resolve(fs.readFileSync(p));
    if(u.pathname.endsWith('/preview.js'))return Promise.resolve(fs.readFileSync(path.join(root,'tests/visual/preview.js')));
    return null;
  }
}
const captures=[];
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
for(const [name,mode,hash,action] of [
 ['01-welcome','welcome',''],['02-add-account','add',''],
 ['03-create-account','accounts','#/account/create','next'],
 ['04-import-account','accounts','#/account/import-seed'],
 ['05-account-details','accounts',''],['06-settings','accounts','','settings'],
 ['07-authorize-dapp','authorize',''],['08-sign-transaction','signing',''],
 ['09-metadata-update','metadata',''],['10-restore-json','accounts','#/account/restore-json'],
 ['11-light-theme','accounts','','light'],['12-site-permissions','accounts','#/auth-list'],
 ['13-signing-error','signing','','sign-error'],['14-signing-loading','signing-loading','','sign-loading'],
 ['15-welcome-en','welcome','','english'],['16-security-fa','security',''],['17-security-en','security','','english'],['18-onboarding-flow','welcome','','onboarding-flow']
]) {
 const errors=[];const logs=[];const vc=new VirtualConsole();
 vc.on('jsdomError',e=>errors.push(e.message));vc.on('error',(...args)=>errors.push(args.map(String).join(' ')));vc.on('warn',(...args)=>logs.push(args.map(String).join(' ')));
 const dom=new JSDOM(fs.readFileSync('tests/visual/index.html','utf8'),{
   url:`http://preview.local/signer-reports/preview/index.html?mode=${mode}${action==='light'?'&theme=light':''}${action==='english'?'&locale=en':''}${hash}`,
   runScripts:'dangerously',resources:new Files(),pretendToBeVisual:true,virtualConsole:vc,
   beforeParse(w){for(const t of ['Uint8Array','Uint16Array','Uint32Array','Int8Array','Int16Array','Int32Array','Float32Array','Float64Array','ArrayBuffer','DataView'])w[t]=globalThis[t];w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false,addListener(){},removeListener(){}});
     w.fetch=async u=>{const s=String(u);const data=s.includes('fixtures.json')?fixture:JSON.parse(fs.readFileSync(path.join(root,'packages/extension/build/locales',s.includes('/locales/')?s.split('/locales/')[1]:s.replace(/^locales\//,'')),'utf8'));return {ok:true,status:200,json:async()=>data};};
   }
 });
 await wait(1300);const w=dom.window,d=w.document;
 if(action==='onboarding-flow'){
   const selector=d.querySelector('select[aria-label="زبان / Language"]');
   if(selector){selector.value='en';selector.dispatchEvent(new w.Event('change',{bubbles:true}));await wait(80);}
   [...d.querySelectorAll('button')].find(b=>b.textContent==='Continue')?.click();await wait(100);
   if(!d.querySelector('[data-onboarding-stage="security"][lang="en"][dir="ltr"]'))errors.push('Security step did not retain English selection');
   [...d.querySelectorAll('button')].find(b=>b.textContent.includes('Understood —'))?.click();await wait(100);
   if(d.querySelector('[data-onboarding-stage]'))errors.push('Onboarding did not finish');
   if(w.localStorage.getItem('pgb_welcome_v1')!=='ok'||w.localStorage.getItem('pgb_security_v1')!=='ok')errors.push('Onboarding flags missing');
 }
 if(action==='next'){
   const check=d.querySelector('input[type=checkbox]');check?.click();await wait(80);
   [...d.querySelectorAll('button')].find(b=>b.textContent.includes('Next step'))?.click();await wait(250);
 }
 if(action==='sign-error'||action==='sign-loading'){
   const input=d.querySelector('input[type=password]');
   if(input){Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set.call(input,'preview-only');input.dispatchEvent(new w.Event('input',{bubbles:true}));await wait(100);}
   [...d.querySelectorAll('button')].find(b=>b.textContent.includes('Sign the transaction'))?.click();await wait(250);
 }
 if(action==='settings'){d.querySelector('[data-toggle-settings]')?.click();await wait(100);}
 // Capture live CSSOM rules; styled-components uses CSSOM injection in production.
 const styles=[...d.styleSheets].flatMap(sheet=>{try{return [...sheet.cssRules].map(rule=>rule.cssText)}catch{return []}}).join('\n');
 for(const input of d.querySelectorAll('input')){input.setAttribute('value',input.type==='password'?'':input.value);if(input.checked)input.setAttribute('checked','');}
 for(const select of d.querySelectorAll('select'))for(const option of select.options)if(option.selected)option.setAttribute('selected','');
 for(const style of [...d.querySelectorAll('style,link[rel=stylesheet],script')])style.remove();
 const style=d.createElement('style');style.textContent=styles;d.head.appendChild(style);
 const base=d.createElement('base');base.href='file://'+root+'/';d.head.appendChild(base);
 for(const e of d.querySelectorAll('[src]')){const s=e.getAttribute('src');if(s?.startsWith('/packages/'))e.setAttribute('src','file://'+root+s);else if(s?.startsWith('static/'))e.setAttribute('src','file://'+root+'/packages/extension/build/'+s);}
 const text=d.querySelector('#root')?.textContent??'';
 fs.writeFileSync(`${output}/${name}.html`,dom.serialize());
 const expectedErrors=action==='sign-error'?errors.filter(e=>e.includes('Preview only: signing is disabled')):[];
 const unexpectedErrors=errors.filter(e=>!expectedErrors.includes(e));
 const onboarding=d.querySelector('[data-onboarding-stage]');
 const stateChecks={onboardingStage:onboarding?.getAttribute('data-onboarding-stage')??null,language:onboarding?.getAttribute('lang')??null,direction:onboarding?.getAttribute('dir')??null,errorVisible:action==='sign-error'?text.includes('Preview only: signing is disabled'):null,busyButton:action==='sign-loading'?!!d.querySelector('button.isBusy:disabled'):null};
 captures.push({name,mode,stateChecks,expectedErrors,classification:'production UI bundle, JSDOM, simulated Chrome transport; no real extension installed',characters:text.length,errors:unexpectedErrors,warnings:logs,containsOldBrand:/PGB Wallet|polkadot\{\.js\} extension/i.test(text),text});
 dom.window.close();
}
fs.writeFileSync('signer-reports/ui-dom-audit.json',JSON.stringify(captures,null,2));
console.log(JSON.stringify(captures.map(({text,warnings,...r})=>r),null,2));
