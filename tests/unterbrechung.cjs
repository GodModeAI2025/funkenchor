const {open,launch,assert,click,wait,shot,status,errors}=require('./browser.cjs');
async function run(){
 const b=await launch('chromium');let p;
 try{
  p=await open(b);await click(p,'start');
  await p.waitForFunction(()=>audio?.state==='running'&&lit>=0);
  const tone=await p.evaluate(()=>lit);
  await p.evaluate(()=>audio.suspend());await wait(p,'Pause');
  assert.equal(await p.evaluate(()=>voices.size+timers.size),0);
  await click(p,'go');await wait(p,'Gut zuhören');
  await p.waitForFunction(i=>lit===i&&audio.state==='running',tone);
  const cdp=await p.context().newCDPSession(p);
  await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});
  await p.waitForTimeout(1000);
  await p.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))});
  await p.bringToFront();console.log(await status(p),await p.evaluate(()=>document.visibilityState));await wait(p,'Pause');
  assert.equal(await p.evaluate(()=>voices.size+timers.size),0);
  await click(p,'go');await p.waitForFunction(i=>lit===i,tone);
  await wait(p,'Jetzt nachspielen');await p.keyboard.press(String(tone+1));await wait(p,'Genau richtig!');
  console.log('PASS · AudioContext.suspend(), simuliertes visibilitychange hin und zurück, keine Resttimer, gleiches Vorspiel');
  await wait(p,'Gut zuhören');await p.locator('.on').first().waitFor();
  const saved=await p.evaluate(()=>localStorage.getItem('funkenchor.v1'));
  const ctx=p.context();
  await Promise.race([cdp.send('Page.crash').catch(()=>{}),p.waitForEvent('crash')]);
  const fresh=await ctx.newPage();await fresh.goto(p.url());
  assert.equal(await fresh.evaluate(()=>localStorage.getItem('funkenchor.v1')),saved);
  await click(fresh,'start');await wait(fresh,'Gut zuhören');await wait(fresh,'Jetzt nachspielen');
  assert.match(await fresh.innerText('#status'),/0 von 2/);
  console.log('PASS · Chromium-Rendererabsturz in Runde 2 und Fortsetzen mit identischem Speicherstand');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
