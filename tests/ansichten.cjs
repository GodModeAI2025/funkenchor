const {open,launch,assert,click,wait,shot,status,errors}=require('./browser.cjs');
const type=process.argv[2]||'chromium';
async function measure(p){
 const dims=await p.evaluate(()=>{
  const bad=[];
  for(const el of document.querySelectorAll('main button,main a')){
   const r=el.getBoundingClientRect();
   if(!r.width||el.disabled)continue;
   if(r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1||r.height<43||r.width<43||!el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))bad.push(el.id||el.className);
  }
  return bad;
 });
 assert.deepEqual(dims,[]);
}
async function run(){
 const b=await launch(type);let p;
 try{
  for(const [width,height] of [[320,568],[390,844],[512,320],[768,1024],[1024,680]]){
   p=await open(b,{viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
   await shot(p,type+'-'+width);await measure(p);
   await p.locator('#sound').tap();
   await p.locator('#start').tap();
   await p.locator('.on').first().waitFor();
   assert.match(await p.innerText('#status'),/1 \/ 1/);
   assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.on .creature')).transform),'none');
   const i=await p.evaluate(()=>[...document.querySelectorAll('.singer')].indexOf(document.querySelector('.on')));
   await shot(p,type+'-'+width+'-aktiv');
   await wait(p,'Jetzt nachspielen');await measure(p);
   await p.locator('.singer').nth(i).tap();await wait(p,'Genau richtig!');
   await click(p,'stop');await click(p,'forget');await click(p,'duet');await click(p,'local');await wait(p,'Ton ergänzen');
   await p.locator('.singer').nth(3).tap();await wait(p,'Person 2 ist dran');await measure(p);
   await shot(p,type+'-'+width+'-Wechsel');
   await click(p,'go');await wait(p,'Jetzt nachspielen');await p.locator('.singer').nth(0).tap();await p.locator('#leave').waitFor();
   await click(p,'dismiss');await click(p,'go');await click(p,'leave');
   await click(p,'options');await click(p,'practice');await click(p,'done');
   await click(p,'start');await wait(p,'Jetzt nachspielen');await measure(p);
   await shot(p,type+'-'+width+'-Ueben');
   await click(p,'stop');await click(p,'forget');
   assert.equal(await p.locator('#repo').getAttribute('href'),'https://github.com/GodModeAI2025/funkenchor');
   console.log('PASS',type,width,height,'Touch, Trefferflächen, Wechsel, Vergleich, reduzierte Bewegung');
   await p.context().close();
  }
  p=await open(b);
  await p.addInitScript(()=>{
   Object.defineProperty(window,'localStorage',{get(){throw Error('locked')}});
   window.RTCPeerConnection=undefined;window.AudioContext=undefined;window.webkitAudioContext=undefined;
  });
  await p.reload();assert.match(await p.innerText('#alert'),/Speicher/);
  await click(p,'duet');await click(p,'remote');assert.match(await p.innerText('#panel'),/Direktspiel fehlt/);
  await click(p,'back');await click(p,'dismiss');await click(p,'start');
  await p.locator('.on').first().waitFor();assert.match(await p.innerText('#alert'),/Ton nicht verfügbar/);
  await wait(p,'Jetzt nachspielen');
  console.log('PASS · gesperrter Speicher, fehlendes WebRTC, fehlendes Web Audio');
  assert.deepEqual(errors,[]);
 }catch(e){if(p&&!p.isClosed()){console.log(await status(p));await shot(p,type+'-AnsichtFehler')}throw e}
 finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
