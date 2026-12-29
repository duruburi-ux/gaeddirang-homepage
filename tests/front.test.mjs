import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {readFile, access} from 'node:fs/promises';
import content from '../assets/public-content.js';

const root = new URL('../', import.meta.url);
const read = f => readFile(new URL(f, root), 'utf8');
const ctx = vm.createContext({GaeddirangContent: content, TextEncoder, lang: 0,
  languages: ['ko','ja','en'], txt: v => v[ctx.lang]});
for (const name of ['catalog', 'meetings']) {
  vm.runInContext(await read('assets/front/'+name+'.js'),ctx);
}
const {catalog,covers,eventState,calendarFile,chosenSession} = vm.runInContext(
  '({catalog,covers,eventState,calendarFile,chosenSession})', ctx);

test('Public calendar has the published dates, prices, venues and translations for all eleven programs', () => {
  assert.equal(catalog.events.length,11);
  assert.equal(catalog.events.flatMap(e=>e.sessions).length,34);
  for(const e of catalog.events){
    const source = content.programs.find(p=>p.slug===e.slug);
    assert.ok(source?.price.includes(e.price),e.slug);
    assert.equal(source.start_date,e.sessions[0].date);
    assert.equal(source.end_date,e.sessions.at(-1).date);
    assert.equal(new URL(source.apply_url).hostname,'booking.naver.com');
    for(const label of [e.title,e.host,e.intro,e.date,e.forWhom,e.detail,...e.sessions.map(s=>s.place)]){
      assert.equal(label.length,3);
      assert.ok(label.every(s=>s.trim()));
    }
  }
});

test('KST registration expires without hiding the schedule. Completed events have no future sessions.',()=>{
  const states=stamp=>Array.from(catalog.events,(_,i)=>eventState(i,stamp));
  assert.deepEqual(states('2026-12-15T19:29').slice(0,6),['events','events','events','upcoming','upcoming','upcoming']);
  assert.equal(eventState(1,'2026-12-15T19:30'),'running');
  assert.equal(eventState(0,'2026-12-16T00:00'),'upcoming');
  assert.equal(eventState(0,'2026-12-16T19:30'),'running');
  assert.equal(eventState(2,'2026-12-20T16:00'),'past');
  assert.equal(eventState(3,'2026-12-20T16:00'),'upcoming');
  assert.ok(states('2027-03-01T00:00').every(s=>s==='past'));
  const bySlug=(slug,stamp)=>eventState(catalog.events.findIndex(e=>e.slug===slug),stamp);
  const now='2026-12-28T17:00';
  for(const slug of ['children-author-2027-01','make-my-book-second-2027','new-year-bookmark-2027','drama-writer-4','walk-and-write-4','duru-writing-8']) assert.equal(bySlug(slug,now),'events',slug);
  for(const slug of ['duru-writing-7','drama-writer-3']) assert.equal(bySlug(slug,now),'running',slug);
  assert.equal(bySlug('children-author-2027-01','2027-01-06T10:00'),'running');
  assert.equal(bySlug('walk-and-write-4','2027-01-16T13:00'),'events');
  assert.equal(bySlug('walk-and-write-4','2027-01-26T12:00'),'past');
  assert.equal(bySlug('drama-writer-4','2027-02-02T21:00'),'past');
  assert.equal(bySlug('duru-writing-8','2027-02-10T21:00'),'running'); // End time is not confirmed; status only.
  assert.equal(bySlug('duru-writing-8','2027-02-10T23:59'),'past');
});

test('Per-visit dates survive calendar selection. Series export remaining dates in UTC with UTF-8 folding.',()=>{
  const now='2026-12-15T16:00';
  for(const lang of [0,1,2]){
    ctx.lang=lang;
    assert.equal(chosenSession(3,'2026-12-26',now).date,'2026-12-26');
    assert.equal(chosenSession(3,'2026-12-19','2026-12-19T13:00').date,'2026-12-26');
    const walk=calendarFile(3,'2026-12-26',now);
    assert.match(walk,/DTSTART:20261226T010000Z/);
    assert.doesNotMatch(walk,/DTSTART:20261219/);
    const duru=calendarFile(0,'',now);
    assert.equal(duru.match(/BEGIN:VEVENT/g).length,4);
    assert.match(duru,/DTSTART:20261216T103000Z\r\nDTEND:20261216T120000Z/);
    assert.equal(calendarFile(0,'','2026-12-23T22:00').match(/BEGIN:VEVENT/g).length,2);
    const book=calendarFile(5,'',now);
    assert.doesNotMatch(book,/DTEND:/);
    for(const line of book.split('\r\n'))assert.ok(Buffer.byteLength(line)<=75);
  }
});

test('Entrances and images exist locally. The writing room does not post manuscripts or load remote scripts.',async()=>{
  assert.equal(catalog.books.length,16);
  assert.equal(catalog.people.length,3);
  for(const img of covers) await access(new URL(img.slice(1),root));
  for (const dir of ['','ja/','en/','fair/','calendar/']){
    const html=await read(dir+'index.html');
    for (const [,src] of html.matchAll(/(?:src|href)="(\/assets\/[^"?]+)/g))await access(new URL(src.slice(1),root));
    assert.doesNotMatch(html,/<script[^>]+src="https?:|\/admin\/|\/preview\/|notion\.so/);
  }
  const room=await read('assets/front/personal.js');
  assert.match(room,/localStorage\.setItem/);
  assert.doesNotMatch(room,/\b(fetch|sendBeacon|XMLHttpRequest|WebSocket|createClient)\b/);
});
