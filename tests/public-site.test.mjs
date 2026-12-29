import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile, access } from 'node:fs/promises';
import vm from 'node:vm';
import api from '../assets/public-site.js';
import content from '../assets/public-content.js';
const october = content.programs.filter(p=>p.registration_verified_on==='2026-10-11');
test('October source-backed programs retain exact costs, facilitators and booking destinations', () => {
  assert.equal(october.length, 3);
  assert.deepEqual(october.map(p => new URL(p.apply_url).pathname.split('/').at(-1)), ['8106497','8116481','8106509']);
  const [walk, books, drama] = october;
  assert.ok(!content.programs.some(p => p.slug === 'after-work-writing-90-oct-2026'));
  assert.deepEqual([...october].sort((a,b) => a.sort_no-b.sort_no).map(p => p.slug), ['walk-and-write-oct-2026','drama-writer-oct-2026','make-my-book-first-2026']);
  assert.match(walk.price, /25,000/); assert.equal(walk.instructor, '다솜(이다솜) · 감정기록가·숲해설가');
  assert.match(books.price, /240,000/); assert.equal(books.instructor, '박지현 · 아홉프레스 대표');
  assert.match(books.time_info, /구독료/); assert.match(books.benefit, /보장.*아닙니다/);
  assert.match(drama.price, /59,000/); assert.equal(drama.instructor, '이다솜');
  assert.match(drama.time_info, /ChatGPT·Higgsfield/);
  assert.doesNotMatch(drama.time_info, /일정이 겹쳐|최종 일정과 장소/);
});
test('observed reservation availability expires and conflicting schedules cannot be advertised as open', () => {
  const [walk, books, drama] = october;
  for (const p of october) {
    assert.equal(api.programStatus(p,'2026-10-11'),'open');
    assert.equal(api.programStatus(p,'2026-10-12'),'check_required');
  }
  const conflicting = {...drama,schedule_needs_confirmation:true};
  assert.equal(api.programStatus(conflicting,'2026-10-11'),'schedule_check');
  assert.equal(api.programForDisplay(conflicting,'2026-10-11').badge_type,'일정·장소 확인 중');
  assert.equal(api.programStatus(walk,'2026-11-01'),'ended');
  assert.equal(api.programStatus(books,'2026-10-30'),'in_progress');
});
test('independent one-day sessions remain bookable after their first date only with fresh evidence', () => {
  const walk=october[0];
  assert.equal(api.programStatus({...walk,registration_verified_until:'2026-10-24'},'2026-10-24'),'open');
  assert.equal(api.programStatus(walk,'2026-10-24'),'check_required');
  assert.equal(api.programStatus({...walk,is_open:false},'2026-10-24'),'closed');
});
test('Korean date boundary and enrollment are independent of class end date', () => {
  assert.equal(api.seoulDate(new Date('2026-09-29T15:00:00Z')), '2026-09-30');
  const p={is_open:true,start_date:'2026-09-20',end_date:'2026-11-22',late_join:false};
  assert.equal(api.programStatus(p,'2026-09-30'),'in_progress');
  assert.equal(api.programStatus({...p,late_join:true},'2026-09-30'),'check_required');
  assert.equal(api.programStatus({...p,late_join:true,registration_verified_until:'2026-10-01'},'2026-09-30'),'open');
  assert.equal(api.programStatus({...p,late_join:true,registration_verified_until:'2026-09-29'},'2026-09-30'),'check_required');
  assert.equal(api.programStatus({...p,registration_end:'2026-09-19'},'2026-09-30'),'closed');
  assert.equal(api.programStatus(p,'2026-11-23'),'ended');
  assert.equal(api.programStatus({...p,registration_start:'2026-09-10'},'2026-09-01'),'upcoming');
});
test('expired sessions retain their historical price but no late-join promises',()=>{
  for(const is_open of [true,false]){
    const p=api.programForDisplay({is_open,end_date:'2026-09-29',time_info:'9월 29일<br>늦은 합류 가능',price:'59,000원'},'2026-09-30');
    assert.equal(p.badge_type,'지난 회차 정보');assert.doesNotMatch(p.time_info,/늦은 합류/);assert.match(p.price,/지난 회차/);
  }
});
test('CMS newest notices displace fallback; duplicate, expired, draft and future posts are handled',()=>{
  const fallback=Array.from({length:6},(_,i)=>({category:'news',title:`기록${i}`,published_on:'2026-09-08'}));
  const cms=[{category:'news',title:'최신',created_at:'2026-09-30T02:00:00Z'},{category:'news',title:'만료',expires_on:'2026-09-29',published_on:'2026-09-30'},{category:'news',title:'기록0',published_on:'2026-09-29',body:'갱신'},{category:'news',title:'미래',published_on:'2026-10-01'},{category:'news',title:'초안',is_published:false,published_on:'2026-09-30'}];
  const list=api.mergeNotices(fallback,cms,new Set(['기록5']),'2026-09-30');
  assert.equal(list[0].title,'최신');assert.equal(list[1].body,'갱신');assert.equal(list.filter(n=>n.title==='기록0').length,1);
  assert.ok(!list.some(n=>['만료','미래','초안','기록5'].includes(n.title)));
  assert.equal(api.noticeDate({date_label:'09.30'}),'');
  assert.equal(api.mergeNotices([{category:'notice',title:'고정 자료',published_on:'2026-09-30'}],[{category:'notice',title:'새 CMS 안내',published_on:'2026-09-30'}],new Set(),'2026-09-30')[0].title,'새 CMS 안내');
});
test('all advertised static book URLs exist without automatic redirects',async()=>{
  assert.equal(api.bookShareUrl({title:'문고리',slug:'moongori',img:'assets/moongori/cover.png'}),'https://gaeddirang.com/b/moongori/');
  assert.ok(api.bookShareUrl({title:'새 책',img:'cover.png'}).startsWith('https://gaeddirang.com/?book='));
  for(const slug of api.BOOK_SLUGS){
    const file=new URL(`../b/${slug}/index.html`,import.meta.url);await access(file);
    const html=await readFile(file,'utf8');assert.ok(html.includes(`href="https://gaeddirang.com/b/${slug}/"`));assert.doesNotMatch(html,/http-equiv=["']refresh|location\.(replace|assign)/i);
  }
});
test('shipping estimates match the published threshold',()=>{
  assert.deepEqual(api.shippingEstimate(17000),{subtotal:17000,shipping:3400,estimatedTotal:20400});
  assert.deepEqual(api.shippingEstimate(30000),{subtotal:30000,shipping:0,estimatedTotal:30000});
  assert.equal(api.shippingEstimate(34000).shipping,0);assert.equal(api.shippingEstimate(0).estimatedTotal,0);
});
test('inline scripts parse; opt-in is not checked; PDF does not forge consent; preview blocks writes',async()=>{
  const html=await readFile(new URL('../store.html',import.meta.url),'utf8');
  for(const [,attrs,body] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)){if(!attrs.includes('application/ld+json')&&!attrs.includes('src='))new vm.Script(body);}
  assert.doesNotMatch(html,/id="authMarketingConsent" checked/);assert.match(html,/photo_consent: false, refund_confirmed: false/);
  assert.match(html,/isLocalPreview && !\['GET','HEAD'\].includes\(method\)/);
});

test('December booking confirmation expires independently of the event dates',()=>{
  const group = (date, name)=>content.programs.filter(p=>!p.recruitment_announced_on||p.slug==='make-my-book-second-2027').filter(p=>api.programGroup(p,date)===name).map(p=>p.slug).sort();
  assert.deepEqual(group('2026-12-15','open'),['drama-writer-3','duru-writing-7','year-end-book-2026']);
  assert.deepEqual(group('2026-12-15','upcoming'),['make-my-book-second-2027','read-together-dec-2026','walk-and-write-dec-2026']);
  assert.deepEqual(group('2026-12-16','open'),[]);
  assert.deepEqual(group('2026-12-16','running'),['drama-writer-3','duru-writing-7']);
  assert.ok(group('2026-12-21','past').includes('year-end-book-2026'));
  for(const p of content.programs) {
    const archived=api.programForDisplay(p,'2027-03-01');
    assert.equal(archived.status,'ended');
    assert.equal(archived.apply_url,'');
  }
  const walk=content.programs.find(p=>p.slug==='walk-and-write-dec-2026');
  assert.match(api.programForDisplay(walk,'2026-12-21').apply_url,/2026-12-26/);
});
test('The three editions retain original books, activities, booking and location links without public writing-room prompts',async()=>{
  for (const lang of ['ko','ja','en']){
    const html=await readFile(new URL('../'+(lang==='ko'?'':lang+'/')+'index.html',import.meta.url),'utf8');
    for(const name of ['백빵기행 1','불안과 밤 산책','모든 감정 도감','나에게도 빵빵한 하루가 필요해!'])
      assert.ok(html.includes(name));
    for(const id of ['books','people','programs','activities','visit']) assert.ok(html.includes('id="'+id+'"'));
    for(const link of ['https://map.naver.com/p/entry/place/2052456243','https://booking.naver.com/booking/6/bizes/1609502','mailto:gaeddirang085@naver.com']) assert.ok(html.includes(link));
    assert.doesNotMatch(html,/duru-writing-room\.duruburi\.chatgpt\.site|id="writing"/);
    assert.doesNotMatch(html,/href="[^"]*(?:partner\.booking|app\.notion|\/admin\/|chatgpt\.com\/space)/);
  }
});
