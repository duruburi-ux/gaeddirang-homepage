let historyStack=[],returnFocus=null, shelf='books', visitDate=''
const $ui=q=>page.querySelector(q)
const stateOfPage=(trigger=document.activeElement)=>({mode:activeView,visitDate,scroll:$ui('.inside')?.scrollTop||0,act:trigger?.dataset.act,shelf})
// A language switch or schedule change can replace the opener while the dialog is open.
// Match within its original section: the header, hero and agenda share some actions.
function openerFor(view,trigger){
 if(front.contains(trigger)&&trigger.matches('button,a'))return trigger
 if(window.shopTour)return front.querySelector('[data-tour="info"]')||front.querySelector('#display')
 return front.querySelector('.ourdates [data-act="'+view+'"]')||
   front.querySelector('[data-act="'+view+'"]')||front.querySelector('[data-act="events"]')
}
function currentOpener(){
 if(returnFocus?.isConnected)return returnFocus
 const act=returnFocus?.dataset.act,tour=returnFocus?.dataset.tour
 if(tour)return front.querySelector('[data-tour="'+tour+'"]')
 const section=returnFocus?.closest('header,.ourdates,.tools,.connections,.welcome')
 const scope=section?.tagName==='HEADER'?'header':section?.classList[0]?'.'+section.classList[0]:''
 const button=scope&&act&&front.querySelector(scope+' [data-act="'+act+'"]')
 return button||(scope==='.ourdates'&&front.querySelector('.ourdates button'))||openerFor(act, null)
}
function restoreOpener(){
 const next=currentOpener()
 if(!next)return
 next.focus({preventScroll:true})
 const box=next.getBoundingClientRect()
 if(box.top<5||box.bottom>innerHeight-5)next.scrollIntoView({block:'center',behavior:'instant'})
}
function openView(id,{replace=false,focus=null,scroll=0,date,trigger=document.activeElement}={}){
 if(id==='events'&&!page.open)id=preferredTab()
 if(!page.open){
   returnFocus=openerFor(id,trigger)
   historyStack=[]
   if(/^book\d+$/.test(id))shelf='books'
 }else if(!replace && id!==activeView){
   const i=historyStack.findIndex(entry=>entry.mode===id)
   if(i>=0)historyStack.length=i
   else historyStack.push(stateOfPage(trigger))
 }
 const detail=/^event\d+$/.test(id)?catalog.events[Number(id.slice(5))]:null
 const pick=date??(page.open&&activeView==='calendar'?gdCalendar.selectedDay():replace&&id===activeView?visitDate:'')
 // Keep the calendar's selected day for presentation. Booking only varies by date for single visits.
 visitDate=detail?.sessions.length>1&&detail.sessions.some(s=>s.date===pick)?pick:''
 if(!visitDate&&detail?.feeBasis==='per_visit'&&detail.sessions.length>1){
   visitDate=chosenSession(Number(id.slice(5)),'')?.date||''
 }
 show(id)
 saveRoute()
 $ui('.inside').scrollTop=scroll
 const target=focus?$ui('[data-act="'+focus+'"]'):null
 if(target)target.focus({preventScroll:true})
 else if(id==='try')$ui('#sample').focus({preventScroll:true})
 else $ui('#dialogtitle').focus({preventScroll:true})
}
function previous(){
 const last=historyStack.pop()
 if(!last){page.close();return}
 shelf=last.shelf
 openView(last.mode,{replace:true,focus:last.act,scroll:last.scroll,date:last.visitDate})
}
// Escape from an agenda item returns to its row, just like the back arrow.
page.addEventListener('cancel',event=>{
 const parent=historyStack.at(-1)?.mode
 if(/^event\d+$/.test(activeView)&&(eventTabs.includes(parent)||parent==='calendar')){
   event.preventDefault()
   previous()
 }
})
page.addEventListener('close',()=>{
 if(page.open)return
 restoreOpener()
 returnFocus=null
 activeView='';page.replaceChildren();historyStack=[]
 saveRoute()
})
async function copyText(button){
 const value=button.dataset.text
 const msg=button.closest('.copyblock').querySelector('output')
 const ok=()=>{msg.textContent=l('복사했어요.','コピーしました。','Copied.')};
 try{await navigator.clipboard.writeText(value);ok()}catch{
   const text=button.closest('.copyblock').querySelector('.copyvalue')
   const selection=window.getSelection(),range=document.createRange()
   range.selectNodeContents(text);selection.removeAllRanges();selection.addRange(range)
   try{if(document.execCommand('copy')){selection.removeAllRanges();ok();return}}catch{}
   msg.textContent=l('선택된 내용을 직접 복사해 주세요.','選択した文字をコピーしてください。','Copy the selected text.')
 }
}
function moveBook(delta){
 const ids=listOf(shelf)
 const i=ids.indexOf(Number(activeView.slice(4)))
 if(i<0||ids.length<2)return
 openView('book'+ids[(i+delta+ids.length)%ids.length],{replace:true,focus:delta<0?'prev':'next'})
}
document.addEventListener('keydown',event=>{
 if(!page.open||!/^book\d+$/.test(activeView)||event.altKey||event.metaKey||event.ctrlKey)return
 if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
  event.preventDefault();moveBook(event.key==='ArrowLeft'?-1:1)
 }
})
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button[data-act]');if(!b)return
 const a=b.dataset.act
 if(a==='ics')return downloadCalendar(Number(activeView.slice(5)))
 if(a.startsWith('pickDay:'))return openView(activeView,{replace:true,focus:a,date:a.slice(8),scroll:stateOfPage().scroll})
 if(a.startsWith('cal:'))return onCalendar(a)
 if(a==='fair'||a==='local')return toggleSection(a==='fair')
 if(a==='vcf')return downloadContact()
 if(a==='take')return getTakeaway(b)
 if(/^mark\d+$/.test(a))return togglePick(Number(a.slice(4)))
 if(a.startsWith('lang')){
   const prev=page.open?stateOfPage():null
   lang=Number(a.slice(4));render();saveRoute()
   if(prev){
    openView(activeView,{replace:true,focus:a,scroll:prev.scroll})
   }else front.querySelector('[data-act="'+a+'"]').focus({preventScroll:true})
   return
 }
 if(a==='back')return previous()
 if(a==='quit')return page.close()
 if(a==='copy')return copyText(b)
 if(a==='prev'||a==='next')return moveBook(a==='prev'?-1:1)
 if(['saveHere','readHere','forgetHere'].includes(a))return manageDraft(a)
 if(a==='export')return exportWriting()
 if(a.startsWith('writingSession:')){
   chooseWritingSession(Number(a.split(':')[1]))
   return openView('write',{replace:true,focus:a})
 }
 if(a==='write'&&activeView==='event0'){
   const date=visitDate||nextSession(0)?.date
   chooseWritingSession(catalog.events[0].sessions.findIndex(s=>s.date===date))
 }
 if(a==='another'){
   nextGeneralPrompt()
   return openView('write',{replace:true,focus:a})
 }
 if(a==='eventList')return openView(preferredTab(),{trigger:b})
 if(a==='returnShelf')return openView(shelf)
 const sameTabs=page.open&&((caseIds.slice(1,4).includes(a)&&caseIds.slice(1,4).includes(activeView))||(isList(a)&&isList(activeView))||(eventTabs.includes(activeView)&&eventTabs.includes(a)))
 openView(a,{replace:sameTabs,focus:sameTabs?a:null,trigger:b})
})
page.addEventListener('click',e=>{
 if(e.target!==page)return
 const r=page.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)page.close()
})
