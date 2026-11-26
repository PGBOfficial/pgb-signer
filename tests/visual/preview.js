/* Test-only visual harness. Not included in the installable ZIP. Does not sign or broadcast. */
(async()=>{
 const {pgb,address,payload}=await (await fetch('fixtures.json')).json();
 const mode=new URLSearchParams(location.search).get('mode')||'accounts';
 localStorage.setItem('theme',new URLSearchParams(location.search).get('theme')||'dark');
 localStorage.setItem('pgb_welcome_v1',mode==='welcome'?'':'ok');localStorage.setItem('pgb_security_v1',['welcome','security'].includes(mode)?'':'ok');localStorage.setItem('pgb_onboarding_language',new URLSearchParams(location.search).get('locale')||'fa');
 const account={address,name:'PGB Preview Account',genesisHash:pgb.genesisHash,type:'sr25519',isDefaultAuthSelected:true};
 let accounts=['welcome','security','add'].includes(mode)?[]:[account];
 const listeners=[];const subscriptions={};
 const send=data=>queueMicrotask(()=>listeners.forEach(cb=>cb(data)));
 const list=(name,value)=>{for(const id of subscriptions[name]||[])send({id,subscription:value});};
 const responses={
 'pri(accounts.subscribe)':()=>accounts,
 'pri(authorize.requests)':()=>mode==='authorize'?[{id:'preview-auth',url:'https://explorer.persiangulfchain.com/',request:{origin:'Persian Gulf Explorer'}}]:[],
 'pri(metadata.requests)':()=>mode==='metadata'?[{id:'preview-meta',url:'https://explorer.persiangulfchain.com/',request:pgb}]:[],
 'pri(signing.requests)':()=>mode.startsWith('signing')?[{id:'preview-sign',url:'https://explorer.persiangulfchain.com/',account,request:{channel:'extrinsic',payload}}]:[],
 'pri(metadata.list)':()=>[pgb], 'pri(metadata.get)':()=>pgb,
 'pri(signing.isLocked)':()=>({isLocked:true,remainingTime:900000}),
 'pri(connectedTabsUrl.get)':()=>[], 'pri(tabs.get)':()=>[],
 'pri(authorize.list)':()=>[],
 'pri(seed.create)':()=>({address,seed:'Public preview placeholder only words are hidden do not use this account'}),
 'pri(seed.validate)':()=>({address,suri:''}),
 'pri(accounts.create.suri)':()=>{accounts=[account];list('pri(accounts.subscribe)',accounts);return true;},
 'pri(signing.approve.password)':()=>{throw Error('Preview only: signing is disabled');}
 };
 const port={onMessage:{addListener:cb=>listeners.push(cb),removeListener:()=>{}},onDisconnect:{addListener:()=>{}},disconnect:()=>{},postMessage:({id,message,request})=>{
  const subscribed=['pri(accounts.subscribe)','pri(authorize.requests)','pri(metadata.requests)','pri(signing.requests)'].includes(message);
  if(subscribed){(subscriptions[message]??=[]).push(id);send({id,response:true});send({id,subscription:responses[message]()});return;}
  if(mode==='signing-loading'&&message==='pri(signing.approve.password)')return;
  try{send({id,response:responses[message]?responses[message](request):true});}catch(e){send({id,error:e.message});}
 }};
 window.chrome={...(window.chrome||{}),runtime:{getManifest:()=>({name:'PGB Signer',version:'0.64.1'}),getURL:path=>'/packages/extension/build/'+path,sendMessage:(_m,cb)=>cb({status:'awake'}),connect:()=>port,lastError:undefined}};
 const script=document.createElement('script');script.src='/packages/extension/build/extension.js';document.body.appendChild(script);
})();
