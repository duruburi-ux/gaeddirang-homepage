// Run with: node tests/online-tour.cjs (against an isolated copy on port 3000).
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {existsSync}=require('node:fs')
const origin=process.argv[2]||'http://127.0.0.1:3000/'
async function run(browser,width){
 const phone=width<600
 const context=await browser.newContext({viewport:{width,height:phone?844:900},hasTouch:phone,isMobile:phone,locale:'ko-KR',
  timezoneId:'America/New_York',reducedMotion:'reduce',serviceWorkers:'block'})
 const errors=[]
 await context.route('**/*',r=>{
  const req=r.request()
  if(req.method()==='GET'&&req.url().startsWith(origin))return r.continue()
  errors.push('Unexpected '+req.method()+' '+new URL(req.url()).hostname);return r.abort()
 })
 const p=await context.newPage()
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(5000)
 await p.clock.install({time:new Date('2026-12-15T10:35:00Z')})
 const click=async s=>p.locator(s).first().click()
 const show=a=>click('[data-tour="'+a+'"]')
 const checkWidth=async()=>{
  const box=await p.evaluate(()=>[document.documentElement,...document.querySelectorAll('header,.tacked,.pad,dialog[open],.inside,.leadPanel')].map(el=>el.scrollWidth-el.clientWidth))
  assert.ok(Math.max(...box)<2,JSON.stringify({width,url:p.url(),box}))
 }
 await p.goto(origin+'calendar/')
 await click('[data-act="cal:2026-12-23"]')
 await click('.cal-session')
 await click('.tour-session')
 await p.waitForSelector('.tourStep')
 assert.equal(await p.locator('.tourStep').innerText(),'이어 쓰기')
 await show('info')
 await click('.tour-session')
 assert.equal(await p.locator('#page').evaluate(el=>el.open),false)
 await p.goto(origin)
 await checkWidth()
 for(const [id,ids] of [[0,[0,4,11,3,9,6,8]],[1,[1,5,6,12,13,3,9]],[2,[2,7,8,14,15,3,9]]]){
   await click('.artists [data-act=author'+id+']')
   assert.deepEqual(await p.locator('.shelfpage .item').evaluateAll(nodes=>nodes.map(n=>Number(n.dataset.act.slice(4)))),ids)
   assert.equal(await p.locator('.creatorMeetings button').count(),[0,3,2][id])
   await click('#page [data-act=quit]')
 }
 await click('nav a[href*="#shelf/"]')
 await click('.spot-board')
 await p.waitForSelector('.tourBoard')
 assert.match(p.url(),/drama-writer-3\/2026-12-15/)
 await click('[data-event="0"]')
 const names=['이야기 꺼내기','이어 쓰기','다시 읽기','원고 모으기']
 const langs=['ko','ja','en']
 for(const [n,lang] of langs.entries()){
   await click('#front [data-act="lang'+n+'"]')
   assert.equal(await p.locator('html').getAttribute('lang'),lang)
   await checkWidth()
   assert.equal(await p.locator('.sessionRow').count(),6)
   const dates=await p.locator('.slots button').evaluateAll(items=>items.map(el=>el.dataset.day))
   for(const [j,date] of dates.entries()){
     await click('[data-day="'+date+'"]')
     if(n===0)assert.equal(await p.locator('.tourStep').textContent(),names[j])
     const q=await p.locator('.tourQuestion').textContent()
     if(j===0&&n===0)assert.equal(q,'아무도 읽지 않아도 남겨 두고 싶은 이야기가 있나요?')
     assert.equal(await p.locator('#leader, [data-tour="lead"], [data-lead], iframe').count(),0)
     assert.equal(await p.locator('.joinOptions [data-act="write"]').count(),1)
     if(j===0){
       await click('.joinOptions [data-act="write"]')
       assert.equal(await p.locator('#page').getAttribute('data-mode'),'write')
       await click('#page [data-act="quit"]')
     }
     await checkWidth()
   }
   await p.reload()
   assert.equal(await p.locator('[data-day][aria-pressed=true]').getAttribute('data-day'),dates[3])
   await show('info')
   assert.equal(await p.locator('#page').getAttribute('data-mode'),'event0')
   await checkWidth()
   await click('#page [data-act="quit"]')
   for(const key of ['shelf','gallery','desk','board']){
     await click('.spot-'+key);await checkWidth()
   }
   await show('friend');await checkWidth()
   assert.equal(await p.locator('input[name=friend-kind]').count(),12)
   await click('.friend-x')
   console.log(width,lang,'4 sessions, prompts, personal writing and room layout OK')
 }
 await click('#front [data-act="lang0"]')
 for(let i=0;i<6;i++){
   await click('[data-event="'+i+'"]')
   await checkWidth()
   assert.equal(await p.locator('[data-tour="lead"],#leader').count(),0)
   if(i!==0){
    const q=await p.locator('.tourQuestion').textContent()
    await show('practice')
    assert.equal(await p.locator('.pad label').textContent(),q)
    await click('.spot-board')
   }
 }
 await click('[data-event="3"]')
 await click('[data-day="2026-12-26"]')
 await show('info')
 assert.match(await p.locator('#page a.reserve').getAttribute('href'),/2026-12-26$/)
 await click('#page [data-act="quit"]')
 await click('.tourBar [data-act="visit"]')
 assert.equal(await p.locator('a.map').getAttribute('href'),'https://map.naver.com/p/entry/place/2052456243')
 await click('#page [data-act="quit"]')
 await click('.spot-gallery')
 await click('[data-works=all]')
 assert.equal(await p.locator('[data-collection]').count(),5)
 await click('[data-works=schools]')
 assert.equal(await p.locator('[data-collection=schools] .caseEntry dl dt').count(),2)
 await click('[data-works=joint]')
 assert.equal(await p.locator('[data-collection=joint] .caseEntry').count(),3)
 await click('[data-works=design]')
 assert.equal(await p.locator('.folio,.pressGrid button').count(),11)
 await click('.folio [data-act=book2]')
 assert.match(await p.locator('#page .workCredit').innerText(),/디자인|デザイン|design/i)
 await click('#page [data-act="quit"]')
 await click('[data-works=press]')
 assert.equal(await p.locator('.pressGrid button').count(),16)
 await click('[data-works=all]')
 await click('.folio [data-act=book10]')
 assert.equal(await p.locator('#page').getAttribute('data-mode'),'book10')
 await click('#page [data-act=quit]')
 await click('.spot-desk')
 await p.fill('#guest-note','Temporary note')
 await click('.spot-shelf')
 await click('.spot-desk')
 assert.equal(await p.locator('#guest-note').inputValue(),'')
 assert.equal(await p.evaluate(()=>Object.values(localStorage).join().includes('Temporary note')),false)
 assert.deepEqual(errors,[])
 await context.close()
}
;(async()=>{
 const browser=await chromium.launch(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{})
 try{await Promise.all([320,390,1440].map(w=>run(browser,w)))}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
