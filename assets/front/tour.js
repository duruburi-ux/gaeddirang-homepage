// The handoff's stops share the original homepage catalogue, dialogs and Seoul calendar.
// Input from the practice desk is kept only in its textarea, never in a route or profile.
window.shopTour=(()=>{
 const $=q=>front.querySelector(q)
 const zones=['shelf','gallery','board','desk']
 const zoneNames=()=>[l('책장','本棚','Books'),l('책과 활동','本と活動','Books & activities'),l('모임 안내','集まり','Programmes'),l('연습 노트','練習帳','Scratchpad')]
 const intro=()=>l('온라인 책방','オンライン書店','Online bookshop')
 const friendLabel=()=>l('열두 띠 친구','十二支の仲間','Zodiac friends')
 const duru='duru-writing-7'
 let reportDate='',workFilter='all',project='',returnToWork=null,seasonIndex=0
 function setSeason(wrap){
   wrap.querySelectorAll('[data-season]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.season)===seasonIndex)))
   wrap.querySelectorAll('.book34').forEach((b,i)=>b.hidden=i!==seasonIndex)
 }
 let zone='board',current=-1,chosenDay='',practice=0,revision=''
 const next=listingSession
 function order(){
  const rank=i=>eventState(i)==='past'?1:0
  return catalog.events.map((_,i)=>i).sort((a,b)=>{
   const x=next(a),y=next(b)
   return rank(a)-rank(b)||((x.date+x.start).localeCompare(y.date+y.start))*(rank(a)?-1:1)
  })
 }
 function selected(){
   const e=catalog.events[current],n=Math.max(e.sessions.findIndex(s=>s.date===chosenDay),0)
   return {i:current,e,n,s:e.sessions[n],isDuru:e.slug===duru}
 }
 function saveRoute(){
   const {e,s}=selected()
   let hash='#'+zone+'/'+languages[lang]
   if(zone==='board')hash+='/'+e.slug+'/'+s.date
   if(zone==='gallery'&&workGallery.current()!=='all'){
     hash+='/'+workGallery.current()
     if(project)hash+='/'+project+(reportDate?'/'+reportDate:'')
   }
   if(location.hash!==hash)history.replaceState(null,'',location.pathname+hash)
 }
 function enter(){
   const [spot,locale,slug,date,fromDate]=location.hash.slice(1).split('/')
   zone=zones.includes(spot)?spot:'board'
   lang=languages.indexOf(locale)
   if(lang<0)lang=0
   project=zone==='gallery'?workGallery.select(slug,date):''
   reportDate=workGallery.reportDay(project,fromDate)
   current=catalog.events.findIndex(e=>e.slug===slug)
   if(current<0)current=order()[0]
   chosenDay=catalog.events[current].sessions.find(s=>s.date===sharedSessionDate(slug,date))?.date||next(current).date
   if(page.open)page.close()
   document.querySelector('.workPhotoDialog[open]')?.close()
   render()
   if(zone==='board'&&slug)requestAnimationFrame(()=>$('#display')?.scrollIntoView({block:'start',behavior:'instant'}))
   if(zone==='gallery'){
     const display=$('#display')
     const origin=returnToWork
     document.fonts.ready.then(()=>{
       if(!display.isConnected)return
       const tile=!project&&origin&&display.querySelector(origin.showroom?`[data-showcase="${origin.id}"]`:`[data-work="${origin.id}"]`)
       if(tile){
         window.scrollBy({top:tile.getBoundingClientRect().top-origin.top,behavior:'instant'})
         tile.focus({preventScroll:true})
         returnToWork=null
       }else{
         display.scrollIntoView({block:'start',behavior:'instant'})
         display.focus({preventScroll:true})
       }
     })
   }
   saveRoute()
 }
 function render(){
   const scratch=$('#guest-note')?.value
   html.lang=languages[lang]
   const name=zoneNames()
   front.innerHTML=`<header class="tourBar">
    <a class="brand" href="/#home/${languages[lang]}" aria-label="${l('개띠랑 홈','ホーム','Home')}"><img src="/assets/images/brand/gd-universe-logo.png" alt="개띠랑"><span>${intro()}</span></a>
    <nav aria-label="${intro()}">${buttons('books',label('books'))}${buttons('calendar',calendarLabel())}${buttons('visit',label('visit'))}<a href="#gallery/${languages[lang]}">${workGallery.worksLabel()}</a><a class="playNav" href="/play/#${languages[lang]}">${l('책방 놀이터','本の遊び場','Playroom')}</a></nav>
    ${languageMenu()}</header>
    <main class="tour" id="main">
     <section class="stage" aria-label="${intro()}">
      <img class="art" src="/assets/front/shop.webp" width="1921" height="819" alt="" fetchpriority="high">
      ${zones.filter(key=>key!=='desk').map((key,n)=>`<button type="button" class="spot spot-${key}" data-zone="${key}" aria-controls="display"><span>0${n+1}</span>${name[n]}</button>`).join('')}
      <div id="walker" class="walker" aria-hidden="true"></div>
     </section>
     <div class="tourStrip"><button type="button" data-tour="friend">${icon('paw')}<span id="friend-label"></span><b>${friendLabel()}　›</b></button>
       <span class="walkHint"></span><div class="walkpad"></div>
       <a href="/#home/${languages[lang]}">${l('홈으로','ホームへ','Home')}　↗</a></div>
     <section id="display" tabindex="-1"></section>
     <div class="tourFoot">${buttons('visit',icontext('pin',label('visit')))}${buttons('contact',label('contact'))}<a href="/fair/#fair/${languages[lang]}">${l('도서전 책장','ブックフェア','Book fair')} ↗</a></div>
    </main>`
   paintFriend();showZone();tourWalk.mount()
   if(scratch&&zone==='desk')$('#guest-note').value=scratch
 }
 function paintFriend(){
   if(!$('#walker'))return
   const name=shopFriend.name()
   $('#walker').innerHTML=shopFriend.art()
   $('.walkHint').textContent=name?l('바닥을 누르거나 방향키로 걸어요. 가까운 곳은 Enter로 열어요.','床をタップ、または矢印キーで歩いて、Enterで近くの場所へ。','Tap the floor or walk with the arrow keys. Press Enter to visit the nearest stop.'):l('친구를 고르면 책방을 걸어 다닐 수 있어요.','仲間を選ぶと書店を歩けます。','Pick a friend to walk around the bookshop.')
   $('#friend-label').textContent=name?l('내 친구 · '+name+'띠',name+' と一緒',name+' companion'):l('혼자 둘러보는 중','ひとりで見学中','Exploring solo')
 }
 function showZone(focus){
   $('.stage').dataset.zone=zone;$('#walker').dataset.stop=zone
   front.querySelectorAll('[data-zone].spot').forEach(b=>{
    if(b.dataset.zone===zone)b.setAttribute('aria-current','location')
    else b.removeAttribute('aria-current')
   })
   $('#display').innerHTML=zone==='gallery'?workGallery.render(project,returnToWork?.showroom,workFilter,reportDate):zone==='shelf'?bookshelf():zone==='desk'?deskNote():board()
   if(zone==='gallery'){
     front.querySelectorAll('.seasonBooks').forEach(setSeason)
     if(returnToWork) $('.caseEntry[data-project="forest"] .coverShelf')?.querySelectorAll('button')[seasonIndex]?.classList.add('pickedEdition')
   }
   const galleryTitle=$('.caseTitle h2')||$('.folioNav [aria-current]')
   document.title=(galleryTitle?galleryTitle.textContent+' · '+zoneNames()[1]:intro())+' | Gaeddirang'
   if(focus){
     $('#display').focus({preventScroll:true})
     if(zone==='gallery')$('#display').scrollIntoView({block:'start',behavior:'instant'})
   }
   saveRoute()
 }
 function bookshelf(){
  const titles=['gaeddirang_baekbbang1','dasom_all_emotions_atlas','duru_anxiety_night_walk']
  return `<div class="stopHeading"><h1>${icontext('books',l('창가의 책장','窓辺の本棚','Window shelf'))}</h1>
   ${buttons('books',label('books')+' '+catalog.books.length+'　›','textLink')}</div>
   <div class="creatorLinks">${catalog.people.map((p,i)=>buttons('author'+i,`<img src="${faces[i]}" alt="">${txt(p.name)} ›`)).join('')}</div>
   <div class="windowBooks">${titles.map(slug=>{
    const i=catalog.books.findIndex(b=>b.slug===slug)
    if(i<0)return ''
    const b=catalog.books[i]
    return buttons('book'+i,`<img src="${covers[i]}" alt=""><span><strong lang="ko">${b.title}</strong><small>${txt(b.by)}</small>
      <span>${txt(b.desc)}</span><b>${l('책 펼치기','本を開く','Open book')}　›</b></span>`,'shelfBook')
   }).join('')}</div>`
 }
 const practiceQuestion=()=>practice<0?sessionPrompt(selected()):txt(prompts[practice])
 function deskNote(){
  return `<div class="stopHeading"><h1>${icontext('pencil',zoneNames()[3])}</h1><span>${l('로그인 없이 · 저장 안 됨','ログイン不要・保存なし','No sign-in · Not saved')}</span></div>
   <div class="tourDesk">
    <section class="pad">
     <label for="guest-note">${practiceQuestion()}</label>
     <p id="guest-info">${l('연습 글은 저장하거나 전송하지 않아요. 다른 자리로 옮기거나 새로 고침하면 사라져요.','文章は保存、送信されません。移動や再読み込みで消えます。','These notes are never saved or sent. Moving to another spot or reloading clears them.')}</p>
     <textarea id="guest-note" rows="5" maxlength="1500" autocomplete="off" spellcheck="false" autocorrect="off" aria-describedby="guest-info"></textarea>
     <div>${action('prompt',l('다른 질문','次の問い','Next prompt')+'　›')}${action('erase',l('연습 글 지우기','文章を消す','Clear note'))}</div>
    </section>
    <aside class="tacked"><h2>${label('write')}</h2><p>${l('남기고 싶은 글은 개인 기록실에서 시작하세요. 직접 저장한 글은 같은 기기와 브라우저에서 불러올 수 있어요.','残したい文章は個人執筆室へ。保存した文章は同じ端末・ブラウザで開けます。','Start in your personal writing room to keep a draft. Reopen saved work in the same browser on this device.')}</p>
     <p>${l('연습 글은 옮겨지지 않아요.','練習帳の文章は移りません。','Your scratchpad stays separate.')}</p>
     ${buttons('write',l('개인 기록실 열기','個人執筆室へ','Personal writing room')+'　›','key green')}
     ${location.hostname==='gaeddirang.com'?'':`<p class="demoNote">${l('미리보기와 운영 사이트는 저장 공간이 달라요.','プレビューは本サイトとは別の保存先です。','This preview has separate storage.')}</p>${external('https://gaeddirang.com/#home/'+languages[lang]+'/write',l('운영 기록실 열기','本サイトの執筆室','Live writing room')+' ↗','textLink')}`}
    </aside>
   </div>`
 }
 const action=(key,caption,cls='textLink')=>`<button type="button" class="${cls}" data-tour="${key}">${caption}</button>`
 function revisionKey(){return catalog.events.map((_,i)=>eventState(i)+next(i).date).join()+'|'+seoulDay()}
 function board(){
   revision=revisionKey()
   function group65(state){
     const ids=orderedEvents(state)
     if(!ids.length)return ''
     const label=eventTabName(state)+' · '+ids.length
     const rows=ids.map(i=>{
       const e=catalog.events[i],s=next(i)
       return `<button type="button" class="sessionRow" data-event="${i}" aria-pressed="${i===current}">
        <time datetime="${s.date}">${s.date.slice(5).replace('-','.')}<small>${s.start}</small></time>
        <span><b>${txt(e.title)}</b><small>${slotLabel(e,s)} · ${txt(s.place)}</small></span><i aria-hidden="true">›</i></button>`
     }).join('')
     return state==='past'?`<details ${ids.includes(current)?'open':''}><summary>${label}</summary>${rows}</details>`:`<h3>${label}</h3>${rows}`
   }
   return `<div class="stopHeading"><h1>${icontext('cal',zoneNames()[2])}</h1>
    ${buttons('eventList',l('전체 모임','集まり一覧','All events')+'　›','textLink')}</div>
    <div class="tourBoard board65">
     <div id="sessionPanel" aria-live="polite" tabindex="-1">${sessionPanel()}</div>
     <div class="tourList" role="group" aria-label="${meetingLabel()}">
       ${['events','running','upcoming','past'].map(group65).join('')}
       ${buttons('calendar',calendarLabel()+'　›','textLink')}
     </div>
    </div>`
 }
 function sessionPanel(){
   const {i,e,n,s,isDuru}=selected()
   const state=eventState(i)
   return `<article class="tacked">
    <div class="tourOverline"><span>${eventTabName(state)}</span> ${txt(e.host)}</div>
    <h2>${txt(e.title)}</h2>
    <div class="slots" role="group" aria-label="${l('회차 선택','日程を選ぶ','Choose a session')}">${e.sessions.length>1?e.sessions.map((x,k)=>`<button type="button" data-day="${x.date}" aria-pressed="${k===n}" title="${dateShort(x.date)}">${e.feeBasis==='per_visit'?dateShort(x.date):slotLabel(e,x)}</button>`).join(''):''}</div>
    <div class="facts65">
      <div class="sessionTime"><time datetime="${s.date}">${dateShort(s.date)}</time> · ${dateTime(s)} KST</div>
      <div class="sessionFacts">${txt(s.place)} · ${feeText(i)}</div>
    </div>
    <small>${e.feeBasis==='full_series'&&n===e.sessions.length-1&&seoulStamp()<s.date+'T'+s.start?l('마지막 회차 예정','最終回の予定','Upcoming final session'):sessionTiming(s)}</small>
    ${isDuru?`<strong class="tourStep">${writingStepNames()[n]}</strong>`:''}
    <p class="tourQuestion">${isDuru?txt(duruPrompts[n]):txt(e.intro)}</p><div class="programmeAbout"><h3>${l('함께 하는 일','当日の活動','What we’ll do')}</h3><p>${txt(e.detail)}</p></div>
    <div class="joinOptions">
     ${isDuru?buttons('write',l('이 질문으로 쓰기','この問いで書く','Write with this prompt'),'key green'):''}
     ${action('info',eventState(i)==='events'?l('모임 상세·신청 안내','詳細・参加申込','Programme & booking'):l('모임 상세 안내','集まりの詳細','Programme details')+'　›',isDuru?'textLink':'key green')}
    </div>
    <small>${eventState(i)==='past'?l('종료된 모임의 기록입니다.','終了した集まりの記録です。','This programme has ended.'):eventState(i)==='running'?l('이미 시작한 모임입니다. 회차 표시는 추가 모집을 뜻하지 않아요.','すでに始まった会です。日程の表示は追加募集の案内ではありません。','This programme has started. Session dates do not indicate open places.'):l('날짜를 선택해도 예약되지 않아요. 접수 여부는 모임 상세에서 확인해 주세요.','日付を選ぶだけでは予約されません。受付状況は詳細でご確認ください。','Selecting a date does not book a place. See programme details for registration information.')}</small>
   </article>`
 }
 function choose(i,day,selector){
  current=i;chosenDay=day
  $('#display').innerHTML=board()
  const anchor=selector.startsWith('[data-event')?$('#sessionPanel'):$(selector)
  anchor?.focus({preventScroll:true})
  anchor?.scrollIntoView({inline:'nearest',block:anchor.id==='sessionPanel'?'start':'nearest',behavior:'instant'})
  saveRoute()
 }
 function refresh(){
   if(zone!=='board'||revisionKey()===revision)return
   $('#display').innerHTML=board()
 }
 front.addEventListener('click',e=>{
   const filter=e.target.closest('[data-filter-work]')
   if(filter){
     if(filter.getAttribute('aria-pressed')==='true')return
     workFilter=filter.dataset.filterWork
     const top=filter.closest('.workFilters').getBoundingClientRect().top
     filter.closest('.showroom').outerHTML=workGallery.showroom(workFilter)
     front.querySelectorAll('.seasonBooks').forEach(setSeason)
     const active=$('.workFilters [aria-pressed=true]')
     window.scrollBy({top:$('.workFilters').getBoundingClientRect().top-top,behavior:'instant'})
     active.focus({preventScroll:true})
     return
   }
   const season=e.target.closest('[data-season]')
   if(season){
     seasonIndex=Number(season.dataset.season)
     setSeason(season.closest('.seasonBooks'))
     return
   }
   const link=e.target.closest('a[data-work],a[data-showcase],a[data-works],.workReturn')
   if(link&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
     if(link.dataset.work||link.dataset.showcase)returnToWork={showroom:!!link.dataset.showcase,id:link.dataset.work||link.dataset.showcase,top:link.getBoundingClientRect().top}
     if(link.dataset.works)returnToWork=null
     return
   }
   const b=e.target.closest('button')
   if(!b)return
   const d=b.dataset
   if(d.act==='write'&&b.closest('.joinOptions')&&selected().isDuru)chooseWritingSession(selected().n)
   if(d.caseImage!=null)return workGallery.enlarge(b)
   if(d.zone){
     if(zone===d.zone&&zone!=='gallery')return
     project='';returnToWork=null
     zone=d.zone;showZone(true)
   }else if(d.event!=null){
     const i=Number(d.event)
     choose(i,current===i?chosenDay:next(i).date,'[data-event="'+i+'"]')
   }else if(d.day)choose(current,d.day,'[data-day="'+d.day+'"]')
   else if(d.tour==='info')openView('event'+current,{date:chosenDay,trigger:b})
   else if(d.tour==='friend')shopFriend.open()
   else if(d.tour==='practice'){
     practice=-1;zone='desk';showZone(true)
     $('#guest-note').focus()
   }
   else if(d.tour==='erase'){$('#guest-note').value='';$('#guest-note').focus()}
   else if(d.tour==='prompt'){
     practice=(practice+1)%prompts.length
     $('.pad label').textContent=practiceQuestion();$('#guest-note').focus()
   }
 })
 function wipePractice(){if($('#guest-note'))$('#guest-note').value=''}
 page.addEventListener('click',ev=>{
   const link=ev.target.closest('a.tour-session')
   if(link&&link.hash===location.hash&&!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey){
     ev.preventDefault()
     page.close()
     $('[data-tour="info"]')?.focus()
   }
 })
 window.addEventListener('pagehide',wipePractice)
 window.addEventListener('pageshow',e=>{if(e.persisted)wipePractice()})
 document.addEventListener('friendchange',paintFriend)
 return {enter,render,saveRoute,refresh}
})()
