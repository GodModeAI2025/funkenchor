const pw=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
const file=process.env.TEST_URL||pathToFileURL(process.env.TEST_HTML||'index.html').href;
fs.mkdirSync('.work',{recursive:true});
const errors=[];
const launch=type=>pw[type].launch({args:type==='chromium'&&process.env.ICE_DIRECT?['--disable-features=WebRtcHideLocalIpsWithMdns']:[],executablePath:type==='webkit'?process.env.WK_BIN:process.env.CHROME_BIN});
const click=(p,id)=>p.locator('#'+id).click();
const wait=(p,text,timeout=9000)=>p.waitForFunction(t=>document.querySelector('#heading').textContent===t,text,{timeout});
const shot=(p,name)=>p.screenshot({path:'.work/'+name+'.png',fullPage:true});
async function open(b,opts={}){
 const ctx=await b.newContext({viewport:{width:1366,height:850},...opts});
 const p=await ctx.newPage();
 p.setDefaultTimeout(4500);
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push('Unerwartete HTTP-Anfrage')});
 // Browser-Interaktionen laufen ohne Schreibzugriff auf die Systemzwischenablage.
 await p.addInitScript(()=>{
  Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>{window.clip=v}}});
  if(window.RTCDataChannel){
   const send=RTCDataChannel.prototype.send;
   RTCDataChannel.prototype.send=function(data){
    window.wire=this; window.last=data;
    send.call(this,data);
   };
  }
 });
 await p.goto(file);return p;
}
async function status(p){
 return p.evaluate(()=>[...document.querySelectorAll('#eyebrow,#heading,#status,#turn,#netMessage,#modalTitle')].map(e=>e.textContent).join(' / ')).catch(()=>'-');
}
module.exports={open,launch,assert,click,wait,shot,status,errors,file};
