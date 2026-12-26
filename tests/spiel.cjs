const {open,launch,assert,click,wait,shot,status,errors,file}=require('./browser.cjs');
const type=process.argv[2]||'chromium';
const waitHome=p=>p.locator('#intro').waitFor();
const key=(p,v)=>p.keyboard.press(String(v));
const read=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('funkenchor.v1')));
const later=(p,t)=>p.waitForTimeout(t);
async function player(p){
 await p.evaluate(()=>{
  window.events=[];window.notes=[];window.osc=0;
  if(window.AudioContext){
   const start=OscillatorNode.prototype.start;
   OscillatorNode.prototype.start=function(...args){window.osc++;return start.apply(this,args)};
  }
  document.querySelectorAll('.singer').forEach((el,i)=>{
   new MutationObserver(list=>{
    if(list.some(x=>x.attributeName==='class')){
     const on=el.classList.contains('on');
     events.push([i+1,on,performance.now()]);
     if(on)notes.push(i+1);
    }
   }).observe(el,{attributes:true});
  });
 });
}
async function options(p,mode,speed=2){
 await click(p,'options');await click(p,mode);
 await p.selectOption('#tempo',String(speed));await click(p,'done');
}
async function local(p,speed){
 await click(p,'duet');await p.selectOption('#tempo',String(speed));await click(p,'local');
 await wait(p,'Ton ergänzen');
}
async function answer(p,num){
 await wait(p,'Jetzt nachspielen',14000);
 const seq=await p.evaluate(()=>notes.slice());
 assert.equal(seq.length,num);
 await p.evaluate(()=>notes.length=0);
 return seq;
}
async function play(){
 const b=await launch(type);
 let p;
 try{
  console.log(type,b.version());
  p=await open(b,{hasTouch:true});
  await player(p);
  await p.locator('.singer').first().focus();
  await p.keyboard.press('ArrowRight');
  assert.equal(await p.evaluate(()=>document.activeElement.getAttribute('aria-keyshortcuts')),'2');
  await p.keyboard.press('End');
  assert.equal(await p.evaluate(()=>document.activeElement.getAttribute('aria-keyshortcuts')),'4');
  assert.equal(await p.evaluate(()=>typeof audio),'undefined');
  await shot(p,type+'-Start');
  await p.locator('.singer').nth(1).tap();await later(p,200);
  assert.equal(await p.evaluate(()=>osc),4);
  assert.match(await p.innerText('#tip'),/Luma/);
  await click(p,'sound');await key(p,4);assert.equal(await p.evaluate(()=>osc),4);
  assert.equal(await p.locator('.singer.on').innerText(),'4\nPiri');
  await key(p,'m');await click(p,'settings');await p.locator('#volume').press('ArrowLeft');
  assert.equal((await read(p)).volume,64);
  await click(p,'muter');assert.equal((await read(p)).mute,true);await click(p,'muter');await click(p,'done');
  await click(p,'help');assert.match(await p.innerText('#panel'),/Tastatur/);await click(p,'done');
  await click(p,'record');assert.match(await p.innerText('#panel'),/Staffel|staffel/);await click(p,'dismiss');
  console.log('PASS · Probeton, Touch ohne Doppelauslösung, M, stumm mit Licht, Lautstärke, Regeln, Rekorde');
  await options(p,'practice');
  await click(p,'start');await key(p,4);
  await wait(p,'Jetzt nachspielen');await key(p,'w');await wait(p,'Gut zuhören');
  await p.locator('.singer.on').first().waitFor();await click(p,'pause');
  await wait(p,'Pause');await later(p,1300);
  assert.equal(await p.locator('.on').count(),0);
  assert.equal(await p.evaluate(()=>timers.size+voices.size),0);
  await key(p,'p');await wait(p,'Gut zuhören');
  await click(p,'settings');await p.selectOption('#tempo','1');await click(p,'done');await wait(p,'Pause');
  await click(p,'go');await wait(p,'Jetzt nachspielen');
  await p.evaluate(()=>window.dispatchEvent(new Event('blur')));await wait(p,'Pause');
  await key(p,'p');await wait(p,'Jetzt nachspielen');
  const first=await p.evaluate(()=>notes.at(-1));await key(p,first);
  await wait(p,'Genau richtig!');
  assert.equal((await read(p)).best.practice,1);assert.equal((await read(p)).best.solo,0);
  await wait(p,'Gut zuhören');await p.locator('.on').first().waitFor();
  const prior=(await read(p)).slots.practice,ctx=p.context();
  await p.close({runBeforeUnload:false});
  p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(file);
  assert.match(await p.innerText('#start'),/Fortsetzen/);
  assert.deepEqual((await read(p)).slots.practice,prior);await player(p);
  await click(p,'start');const seq=await answer(p,2);
  assert.deepEqual(seq,prior.seq.map(i=>i+1));
  await p.keyboard.down(''+seq[0]);await p.keyboard.down(''+seq[0]);await p.keyboard.up(''+seq[0]);
  assert.match(await p.innerText('#status'),/1 \/ 2/);
  await click(p,'repeat');await wait(p,'Jetzt nachspielen');
  assert.match(await p.innerText('#status'),/0 von 2/);
  await key(p,seq[0]%4+1);await p.locator('#again').waitFor();
  assert.equal(await p.locator('.compare').count(),2);await click(p,'again');
  await wait(p,'Gut zuhören');await click(p,'stop');await click(p,'back');await wait(p,'Pause');
  await click(p,'stop');await click(p,'leave');await waitHome(p);
  await click(p,'options');await click(p,'new');await click(p,'back');await click(p,'new');await click(p,'yes');await wait(p,'Gut zuhören');
  await click(p,'stop');await click(p,'forget');await later(p,1250);
  assert.equal(await p.evaluate(()=>timers.size+voices.size),0);
  assert.equal((await read(p)).slots.practice,undefined);
  console.log('PASS · Üben, Wiederholung, Pause, Tempo, Stopptimer, Tabende, Rekord, gehaltene Taste, Vergleich und Neustart');
  for(const speed of [0,1,2]){
   await local(p,speed);
   await key(p,2);await wait(p,'Person 2 ist dran');await click(p,'go');await wait(p,'Jetzt nachspielen');
   await key(p,2);await wait(p,'Ton ergänzen');
   assert.match(await p.innerText('#status'),/Person 2/);
   await key(p,2);await wait(p,'Person 1 ist dran');
   await p.evaluate(()=>{events.length=0;notes.length=0});
   await click(p,'go');await key(p,4);await wait(p,'Jetzt nachspielen');
   const events=await p.evaluate(()=>window.events);
   assert.deepEqual(events.map(e=>e.slice(0,2)),[[2,true],[2,false],[2,true],[2,false]]);
   const gap=events[2][2]-events[1][2],interval=events[2][2]-events[0][2];
   assert.ok(gap>=165);assert.ok(Math.abs(interval-[1350,930,650][speed])<160);
   console.log('PASS · Tempo',speed,'Intervall',interval.toFixed(0),'ms, Trennung',gap.toFixed(0),'ms');
   await key(p,2);await key(p,2);await wait(p,'Ton ergänzen');
   await key(p,4);await wait(p,'Person 2 ist dran');await click(p,'go');await wait(p,'Jetzt nachspielen');
   await key(p,4);await p.locator('#again').waitFor();
   assert.match(await p.innerText('#panel'),/Piri statt Luma/);await click(p,'again');await wait(p,'Ton ergänzen');
   assert.match(await p.innerText('#status'),/Person 2/);
   await click(p,'stop');await click(p,'leave');
   await click(p,'duet');await click(p,'new');await click(p,'back');await click(p,'new');await click(p,'yes');
   assert.match(await p.innerText('#status'),/Person 1/);
   await click(p,'stop');await click(p,'forget');
  }
  await options(p,'solo');await click(p,'sound');
  await p.evaluate(()=>notes.length=0);
  await click(p,'start');let prev=[];
  for(let n=1;n<=8;n++){
   if(n===4){await wait(p,'Gut zuhören');await p.locator('.on').first().waitFor();await shot(p,type+'-Spiel')}
   const seq=await answer(p,n);assert.deepEqual(seq.slice(0,-1),prev);
   assert.ok(await p.isHidden('#repeat'));
   for(const v of seq)await key(p,v);
   prev=seq;await p.evaluate(()=>notes.length=0);
  }
  await p.locator('#more').waitFor();
  assert.equal((await read(p)).best.solo,8);await shot(p,type+'-Sieg');
  await click(p,'more');await wait(p,'Gut zuhören');assert.match(await p.innerText('#eyebrow'),/9 · ∞/);
  await click(p,'stop');await click(p,'forget');
  await click(p,'record');assert.match(await p.innerText('#panel'),/8/);await click(p,'done');
  await click(p,'settings');await click(p,'reset');await click(p,'back');await click(p,'reset');await click(p,'erase');
  assert.deepEqual((await read(p)).best,{solo:0,practice:0,local:0,net:0});
  assert.equal((await read(p)).volume,65);
  console.log('PASS · Solo stumm, zufälliges Wachstum, acht Runden, Feier, Endlos, getrennte Werte und Reset');
  assert.deepEqual(errors,[]);
 }catch(e){if(p&&!p.isClosed()){console.log(await status(p));await shot(p,type+'-Fehler')}throw e}
 finally{await b.close()}
}
play().catch(e=>{console.error(e);process.exitCode=1});
