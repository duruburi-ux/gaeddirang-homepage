// Run from the repository with node tests/session-participation.cjs. No remote requests.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {existsSync}=require('node:fs')
const path=require('node:path')
const base='https://gaeddirang.com'
async function run(browser,lang,width){
 const p=await browser.newPage({viewport:{width,height:820},timezoneId:'America/New_York'})
 const faults=[]
 p.on('pageerror',e=>faults.push(e.message))
 await p.route('**/*',route=>{
   const u=new URL(route.request().url())
   if(u.origin!==base||route.request().method()!=='GET')return route.abort()
   const name=u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname
   return route.fulfill({path:path.join(__dirname,'..',name)})
 })
 p.setDefaultTimeout(20000)
 await p.clock.install({time:new Date('2026-12-15T10:35:00Z')})
 const click=s=>p.locator(s).click()
 const act=a=>click('#page [data-act="'+a+'"]')
 const room=()=>click('.joinOptions [data-act=write]')
 await p.goto(base+'/bookshop/#board/'+lang+'/duru-writing-7/2026-12-16')
 await p.evaluate(()=>localStorage.setItem('gaeddirang.private.writing.v1.keep','first draft'))
 for(let n=0;n<4;n++){
   await p.locator('.slots button').nth(n).click()
   const question=await p.locator('.tourQuestion').textContent()
   await room()
   assert.equal(await p.locator('.note h3').textContent(),question)
   await act('try')
   if(n===0){await act('readHere');assert.equal(await p.inputValue('#sample'),'first draft')}
   else{
    await p.fill('#sample','session '+n)
    if(n!==1)await act('saveHere')
   }
   await act('quit')
 }
 await p.locator('.slots button').nth(1).click()
 await room();await act('try')
 assert.equal(await p.inputValue('#sample'),'session 1')
 await act('write');await act('writingSession:2');await act('try')
 assert.equal(await p.inputValue('#sample'),'session 2')
 await p.reload();await p.locator('.slots button').nth(2).click();await room();await act('try');await act('readHere')
 assert.equal(await p.inputValue('#sample'),'session 2')
 await act('write');await act('another');await act('try');await act('readHere')
 assert.equal(await p.inputValue('#sample'),'first draft')
 const event=async slug=>{await p.goto(base+'/#home/'+lang+'/'+slug);await p.waitForSelector('.eventdetail')}
 await event('drama-writer-3')
 assert.match(await p.getAttribute('.reserve','href'),/8274321/)
 assert.doesNotMatch(await p.innerText('.eventMeta'),/신청 가능|受付中|Open/)
 await p.clock.setFixedTime(new Date('2026-12-20T05:00:00Z'))
 await event('year-end-book-2026')
 assert.equal(await p.locator('.reserve, .saveMeeting').count(),0)
 await p.goto(base+'/calendar/#home/'+lang+'/calendar')
 await act('cal:2026-12-19');await click('.cal-session')
 assert.equal(await p.locator('.reserve, .saveMeeting').count(),0)
 assert.match(await p.getAttribute('.tour-session','href'),/12-19$/)
 await act('pickDay:2026-12-26')
 await act('lang'+((['ko','ja','en'].indexOf(lang)+1)%3))
 // The December walk was only verified on Nov 27. A future date by
 // itself must not reinstate booking, even after switching language.
 assert.equal(await p.locator('.reserve').count(),0)
 assert.equal(await p.getAttribute('[data-act="pickDay:2026-12-26"]','aria-pressed'),'true')
 assert.match(await p.getAttribute('.tour-session','href'),/12-26$/)
 const pending=p.waitForEvent('download')
 await act('ics')
 const file=await pending
 const data=await require('node:fs/promises').readFile(await file.path(),'utf8')
 assert.match(data,/DTSTART:20261226T010000Z/)
 assert.doesNotMatch(data,/DTSTART:20261219/)
 // Repeat the same flow with a published invitation and verify its exact destination.
 await p.clock.setFixedTime(new Date('2027-01-02T01:00:00Z'))
 await event('walk-and-write-4')
 await act('pickDay:2027-01-26')
 await act('lang'+((['ko','ja','en'].indexOf(lang)+1)%3))
 assert.equal(await p.getAttribute('.reserve','href'),'https://booking.naver.com/booking/6/bizes/1609502/items/8346296?startDate=2027-01-26')
 assert.deepEqual(faults,[])
 await p.close()
 console.log('Verified',lang,width)
}
;(async()=>{
 const browser=await chromium.launch(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{})
 try{await Promise.all(['ko','ja','en'].map((l,i)=>run(browser,l,[320,390,1440][i])))}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
