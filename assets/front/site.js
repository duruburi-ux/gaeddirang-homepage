const publisherIG='https://www.instagram.com/gaeddirangverse/'
const writingRoom='https://duru-writing-room.duruburi.chatgpt.site/'
const dmLabel=()=>l('책공방 DM 문의','書店にDM','Message the shop')
const bookingLabel=()=>l('네이버 예약 · 한국어','NAVER予約・韓国語','Book on Naver · Korean')
const external=(url,text,style='')=>`<a class="${style}" href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`
function priceLabel(b){
 const amount=b.slug==='moongori'?17000:GaeddirangContent.catalog.find(item=>item.slug===b.slug)?.price
 if(!amount)return ''
 return lang===0?amount.toLocaleString('ko-KR')+'원':'₩'+amount.toLocaleString('en-US')
}
function buyLink(b){
 const order=l('주문하기','注文する（韓国語）','Order in Korean')
 const from=window.shopTour?'tour':isFair?'fair':'home'
 return `<a class="key buy" href="/store.html?book=${encodeURIComponent(b.slug)}&amp;mode=order&amp;lang=${languages[lang]}&amp;from=${from}#library">${order}　›</a>`
}
function contactLinks(id,fair){
 const subject=id==null?'':'?subject='+encodeURIComponent(l('출판 문의','出版のお問い合わせ','Publishing enquiry')+' · '+catalog.books[id].title)
 return `<div class="mailActions">${external('mailto:'+contactEmail+subject,l('이메일 쓰기','メールを書く','Write an email')+' ↗','touch')}
 ${fair?external(publisherIG,'Instagram ↗','touch'):external(catalog.visit.dm,dmLabel()+' ↗','touch')}</div>`
}
function originalRoom(){
 return `<div class="originalRoom">${external(writingRoom,l('기존 개인 기록실 열기 · 한국어','以前の個人執筆室へ（韓国語）','Original writing room · Korean')+' ↗','touch')}
 <p>${l('기존 기록실에서 쓴 원고는 글을 썼던 기기와 브라우저에서 이 링크로 열어 주세요. 두 기록실의 글은 서로 옮겨지지 않아요.','以前の原稿は、書いた時と同じ端末・ブラウザで上のリンクから開いてください。二つの執筆室の原稿は同期されません。','For drafts from the original room, follow this link on the same device and browser you used to write. The two rooms store drafts separately.')}</p></div>`
}
function siteFooter(){
 const links=[
  ['library','온라인 서점','オンライン書店','Shop'],
  ['cart','장바구니','カート','Cart'],
  ['login','로그인','ログイン','Sign in'],
  ['projects','프로젝트','プロジェクト','Projects'],
  ['institutions','학교·기관 의뢰','学校・団体のご依頼','Schools & groups'],
  ['finder','기록 도구 추천','ツール診断','Find a card deck'],
  ['game','게임','ゲーム','Game'],
  ['gaedditv','개띠랑TV','Gaeddirang TV','Gaeddirang TV']
 ]
 return `<footer class="imprint">
 <div class="connections">
 ${buttons('calendar',calendarLabel())}${buttons('pastFairs',pastFairTitle())}<a href="/bookshop/#gallery/${languages[lang]}">${workGallery.worksLabel()}</a>
 ${buttons('visit',label('visit'))}${buttons('contact',label('contact'))}
 <a href="mailto:${contactEmail}">${contactEmail}</a></div>
 <details><summary>${l('온라인 서점 · 프로젝트 · 사업자 정보','オンライン書店・プロジェクト・事業者情報（韓国語）','Shop, projects & business details · Korean')}</summary>
 <div class="moreLinks">${links.map(([key,...name])=>'<a href="/store.html#'+key+'">'+txt(name)+'</a>').join('')}</div>
 <p lang="ko">개띠랑 · 대표 이진이 · 사업자등록번호 663-05-02444 · 통신판매업 신고번호 제2026-화성동탄-3131호<br>
 경기도 화성시 동탄구 동탄대로5길 21, 라크몽 B동 2층 W241호 · 고객센터 010-3343-0936</p></details>
 <small>© Gaeddirang · Dongtan, Korea</small></footer>`
}
const directModes=[...caseIds,'pastFairs','author0','author1','author2','books','cards','printed','people','visit','contact','write','calendar',...eventTabs]
const aliases={library:'books',program:'events',programs:'events',authors:'people',publisher:'people',writing:'write',duru:'write',map:'visit'}
function saveRoute(){
 if(window.shopTour)return shopTour.saveRoute()
 const mode=page.open?activeView:''
 const id=/^book\d+$/.test(mode)?catalog.books[Number(mode.slice(4))].slug:
  /^event\d+$/.test(mode)?catalog.events[Number(mode.slice(5))].slug:
  mode==='try'?'write':directModes.includes(mode)?mode:''
 const hash='#'+(isFair?'fair':'home')+'/'+languages[lang]+(id?'/'+id:'')+(mode&&visitDate?'/'+visitDate:'')
 if(location.hash!==hash||location.search)history.replaceState(null,'',location.pathname+hash)
}
function route(){
 if(window.shopTour)return shopTour.enter()
 const path=location.pathname.split('/')[1]
 const [first,locale,slug,date]=location.hash.slice(1).split('/')
 const p=new URLSearchParams(location.search)
 // Keep existing public shop, checkout, sign-in and project URLs operational.
 if(['cart','login','projects','institutions','finder','moongori','game','gaedditv'].includes(first)||p.has('project')||p.has('book')){
  location.replace('/store.html'+location.search+location.hash)
  return
 }
 isFair=first==='fair'||(first!=='home'&&['fair','ja','en'].includes(path))
 const pref=languages.includes(locale)?locale:languages.includes(path)?path:
   isFair?navigator.language.split('-')[0]:'ko'
 lang=languages.includes(pref)?languages.indexOf(pref):2
 if(page.open)page.close()
 render()
 const target=p.get('program')||slug||first||(path==='calendar'?'calendar':'')
 const book=catalog.books.findIndex(b=>b.slug===target)
 const event=catalog.events.findIndex(e=>e.slug===target)
 if(book!==-1)openView('book'+book)
 else if(event!==-1)openView('event'+event,{date:sharedSessionDate(target,date)})
 else if(p.has('program'))openView('past')
 else if(directModes.includes(target))openView(target)
 else if(Object.hasOwn(aliases,target))openView(aliases[target])
}
route()
window.addEventListener('hashchange',route)
// Refresh expiring program and closure notices without changing a draft.
// Refresh only at midnight or a session boundary. Idle minutes must not
// discard a focused link, the user's scroll position, or an expanded schedule.
function scheduleRevision(){
 const now=seoulStamp()
 return now.slice(0,10)+'|'+catalog.events.flatMap(e=>e.sessions.map(s=>
   now<s.date+'T'+s.start?0:now<sessionEnd(s)?1:2)).join('')
}
let displayedRevision=scheduleRevision()
function refreshTimes(){
 if(document.hidden)return
 const revision=scheduleRevision()
 if(displayedRevision===revision)return
 displayedRevision=revision
 window.shopTour?.refresh()
 if(!isFair){
   const list=front.querySelector('.ourdates')
   if(list){
     const focused=list.contains(document.activeElement)?document.activeElement.dataset.act:null
     list.outerHTML=frontMeetings()
     if(focused)(front.querySelector('.ourdates [data-act="'+focused+'"]')||front.querySelector('.ourdates button'))?.focus({preventScroll:true})
   }
   const notice=front.querySelector('.closed')
   if(notice)notice.textContent=closureMessage()
 }
 if(page.open&&(eventTabs.includes(activeView)||/^event\d+$/.test(activeView)||['visit','calendar'].includes(activeView))){
   const previous=stateOfPage(),expanded=$ui('.dates65')?.open
   openView(activeView,{replace:true,focus:previous.act,scroll:previous.scroll})
   if(expanded&&$ui('.dates65')){
     $ui('.dates65').open=true
     $ui('.inside').scrollTop=previous.scroll
   }
 }
}
document.addEventListener('visibilitychange',refreshTimes)
setInterval(refreshTimes,30000)
