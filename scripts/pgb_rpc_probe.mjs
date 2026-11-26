// Read-only external verification tool (Node.js 22+). Never imported by the extension.
import fs from 'node:fs';
import {createHash} from 'node:crypto';

const endpoint='wss://rpc.persiangulfchain.com';
const methods=[['system_chain',[]],['system_properties',[]],['chain_getBlockHash',[0]],['state_getRuntimeVersion',[]],['state_getMetadata',[]],['chain_getHeader',[]]];
const report={at:new Date().toISOString(),endpoint,events:[],responses:[]};
const source=fs.readFileSync(new URL('../packages/extension-chains/src/pgb.ts',import.meta.url),'utf8');
const raw=source.match(/rawMetadata:\s*'(0x[0-9a-f]+)'/i)?.[1];
const sha=s=>createHash('sha256').update(Buffer.from(s.slice(2),'hex')).digest('hex');
await new Promise(resolve=>{
  const ws=new WebSocket(endpoint);const timer=setTimeout(()=>{report.events.push('timeout after 15s');ws.close();resolve();},15000);
  ws.onopen=()=>{report.events.push('open');methods.forEach(([method,params],i)=>ws.send(JSON.stringify({jsonrpc:'2.0',id:i+1,method,params})));};
  ws.onmessage=e=>{const data=JSON.parse(e.data);const [method]=methods[data.id-1];
    if(method==='state_getMetadata'&&data.result){data.metadataBytes=(data.result.length-2)/2;data.sha256=sha(data.result);data.matchesBundledMetadata=raw?data.sha256===sha(raw):null;delete data.result;}
    report.responses.push({method,...data});
    if(report.responses.length===methods.length){clearTimeout(timer);ws.close();resolve();}
  };
  ws.onerror=e=>{report.events.push({type:'error',message:e.message});clearTimeout(timer);resolve();};
});
fs.mkdirSync('final-reports',{recursive:true});fs.writeFileSync('final-reports/live-rpc.json',JSON.stringify(report,null,2));
console.log(JSON.stringify({events:report.events,responses:report.responses.length,metadata:report.responses.find(x=>x.method==='state_getMetadata')}));
if(report.responses.length!==methods.length||report.responses.some(x=>x.error))process.exitCode=1;
