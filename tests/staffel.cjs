const {open,launch,assert,click,wait,shot,status,errors}=require('./browser.cjs');
const type=process.argv[2]||'chromium',other=process.argv[3]||type;
let relay;
async function copy(p){
 await p.waitForFunction(()=>document.querySelector('#output')?.value.startsWith('FC1.')||document.querySelector('#retry')?.hidden===false,null,{timeout:12500});
 if(await p.isVisible('#retry'))throw Error('Keine Einladung oder Antwort verfügbar');
 await click(p,'copy');
 const value=await p.evaluate(()=>window.clip);
 assert.ok(value===await p.locator('#output').inputValue());
 if(relay)await relay.inspect(p,value);
 return value;
}
async function connect(a,b,again){
 if(relay)await relay.configureBefore(a,b,again);
 if(again)await click(a,'go');
 else{
  await click(a,'duet'); await click(a,'remote');
  await click(a,'invite');await click(a,'abort');assert.equal(await a.locator('dialog').isVisible(),false);
  await click(a,'duet');await click(a,'remote');
 }
 if(relay)await relay.fill(a,0);
 await click(a,again?'restore':'invite');
 const invite=await copy(a);
 await click(b,'duet');await click(b,'remote');if(relay)await relay.fill(b,1);await click(b,'join');
 await b.fill('#input','falscher Code');await click(b,'apply');
 assert.match(await b.innerText('#netMessage'),/passt nicht/);
 await b.fill('#input',invite);await click(b,'apply');
 const answer=await copy(b);
 await a.fill('#input',answer);await click(a,'apply');
 await Promise.all([a,b].map(p=>p.locator('#network').waitFor({state:'visible',timeout:12000})));
 if(relay)await relay.verify(a,b);
 for(const p of [a,b])assert.doesNotMatch(await p.evaluate(()=>JSON.stringify(localStorage)),/FC1\.|candidate:|sdp|ice-pwd|fingerprint/);
}
async function run(hooks){
 relay=hooks;
 const x=await launch(type),y=await launch(other);
 let a,b;
 try{
  a=await open(x);b=await open(y);assert.notEqual(a.context(),b.context());
  console.log(type,x.version(),other,y.version());
  await connect(a,b,false);
  await wait(a,'Ton ergänzen');await wait(b,'Du wartest');
  await b.keyboard.press('2');await wait(b,'Du wartest');
  // Verfrühte Ergänzung von der falschen Seite.
  await b.evaluate(()=>wire.send(JSON.stringify({id:JSON.parse(last).id,type:'move',rev:0,move:{kind:'add',value:1}})));
  await a.waitForTimeout(200);await wait(a,'Ton ergänzen');
  await a.setViewportSize({width:320,height:568});await b.setViewportSize({width:512,height:320});
  await shot(a,'Staffel-A');await shot(b,'Staffel-B');
  await a.keyboard.press('3');await wait(b,'Du bist dran');await wait(a,'Du wartest');
  await b.evaluate(()=>wire.send(JSON.stringify({id:JSON.parse(last).id,type:'move',rev:1,move:{kind:'add',value:3}})));
  await a.waitForTimeout(200);await wait(a,'Du wartest');
  await click(b,'go');await b.keyboard.press('1');await wait(b,'Jetzt nachspielen');
  await b.keyboard.press('3');await wait(b,'Ton ergänzen');
  // Replay des alten Zugs über den echten Kanal mit der veralteten Revision.
  await b.evaluate(()=>wire.send(last));await b.waitForTimeout(180);await wait(b,'Ton ergänzen');
  await b.keyboard.press('3');await wait(a,'Du bist dran');await wait(b,'Du wartest');
  await shot(a,'Staffel-A-2');
  await click(a,'go');await wait(a,'Jetzt nachspielen');await a.keyboard.press('3');
  if(relay)await relay.verify(a,b,true);
  await click(b,'network');await click(b,'leave');
  await wait(a,'Getrennt');
  console.log('Züge hin und zurück, Rollen, Abbruch, keine Verbindungsdaten im Speicher');
  await connect(a,b,true);await wait(a,'Du bist dran');await wait(b,'Du wartest');
  await click(a,'go');await wait(a,'Jetzt nachspielen');
  await a.keyboard.press('3');await a.keyboard.press('3');await wait(a,'Ton ergänzen');
  await a.keyboard.press('1');await wait(b,'Du bist dran');
  await click(b,'go');await wait(b,'Jetzt nachspielen');
  await b.keyboard.press('1');
  for(const p of [a,b]){
   await p.locator('#modalTitle').waitFor();
   assert.match(await p.innerText('#panel'),/Nox statt|statt Nox/);
   assert.match(await p.innerText('#panel'),/2 Runden geschafft/);
  }
  await click(a,'again');await wait(b,'Ton ergänzen');await wait(a,'Du wartest');
  await b.keyboard.press('2');await wait(a,'Du bist dran');
  await click(a,'go');await wait(a,'Jetzt nachspielen');await a.keyboard.press('2');await wait(a,'Ton ergänzen');
  if(relay)await relay.verify(a,b,true);
  await click(a,'stop');await click(a,'forget');await wait(b,'Getrennt');
  await click(b,'go');await click(b,'back');await click(b,'stop');await click(b,'leave');
  assert.deepEqual(errors,[]);console.log('PASS · Reconnect mit 3,3, Vergleich nach Fehlton und Revanche mit Startwechsel');
  }catch(e){if(!relay)console.error(await status(a),await status(b));throw e}
 finally{await x.close();if(x!==y)await y.close()}
}
module.exports=run;
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1});
