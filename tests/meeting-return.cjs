// Run node tests/meeting-return.cjs against a local website on port 8968.
// No external navigation or submissions. Set SHOTS to a directory for review PNGs.
const { chromium }=require('playwright')
const assert=require('node:assert/strict')
const { existsSync }=require('node:fs')
const base='http://127.0.0.1:8968/'
const langs=['ko','ja','en']
async function check(browser,width,lang){
 const p=await browser.newPage({viewport:{width,height:width>600?1000:844},isMobile:width<600,hasTouch:width<600,reducedMotion:'reduce'})
 const faults=[]
 p.setDefaultTimeout(12000)
 p.on('pageerror',e=>faults.push(e.message))
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(base)?r.continue():r.abort())
 const fixed=stamp=>p.clock.setFixedTime(new Date('2027-01-'+stamp+':00+09:00'))
 const click=selector=>p.locator(selector).click()
 const act=name=>click('#page [data-act="'+name+'"]')
 const back=()=>p.keyboard.press('Escape')
 const focused=async selector=>{
   await p.waitForFunction(s=>document.activeElement.matches(s),selector)
   assert.ok(await p.locator(selector).evaluate(x=>x.getBoundingClientRect().top>=0&&x.getBoundingClientRect().bottom<=innerHeight),selector)
 }
 const shot=async(name,selector)=>{
   const scroll=await p.evaluate(()=>[document.documentElement,...document.querySelectorAll('.activityTables,.ourdates,.studioStories,header,.welcome,.caseTitle,#page[open],#page[open] .inside,.eventdetail,.dayChoice,.diahead')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.className||el.nodeName))
   assert.deepEqual(scroll,[],name+' has overflow: '+scroll)
   if(!process.env.SHOTS)return
   const path=process.env.SHOTS+'/'+name+'-'+lang+'-'+width+'.png'
   await p.mouse.move(1,1)
   if(selector)await p.locator(selector).screenshot({path})
   else await p.screenshot({path})
 }
 try{
   await fixed('02T18:28')
   const home=base+'#home/'+lang
   await p.goto(home)
   await p.evaluate(()=>Promise.all([document.fonts.ready,...Array.from(document.images,img=>{img.loading='eager';return img.decode()})]))
   await shot('home')
   await shot('agenda','.activityTables')
   await click('.ourbooks [data-act=printed]')
   assert.equal(await p.locator('#page .shelfpage .pickable').count(),11)
   await back()
   await focused('.ourbooks [data-act=printed]')
   const card='.ourdates [data-act=event9]'
   await click(card)
   await act('pickDay:2027-01-21')
   await shot('walk')
   await click('.dates65 summary')
   await fixed('02T18:29')
   await p.evaluate(()=>refreshTimes())
   assert(await p.locator('.dates65').evaluate(e=>e.open))
   await fixed('06T10:01')
   await p.evaluate(()=>refreshTimes())
   assert(await p.locator('.dates65').evaluate(e=>e.open))
   await back()
   await focused(card)
   await click(card)
   await act('lang'+((langs.indexOf(lang)+1)%3))
   await act('quit')
   await focused(card)
   await fixed('02T18:28')
   await p.goto(home+'/events')
   await click('#page [data-act=event9]')
   await back()
   await focused('#page [data-act=event9]')
   await act('calendar')
   await act('cal:2027-01-21')
   await click('#cal-agenda .cal-session')
   await back()
   await focused('#cal-agenda .cal-session')
   await act('quit')
   await click(card)
   await act('pickDay:2027-01-21')
   await click('.eventdetail .studioStory')
   await p.locator('[data-project=walk-and-write-3-review]').waitFor()
   await p.evaluate(()=>document.fonts.ready)
   await shot('report')
   await click('.reportSchedule')
   await p.locator('.eventdetail').waitFor()
   assert.equal(p.url(),home+'/walk-and-write-4/2027-01-21')
   assert.match(await p.getAttribute('.reserve','href'),/startDate=2027-01-21$/)
   await back()
   await focused(card)
   await click('.studioStories .bookStory')
   await click('.reportSchedule')
   await p.locator('.eventdetail').waitFor()
   assert.equal(p.url(),home+'/make-my-book-second-2027')
   await p.goto(base+'bookshop/#board/'+lang+'/drama-writer-3/2027-01-05')
   const info='[data-tour=info]'
   await click(info)
   await click('.tour-session')
   await focused(info)
   assert.equal(p.url(),base+'bookshop/#board/'+lang+'/drama-writer-3/2027-01-07')
   assert.deepEqual(faults,[])
   console.log('PASS',lang,width,'agenda, 11 books, refresh, escape, language, calendar, reviews, date return, board')
 }catch(e){
   console.error('FAIL',lang,width,p.url(),await p.evaluate(()=>document.activeElement.outerHTML.slice(0,130)),faults,e.message);process.exitCode=1
 }finally{await p.close()}
}
;(async()=>{
 const b=await chromium.launch(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{})
 try{for(const w of [390,320,1440])await Promise.all(langs.map(l=>check(b,w,l)))}
 finally{await b.close()}
})()
