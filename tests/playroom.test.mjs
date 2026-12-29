import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const dir=path.resolve(import.meta.dirname,'..');
const ctx={Intl,Date,Math};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir,'assets/front/play-model.js'),'utf8'),ctx);
const M=ctx.GaeddirangPlayModel;
const as=obj=>JSON.parse(JSON.stringify(obj));
test('Korea day boundary, stable daily questions and options, every day distinct bank partitions',()=>{
 assert.equal(M.dayString(new Date('2026-12-29T14:59:59Z')),'2026-12-29');
 assert.equal(M.dayString(new Date('2026-12-29T15:00:00Z')),'2026-12-30');
 let prev=[];
 for(let d=0;d<6;d++){
 const now=new Date(Date.UTC(2026,11,29+d,3));
 const qs=M.daily(now);
 assert.equal(qs.length,4);
 assert.deepEqual(as(qs),as(M.daily(new Date(+now+3600000))));
 assert.equal(new Set(qs.map(q=>q.id)).size,4);
 for(const q of qs){assert.equal(q.options.length,3);assert.equal(q.options.filter(o=>o.correct).length,1);for(const l of [0,1,2])assert.equal(new Set(q.options.map(o=>M.langs(o.value,l))).size,3)}
 assert.equal(qs.some(q=>prev.includes(q.id)),false);
 prev.push(...qs.map(q=>q.id));
 }
 assert.equal(prev.length,24);
 assert.equal(new Set(prev).size,24);
});
test('all questions refer to declared, existing public references, all covers are original repo files',()=>{
 const works=fs.readFileSync(path.join(dir,'assets/front/works.js'),'utf8');
 const catalog=fs.readFileSync(path.join(dir,'assets/front/catalog.js'),'utf8');
 const ids=new Set(M.bank.map(q=>q.id));
 assert.equal(ids.size,24);
 for(const [key,v] of Object.entries(M.books)){
 if(v.cover)assert.ok(fs.existsSync(path.join(dir,v.cover.replace(/^\//,''))),key+': '+v.cover);
 const [category,slug]=v.path.split('/');
 if(category==='design'&&slug!=='village-stories-2026')assert.ok(catalog.includes(slug==='editions'?'duru_someday_want_live_well':slug));
 else assert.ok(works.includes("id:'"+slug+"'"));
 for(const lang of M.langList)assert.equal(M.sourceURL(key,lang),'/bookshop/#gallery/'+lang+'/'+v.path)
 }
 for(const q of M.bank){
 assert.ok(M.books[q.source]);assert.equal(q.prompt.length,3);assert.equal(q.why.length,3);assert.equal(q.choices.length,3)
 }
});
test('memory deck uses six distinct valid covers twice each and lock/reveal/win are deterministic',()=>{
 const state=M.newMemory(M.seeded(42));
 assert.equal(state.deck.length,12);assert.equal(new Set(state.deck).size,6);
 for(const key of state.deck){assert.ok(M.books[key].cover);assert.equal(state.deck.filter(k=>k===key).length,2)}
 assert.equal(M.selectCard(state,-1),state);assert.equal(M.selectCard(state,12),state);
 const first=M.selectCard(state,0);assert.equal(first.status,'first');assert.equal(first.moves,0);assert.equal(M.selectCard(first,0),first);
 const other=state.deck.findIndex((k,i)=>i>0&&k!==state.deck[0]);
 const mismatch=M.selectCard(first,other);assert.equal(mismatch.status,'mismatch');assert.equal(mismatch.moves,1);
 assert.equal(M.selectCard(mismatch,2),mismatch);
 let s=M.clearPair(mismatch);assert.equal(s.status,'ready');assert.equal(s.first,null);assert.equal(s.second,null);
 for(const key of new Set(s.deck)){
  const positions=s.deck.map((k,i)=>k===key?i:-1).filter(i=>i>=0);
  s=M.selectCard(s,positions[0]);s=M.selectCard(s,positions[1]);
  assert.ok(s.matched.includes(positions[0]));assert.equal(M.selectCard(s,positions[0]),s);
 }
 assert.equal(s.status,'win');assert.equal(s.matched.length,12);assert.equal(s.moves,7);assert.equal(s.found.length,6);
 assert.equal(M.selectCard(s,0),s);
 assert.notDeepEqual(as(M.newMemory(M.seeded(43)).deck),as(state.deck))
});
test('public play page is isolated, no input, persistence, external requests or third-party scripts',()=>{
 const html=fs.readFileSync(path.join(dir,'play/index.html'),'utf8');
 const ui=fs.readFileSync(path.join(dir,'assets/front/play.js'),'utf8');
 const model=fs.readFileSync(path.join(dir,'assets/front/play-model.js'),'utf8');
 assert.equal(/<input\b|<textarea\b|<form\b/i.test(html+ui),false);
 assert.equal(/\b(?:localStorage|sessionStorage|fetch|XMLHttpRequest|sendBeacon|indexedDB|document\.cookie)\b/.test(ui+model),false);
 const scripts=[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(x=>x[1]);assert.equal(scripts.length,2);assert.ok(scripts.every(x=>x.startsWith('/assets/front/play-')||x.startsWith('/assets/front/play.js')));
});
