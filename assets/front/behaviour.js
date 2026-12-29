let historyStack=[],returnFocus=null, shelf='books', visitDate=''
const $ui=q=>page.querySelector(q)
const stateOfPage=()=>({mode:activeView,visitDate,scroll:$ui('.inside')?.scrollTop||0,act:document.activeElement?.dataset.act,shelf})
function openView(id,{replace=false,focus=null,scroll=0,date}={}){
 if(id==='events'&&!page.open)id=preferredTab()
 if(!page.open){
   returnFocus=document.activeElement
   historyStack=[]
   if(/^book\d+$/.test(id))shelf='books'
 }else if(!replace && id!==activeView){
   const i=historyStack.findIndex(entry=>entry.mode===id)
   if(i>=0)historyStack.length=i
   else historyStack.push(stateOfPage())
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
page.addEventListener('close',()=>{
 if(page.open)return
 const next=returnFocus?.isConnected?returnFocus:front.querySelector('[data-act="lang'+lang+'"]')
 next?.focus({preventScroll:true})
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
   const prev=page.open?stateOfPage():null, focus=returnFocus?.dataset.act
   lang=Number(a.slice(4));render();saveRoute()
   if(prev){
    returnFocus=front.querySelector('[data-act="'+focus+'"]')||front.querySelector('[data-act="lang'+lang+'"]')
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
 if(a==='eventList')return openView(preferredTab())
 if(a==='returnShelf')return openView(shelf)
 const sameTabs=page.open&&((caseIds.slice(1,4).includes(a)&&caseIds.slice(1,4).includes(activeView))||(isList(a)&&isList(activeView))||(eventTabs.includes(activeView)&&eventTabs.includes(a)))
 openView(a,{replace:sameTabs,focus:sameTabs?a:null})
})
page.addEventListener('click',e=>{
 if(e.target!==page)return
 const r=page.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)page.close()
})
