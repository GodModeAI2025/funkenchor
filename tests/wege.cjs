const {open,launch,assert,click,wait,shot,errors}=require('./browser.cjs');
async function run(){
 const x=await launch('chromium');
 try{
  const p=await open(x);
  await p.keyboard.press('Tab');
  assert.equal(await p.evaluate(()=>document.activeElement.id),'record');
  await p.keyboard.press('Enter');await p.locator('#done').waitFor();
  await p.keyboard.press('Escape');
  assert.equal(await p.isVisible('dialog'),false);
  for(let n=0;n<4;n++){
   await p.locator('.singer').nth(n).click();
   assert.match(await p.innerText('#tip'),new RegExp(['Finu','Luma','Nox','Piri'][n]));
  }
  await click(p,'duet');await click(p,'remote');await click(p,'back');await click(p,'remote');await click(p,'invite');
  await p.locator('#copy').waitFor();
  await p.evaluate(()=>navigator.clipboard.writeText=async()=>{throw Error('locked')});
  await click(p,'copy');
  assert.match(await p.innerText('#netMessage'),/markiert/);
  assert.ok(await p.evaluate(()=>{const t=document.querySelector('#output');return t.selectionStart===0&&t.selectionEnd===t.value.length&&t.value.length>0}));
  await click(p,'abort');
  await p.evaluate(()=>{
   localStorage.setItem('funkenchor.v1','{"best":{"solo":-9},"slots":{"solo":{"seq":[9]}}}');
  });
  await p.reload();assert.equal(await p.innerText('#record b'),'0');assert.match(await p.innerText('#start'),/Spiel starten/);
  const target='https://github.com/GodModeAI2025/funkenchor';
  const routed=new Promise(resolve=>{
   p.context().route('https://github.com/**',r=>{resolve(r.request().url());return r.abort()});
  });
  await click(p,'repo');assert.equal(await routed,target);
  console.log('PASS · Tastatur, vier Klangproben, manueller Kopierweg, defekter Spielstand und abgefangener GitHub-Link');
 }finally{await x.close()}
 const y=await launch('webkit');
 try{
  const p=await open(y);await click(p,'duet');await click(p,'remote');await click(p,'invite');
  await p.waitForFunction(()=>['copy','retry'].some(id=>document.getElementById(id).getBoundingClientRect().width>0),null,{timeout:10000});
  if(await p.isVisible('#retry')){
   assert.match(await p.innerText('#netMessage'),/lokale Verbindung/);
   await click(p,'retry');await click(p,'back');await click(p,'local');await wait(p,'Ton ergänzen');
   console.log('PASS · WebKit ohne lokale Adresse, Fehlermeldung und Wechsel zur lokalen Staffel');
  }else{
   console.log('WebKit hat eine Einladung erzeugt.');await click(p,'abort');
  }
  assert.deepEqual(errors,[]);
 }finally{await y.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
