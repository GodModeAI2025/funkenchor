const {assert,click}=require('./browser.cjs');
const run=require('./staffel.cjs');
const {accounts,url}=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
const secrets=[...accounts.flat(),url];
let step='Start',leaks=0,base,validated=false;
const clean=text=>!secrets.some(value=>text.includes(value));
async function stats(p){
 return p.evaluate(async()=>{
  const all=await net.pc.getStats();
  const rows=Array.from(all.values());
  const transport=rows.find(r=>r.type==='transport'&&r.selectedCandidatePairId);
  const pair=transport?all.get(transport.selectedCandidatePairId):rows.find(r=>r.type==='candidate-pair'&&r.state==='succeeded'&&r.nominated);
  return {policy:net.pc.getConfiguration().iceTransportPolicy,
   local:all.get(pair?.localCandidateId)?.candidateType,remote:all.get(pair?.remoteCandidateId)?.candidateType,
   sent:pair?.bytesSent,received:pair?.bytesReceived};
 });
}
async function inspect(p,value){
 step='Codes und Zugangsdaten prüfen';
 const json=Buffer.from(value.slice(4),'base64').toString();
 assert.ok(clean(json)&&clean(value));
 const candidates=JSON.parse(json).sdp.split(/\r?\n/).filter(s=>s.startsWith('a=candidate:'));
 assert.ok(candidates.length>0&&candidates.every(s=>s.includes(' typ relay')));
 await checkPage(p);
}
async function checkPage(p){
 const plain=await p.evaluate(()=>JSON.stringify([localStorage,sessionStorage,document.body.innerText,window.last,window.clip]));
 assert.ok(clean(plain)&&leaks===0);
}
async function configureBefore(a,b,again){
 if(again)return;
 for(const p of [a,b])p.on('console',msg=>{if(!clean(msg.text()))leaks++});
}
async function credentials(p,side){
 await p.fill('#turnUrl',url);
 await p.fill('#turnUser',accounts[side][0]);await p.fill('#turnPassword',accounts[side][1]);
}
async function validation(p){
 step='Validierung und erneuter Versuch';
 await p.fill('#turnUrl','https://invalid.invalid');
 await click(p,'invite');assert.match(await p.innerText('#relayError'),/TURN-Adresse/);
 await p.fill('#turnUrl',url);
 await click(p,'invite');assert.match(await p.innerText('#relayError'),/Benutzernamen/);
 await p.fill('#turnUser',accounts[0][0]);
 await click(p,'invite');assert.match(await p.innerText('#relayError'),/Passwort/);
 await credentials(p,0);await click(p,'useTurn');
 for(const field of ['turnUrl','turnUser','turnPassword'])assert.ok(!await p.inputValue('#'+field));
 await click(p,'useTurn');
 await credentials(p,0);await p.fill('#turnPassword',accounts[1][1]);
 await click(p,'invite');
 await p.locator('#retry').waitFor({timeout:15000});
 assert.match(await p.innerText('#netMessage'),/Relay/);
 assert.ok(!await p.inputValue('#output'));
 await checkPage(p);
 await click(p,'retry');assert.ok(await p.isChecked('#useTurn'));
 for(const field of ['turnUrl','turnUser','turnPassword'])assert.ok(!await p.inputValue('#'+field));
 console.log('PASS · Validierung, Abwahl, falsches Passwort, keine Direktverbindung, leerer Neuversuch');
}
async function fill(p,side){
 step='TURN-Formular '+(side+1);
 assert.ok(!await p.isChecked('#useTurn'));
 await click(p,'useTurn');
 for(const field of ['turnUrl','turnUser','turnPassword'])assert.ok(!await p.inputValue('#'+field));
 if(!validated&&side===0&&process.argv[2]==='chromium'){await validation(p);validated=true}
 await credentials(p,side);
 step=side?'Antwort':'Einladung';
}
async function verify(a,b,progress=false){
 step='Relay-Statistik';
 const report=await Promise.all([stats(a),stats(b)]);
 console.log('Ausgewählte ICE-Paare',report);
 for(const [i,r] of report.entries()){
  assert.equal(r.policy,'relay');
  assert.equal(r.local,'relay');assert.equal(r.remote,'relay');
  assert.ok(r.sent>0&&r.received>0);
  if(progress)assert.ok(r.sent>base[i].sent&&r.received>base[i].received);
 }
 base=report;
 for(const p of [a,b]){
  await checkPage(p);assert.match(await p.innerText('#network'),/TURN/);
  assert.equal(await p.locator('#turnPassword,#turnUser,#turnUrl,#input,#output').count(),0);
 }
 step='Staffelzüge';
}
run({configureBefore,inspect,fill,verify}).catch(e=>{
 // Keine Inhalte von Formularfeldern oder Codes in Fehlerprotokollen.
 console.error('Fehler bei',step,e.name,e.stack?.split('\n').filter(l=>l.trim().startsWith('at ')).slice(0,4).join('\n'));
 process.exitCode=1;
});
