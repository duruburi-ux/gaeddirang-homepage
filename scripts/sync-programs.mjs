// Data-only program update, derived from a reviewed canonical JSON file.
// Run --check on every scheduled audit; --write only on a reviewed branch.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {isDeepStrictEqual} from 'node:util';
const args=process.argv.slice(2);
const mode=args.includes('--write')?'write':'check';
const source=args.find(s=>!s.startsWith('--'))||'data/programs-january-2027.json';
const input=JSON.parse(fs.readFileSync(source,'utf8'));
assert.ok(input.source && input.programs?.length,'reviewed source and program records required');
const catalogPath='assets/front/catalog.js', programPath='assets/public-content.js';
const base=fs.readFileSync(catalogPath,'utf8'), raw=fs.readFileSync(programPath,'utf8');
const catalogPattern=/const catalog = (\{[\s\S]*?\});\nconst covers/;
const publicPattern=/const currentPrograms = (\[[\s\S]*?\]);\n  const programs/;
const catalog=JSON.parse(base.match(catalogPattern)[1]), programs=JSON.parse(raw.match(publicPattern)[1]);
const slugSet=new Set(), itemSet=new Set();
const validDate=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&new Date(x+'T00:00Z').toISOString().slice(0,10)===x;
const validTime=x=>typeof x==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(x);
function apply(list,next){const idx=list.findIndex(item=>item.slug===next.slug);if(mode==='check'){assert.ok(idx>=0&&isDeepStrictEqual(list[idx],next),'drift: '+next.slug);return}if(idx>=0)list[idx]=next;else list.push(next);}
for(const {event:e,program:p} of input.programs){
 assert.equal(e.slug,p.slug);assert.ok(!slugSet.has(e.slug));slugSet.add(e.slug);
 assert.ok(e.sessions.length);assert.equal(p.start_date,e.sessions[0].date);assert.equal(p.end_date,e.sessions.at(-1).date);
 for(const [i,s] of e.sessions.entries()){
  assert.ok(validDate(s.date)&&validTime(s.start)&&(!s.end||validTime(s.end)&&s.end>s.start),e.slug);
  assert.ok(!i||e.sessions[i-1].date<s.date,e.slug+' duplicate/unordered dates');
  for(const t of [s.place,e.title,e.host,e.intro,e.date,e.forWhom,e.detail])assert.ok(t.length===3&&t.every(v=>typeof v==='string'&&v.trim()),e.slug+' locale');
 }
 assert.ok(['full_series','per_visit'].includes(e.feeBasis));assert.ok(p.price.includes(e.price),e.slug);
 assert.equal(p.title,e.title[0]);const link=new URL(p.apply_url);
 assert.equal(link.protocol,'https:');assert.ok(['booking.naver.com','m.booking.naver.com'].includes(link.hostname));
 const m=link.pathname.match(/^\/booking\/6\/bizes\/1609502\/items\/(\d+)\/?$/);
 assert.ok(m&&!itemSet.has(m[1]),e.slug+' invalid/duplicate booking item');itemSet.add(m[1]);
 assert.equal(link.searchParams.get('startDate'),p.start_date,e.slug);
 for(const key of ['recruitment_announced_on','registration_verified_on','registration_verified_until'])if(p[key])assert.ok(validDate(p[key]),e.slug+' invalid '+key);
 if(p.registration_verified_on&&p.registration_verified_until)assert.ok(p.registration_verified_on<=p.registration_verified_until,e.slug+' invalid verification window');
 if(e.feeBasis==='per_visit')assert.ok(isDeepStrictEqual(p.session_dates,e.sessions.map(s=>s.date)),e.slug+' session dates');
 apply(catalog.events,e);apply(programs,p);
}
if(mode==='write'){
 fs.writeFileSync(catalogPath,base.replace(catalogPattern,()=>`const catalog = ${JSON.stringify(catalog,null,2)};\nconst covers`));
 fs.writeFileSync(programPath,raw.replace(publicPattern,()=>`const currentPrograms = ${JSON.stringify(programs,null,4)};\n  const programs`));
}
const unique=list=>new Set(list.map(x=>x.slug)).size===list.length;
assert.ok(unique(catalog.events)&&unique(programs),'duplicate slug');
console.log(`${mode}: validated ${input.programs.length} programme(s), ${catalog.events.length} catalogue events`);
