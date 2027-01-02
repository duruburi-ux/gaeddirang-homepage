// All day/time comparisons use Seoul time, including on phones at overseas fairs.
const seoulStamp=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,16)
const seoulDay=()=>seoulStamp().slice(0,10)
function shopHours(long=false,day=seoulDay()){
 const next=day>='2027-01-01'
 const regular=next?l('화–토 13:00–20:00 · 일 11:00–18:00','火〜土 13:00–20:00・日 11:00–18:00','Tue–Sat 13:00–20:00 · Sun 11:00–18:00'):l('화–일 13:00–20:00','火〜日 13:00–20:00','Tue–Sun 13:00–20:00')
 return regular+(long?l(' · 월요일 휴무','・月曜定休',' · Closed Mondays'):'')
}
const eventTabs=['events','upcoming','running','past']
const calendarLabel=()=>l('모임 달력','カレンダー','Calendar')
const eventTabName=id=>({
 events:l('모집 안내','募集案内','Booking info'),upcoming:l('예정','開催予定','Upcoming'),
 running:l('진행 중','開催中','Ongoing'),past:l('지난 프로그램','過去の会','Past')
})[id]
const programSource=i=>GaeddirangContent.programs.find(p=>p.slug===catalog.events[i].slug)
const sessionEnd=s=>s.date+'T'+(s.end||'23:59')
const dateShort=date=>new Date(date+'T00:00:00Z').toLocaleDateString(['ko-KR','ja-JP','en-GB'][lang],{month:'short',day:'numeric',weekday:'short',timeZone:'UTC'})
function closureMessage(long=false){
 const [first,last]=catalog.visit.closed
 if(seoulDay()>last)return ''
 const a=first.slice(5).replace('-','.'),b=last.slice(-2)
 return long?l('12월 17·18일은 쉬고 19일 오후 1시에 다시 열어요.','12月17・18日は臨時休業です。19日の13時に営業を再開します。','Closed 17–18 December. We reopen at 1 pm on 19 December.'):
  l(a+'–'+b+' 임시 휴무','12/17・18 臨時休業','Closed 17–18 Dec')
}
function nextSession(i,now=seoulStamp()){
 return catalog.events[i].sessions.find(s=>sessionEnd(s)>now)
}
function eventState(i,now=seoulStamp()){
 const e=catalog.events[i],p=programSource(i),next=nextSession(i,now)
 if(!next)return 'past'
 const started=now>=e.sessions[0].date+'T'+e.sessions[0].start
 if(started&&(e.feeBasis==='full_series'||now>=e.sessions.at(-1).date+'T'+e.sessions.at(-1).start))return 'running'
 // A published invitation is distinct from freshly verified availability.
 const day=now.slice(0,10)
 if(p?.is_open!==true||p.schedule_needs_confirmation||p.registration_end&&p.registration_end<day||p.registration_start&&p.registration_start>day)return 'upcoming'
 if(p.registration_verified_on<=day&&p.registration_verified_until>=day)return 'events'
 if(p.recruitment_announced_on&&p.recruitment_announced_on<=day)return 'events'
 return 'upcoming'
}
// Per-visit programmes offer the next date that has not started yet.
function listingSession(i,now=seoulStamp()){
 const e=catalog.events[i]
 return (e.feeBasis==='per_visit'?chosenSession(i,'',now):nextSession(i,now))||e.sessions.at(-1)
}
function orderedEvents(state){
 const list=catalog.events.map((_,i)=>i).filter(i=>eventState(i)===state)
 const date=i=>listingSession(i).date
 return list.sort((a,b)=>date(a).localeCompare(date(b))*(state==='past'?-1:1))
}
const preferredTab=()=>eventTabs.find(t=>orderedEvents(t).length)||'upcoming'
function dateTime(s){return [s.start,s.end].filter(Boolean).join('–')}
const feeText=i=>{
 const e=catalog.events[i],n=e.sessions.length
 return (e.feeBasis==='full_series'?l(n+'회 전체', '全'+n+'回',n+' sessions'):l('1회','1回','Per visit'))+' · '+money(e)
}
// A session's clock is independent of the programme's recruitment notice.
function sessionTiming(s,now=seoulStamp()){
 if(now>=sessionEnd(s))return l('종료된 회차','終了した回','Session ended')
 if(now<s.date+'T'+s.start)return l('예정 회차','開催予定の回','Upcoming session')
 return s.end?l('진행 중인 회차','開催中の回','Session in progress'):l('시작 시간 지남','開始時刻を過ぎました','Start time passed')
}
function sharedSessionDate(slug,date){
 return slug==='drama-writer-3'&&date==='2027-01-05'?'2027-01-07':date
}
function slotLabel(e,s){
 if(e.sessions.length===1)return l('하루 모임','単発','One day')
 if(e.feeBasis==='per_visit')return l('하루 선택','1日選択','Pick a day')
 const n=e.sessions.indexOf(s)+1
 return l(n+'회차','第'+n+'回',n+' / '+e.sessions.length)
}
function frontMeetings(){
 const headline=l('책공방 모임','工房の集まり','Events')
 const row=i=>{
  const e=catalog.events[i],s=listingSession(i),dow=new Date(s.date+'T00:00:00Z').getUTCDay()
  const day=l('일월화수목금토'[dow],'日月火水木金土'[dow],['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][dow])
  const mixed=e.sessions.some(v=>v.place[0]!==s.place[0])
  const shortPlace=mixed&&eventState(i)!=='running'?l('온라인 + 책공방','オンライン＋工房','Online + workshop'):txt(s.place)
  const sequence=e.feeBasis==='full_series'?l((e.sessions.indexOf(s)+1)+'회차','第'+(e.sessions.indexOf(s)+1)+'回','Session '+(e.sessions.indexOf(s)+1)):e.sessions.length>1?l('하루 선택','1日選択','Pick a date'):''
  const price=eventState(i)==='running'?sessionTiming(s):e.sessions.length>1?feeText(i):money(e)
  const start=s.date.slice(5).replace('-','.')
  const facts=[sequence,shortPlace,price].filter(Boolean).map(t=>'<span>'+t+'</span>').join('')
  return buttons('event'+i,`<time datetime="${s.date}">${start} <i>${day}</i><small>${s.start}</small></time>
   <b>${txt(e.title)}<span class="eventSummary">${txt(e.intro)}</span><small class="rowFacts">${facts}</small></b>
   <span aria-hidden="true">›</span>`,'eventline')
 }
 const groups=['events','running','upcoming'].map(state=>{
  const ids=orderedEvents(state)
  if(!ids.length)return ''
  const note=state==='running'?'<p class="eventGroupNote">'+l('참여자를 위한 회차 안내입니다.','参加者向けの日程です。','Session dates for current participants.')+'</p>':state==='events'?'<p class="eventGroupNote">'+l('한국 시간 기준입니다. 남은 자리와 접수 여부는 네이버 예약에서 확인해 주세요.','韓国時間で表示しています。空席と受付状況はNAVER予約でご確認ください。','Times are in Korea Standard Time. Check Naver for availability.')+'</p>':''
  return `<div class="eventGroup" data-event-group="${state}"><h3>${eventTabName(state)} <span>${ids.length}</span></h3>${note}${ids.map(row).join('')}</div>`
 }).join('')
 return `<section class="ourdates">
  <div class="sectionhead"><h2>${icontext('cal',headline)}</h2>
   <div class="agendaLinks">${buttons('calendar',l('달력 보기','カレンダー','Calendar'),'calLink')}${buttons('events',l('전체 일정','一覧','All events')+' →')}</div></div>
  ${groups||buttons('past',l('새 일정이 정해지면 여기에 알려드릴게요. 지난 프로그램 보기 →','新しい日程は決まり次第お知らせします。過去の会を見る →','More dates to come. Browse past events →'),'emptyEvents')}
 </section>`
}
function eventsList(act){
 const visible=['events','running','upcoming','past'].filter(id=>id==='past'||orderedEvents(id).length||id===act)
 const ids=orderedEvents(act)
 const rows=ids.map(i=>{
  const e=catalog.events[i],s=listingSession(i)
  const places=[...new Set(e.sessions.map(x=>txt(x.place)))]
  const place=act==='running'?txt(s.place):places.join(' + ')
  const cta=act==='events'?l('신청 안내','申込案内','Booking info'):act==='past'?l('기록 보기','記録','Archive'):l('상세 보기','詳細','Details')
  return go('event'+i,`<span class="when65"><time datetime="${s.date}">${s.date.slice(5).replace('-','.')}</time>${slotLabel(e,s)}</span>
   <span class="what65"><strong>${txt(e.title)}</strong><span>${dateTime(s)} · ${place}</span>
   <span class="cost65"><b>${act==='running'?sessionTiming(s):feeText(i)}</b><em>${cta} ›</em></span></span>`,'eventitem listing65')
 }).join('')
 const previous=act==='past'?catalog.past.map((t,i)=>`<p class="old">${txt(t)}${i===0?l(' · 12월 6일·9일',' · 12月6日・9日',' · 6 & 9 Dec'):''}${lang?'<small lang="ko">'+t[0]+'</small>':''}</p>`).join(''):''
 const none=l('현재 모집 안내 중인 모임이 없어요.','現在、受付を確認できた会はありません。','No events are currently confirmed open.')
 const notice=act==='events'?l('신청 가능 여부와 잔여석은 네이버 예약에서 확인해 주세요.','募集案内中の集まりです。受付状況・空席はNAVER予約でご確認ください。','Check Naver for availability before booking.'):
  act==='upcoming'?l('예정된 일정입니다. 접수 여부는 책공방에 문의해 주세요.','開催予定です。受付状況は工房にお問い合わせください。','These events are scheduled. Ask the workshop about registration.'):
  act==='running'?l('다음 회차 안내입니다. 추가 모집은 확인되지 않았습니다.','次回の日程です。追加募集は未確認です。','Next sessions only. Late registration is unconfirmed.'):''
 return `<div class="scheduleTools"><b>${l('한국 시간','韓国時間','Korea time')} · KST</b>${go('calendar',icontext('cal',calendarLabel()),'calLink')}</div>
  ${tabs(visible.map(t=>[t,eventTabName(t)]),act)}
  ${!rows&&!previous?'<p class="emptyEvents">'+(act==='events'?none:l('새 일정이 정해지면 알려드릴게요.','次回の日程は決まり次第お知らせします。','We’ll post new dates here.'))+'</p>':''}
  ${rows&&notice?'<p class="listNote65">'+notice+'</p>':''}
  ${act==='past'?`<a class="touch" href="/bookshop/#gallery/${languages[lang]}/programs">${l('사진과 모임 후기 보기','写真と開催レポート','Photos and reports')} →</a>`:''}
  ${rows}${previous}
  ${act!=='past'?'<div class="shopInfo">'+external(catalog.visit.dm,dmLabel(),'touch')+(act==='events'&&rows?external(catalog.visit.booking,bookingLabel(),'touch'):'')+'</div>':''}`
}
function eventDetail(i){
 const e=catalog.events[i],p=programSource(i),state=eventState(i)
 const last=state==='past',ongoing=state==='running'
 const next=displaySession(i,visitDate)
 const presentDate=visitDate||next?.date
 const boardHash='#board/'+languages[lang]+'/'+e.slug+'/'+presentDate
 const onBoard=window.shopTour&&window.location.hash===boardHash
 const pickOne=e.feeBasis==='per_visit'&&e.sessions.length>1
 const pickedStarted=e.feeBasis==='per_visit'&&next&&next.date+'T'+next.start<=seoulStamp()
 const pickedEnded=pickedStarted&&sessionEnd(next)<=seoulStamp()
 const allowLate=ongoing&&p?.late_join===true&&p.registration_verified_until>=seoulDay()&&e.feeBasis==='full_series'&&e.sessions.some(s=>s.date+'T'+s.start>seoulStamp())
 const dates=pickOne&&!last?'<div class="dayChoice" role="group" aria-labelledby="pick-day"><b id="pick-day">'+l('참여할 날짜','参加日','Choose a date')+' · '+next.date.slice(0,4)+'</b>'+
   e.sessions.map(s=>'<button class="key '+(s===next?'green':'')+'" type="button" data-act="pickDay:'+s.date+'" aria-pressed="'+(s===next)+'" '+(s.date+'T'+s.start<=seoulStamp()?'disabled':'')+'>'+dateShort(s.date)+'</button>').join('')+'</div>':''
 const day=seoulDay()
 const closed=p?.is_open!==true||p?.schedule_needs_confirmation||p?.registration_end&&p.registration_end<day||p?.registration_start&&p.registration_start>day
 let href=closed||state==='upcoming'?'':p?.apply_url
 if(e.feeBasis==='per_visit'&&next&&href)href=href.replace(/startDate=[\d-]+/,'startDate='+next.date)
 if(last||pickedStarted||(ongoing&&!allowLate))href=''
 const dayRows=e.sessions.map((s,n)=>`<li class="${sessionEnd(s)<=seoulStamp()?'finished':''}">
   <span>${e.feeBasis==='full_series'?'<b>'+String(n+1).padStart(2,'0')+'</b>':''}<time datetime="${s.date}T${s.start}:00+09:00">${dateShort(s.date)}</time></span>
   <span>${dateTime(s)}</span><span>${txt(s.place)}</span></li>`).join('')
 const status=last?l('종료된 모임입니다.','この会は終了しました。','This event has ended.'):
  pickedEnded?l('선택한 회차는 끝났어요. 다른 날짜를 선택해 주세요.','選んだ回は終了しました。別の日を選んでください。','This session has ended. Select another date.'):
  pickedStarted&&!ongoing?l('선택한 회차가 시작됐어요. 다른 날짜를 선택해 주세요.','選んだ回は始まりました。別の日を選んでください。','This session has started. Select another date.'):
  allowLate?l('진행 중인 모임입니다. 중간 참여가 가능한지 책공방에 먼저 문의해 주세요.','開催中です。途中参加できるか書店にお問い合わせください。','This series has started. Ask the bookshop whether you can still join.'):
  ongoing?l('이미 시작한 모임입니다.','すでに始まった会です。','This event has already started.'):
  !href?l('접수 여부는 책공방에 문의해 주세요.','受付状況は工房にお問い合わせください。','Ask the workshop about registration.'):
  l('신청 가능 여부와 남은 자리는 네이버 예약에서 확인해 주세요.','募集案内中の集まりです。受付状況・空席はNAVER予約でご確認ください。','Check Naver for current booking status and availability.')
 const call=last?'':`<div class="subgroup actionsForEvent">
   ${href?external(href,allowLate?l('네이버 상세 안내 · 한국어','NAVER詳細・韓国語','Naver details · Korean'):bookingLabel(),'key green reserve'):''}
   ${external(catalog.visit.dm,dmLabel(),'key ask')}
 </div>`
 const how=e.slug==='duru-writing-7'?`<blockquote>“${txt(prompts[0])}”</blockquote>
   <p>${txt(e.detail)}</p>${writingSteps()}
   <p>${l('숙제도, 첨삭도, 원고 공개도 모두 선택이에요.','宿題、添削、作品の共有はすべて自由です。','Homework, feedback and sharing are optional.')}</p>`:'<p>'+txt(e.detail)+'</p>'
 const visitLink=e.sessions.some(s=>s.place[0]==='책공방')?go('visit',icontext('pin',label('visit')),'touch'):''
 const selected=visitDate&&next?`<p class="selectedSession" role="status"><time datetime="${next.date}">${dateShort(next.date)}</time> · <span class="timeRange">${dateTime(next)} KST</span><br>${txt(next.place)} · ${sessionTiming(next)}</p>`:''
 const facts=dates?`<div class="singleVisit"><strong>${feeText(i)}</strong>${dates}${selected}</div>`:
   `<div class="eventFacts"><strong>${feeText(i)}</strong><p>${txt(e.date).replace(/\d{2}:\d{2}–\d{2}:\d{2}/g,'<span class="timeRange">$&</span>')}</p></div>${selected}`
 return `<article class="eventdetail">
   <div class="eventMeta">${eventTabName(pickedEnded?'past':pickedStarted?'running':state)} · ${l('진행','進行','With')} ${txt(e.host)}</div>
   <h3>${txt(e.title)}</h3>${lang?'<small lang="ko">'+e.title[0]+'</small>':''}<p class="intro">${txt(e.intro)}</p>
   ${facts}
   <p class="compact">${status}</p>${call}
   ${last?'':`<a class="touch tour-session" href="/bookshop/${boardHash}">${icontext('paw',onBoard?l('게시판으로 돌아가기','掲示板に戻る','Back to the board'):l('회차별 게시판 보기','各回の掲示板へ','View session board'))}　›</a>`}
   ${workGallery.relatedReport(e.slug,visitDate)}
   <h4>${l('이런 분과 함께해요','こんな方に','Who it’s for')}</h4><p>${txt(e.forWhom)}</p>
   <h4>${l('함께 하는 일','当日の流れ','What we’ll do')}</h4>${how}
   <details class="dates65" ${last?'open':''}><summary>${l('일정과 장소','日程と会場','Dates & places')} · KST</summary><ul class="sessionList">${dayRows}</ul></details>
   ${!last&&!pickedStarted?go('ics',icontext('cal',l('내 캘린더에 저장','予定を保存','Save to calendar'))+' (.ics)','touch saveMeeting'):''}
   <div class="shopInfo">${go('calendar',icontext('cal',calendarLabel()),'touch')}${visitLink}
   ${go('eventList',meetingLabel()+'　›','touch')}</div>
 </article>`
}

// Dates sold separately must keep the selected session, including after a language change.
function chosenSession(i,day,now=seoulStamp()){
 const options=catalog.events[i].sessions.filter(s=>s.date+'T'+s.start>now)
 return options.find(s=>s.date===day)||options[0]||nextSession(i,now)
}
// An explicit calendar day remains selected after it passes. Only an empty choice
// may advance to the next eligible visit.
function displaySession(i,day,now=seoulStamp()){
 const e=catalog.events[i]
 return e.sessions.find(s=>s.date===day)||(e.feeBasis==='per_visit'?chosenSession(i,'',now):nextSession(i,now))
}
function calendarFile(i,day,now=seoulStamp()){
 const e=catalog.events[i]
 const dates=e.feeBasis==='full_series'?e.sessions:[displaySession(i,day,now)]
 const utc=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 const field=v=>v.replace(/([\\,;])/g,'\\$1').replace(/\r?\n/g,'\\n')
 // Fold by UTF-8 bytes to avoid breaking Korean or Japanese characters.
 const encoder=new TextEncoder()
 function fold(line){
  let bytes=0,value=''
  for(const c of line){
   const size=encoder.encode(c).length
   if(bytes+size>75){value+='\r\n ';bytes=1}
   value+=c;bytes+=size
  }
  return value
 }
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Gaeddirang//Dongtan Bookshop//EN','CALSCALE:GREGORIAN']
 for(const s of dates){
  if(!s||sessionEnd(s)<=now||(e.feeBasis==='per_visit'&&s.date+'T'+s.start<=now))continue
  const time=t=>utc(new Date(s.date+'T'+t+':00+09:00'))
  const where=s.place[0]==='책공방'?txt(s.place)+' · 동탄대로5길 21 라크몽 B동 2층 W241호':txt(s.place)
  lines.push('BEGIN:VEVENT','UID:'+e.slug+'-'+s.date+'@gaeddirang.com','DTSTAMP:'+utc(new Date()),'DTSTART:'+time(s.start))
  if(s.end)lines.push('DTEND:'+time(s.end))
  lines.push('SUMMARY:'+field(txt(e.title)),'LOCATION:'+field(where),
   'URL:https://gaeddirang.com/#home/'+languages[lang]+'/'+e.slug+(e.feeBasis==='per_visit'&&e.sessions.length>1?'/'+s.date:''),'END:VEVENT')
 }
 return lines.concat('END:VCALENDAR','').map(fold).join('\r\n')
}
function downloadCalendar(i){
 const data=calendarFile(i,visitDate)
 if(!data.includes('BEGIN:VEVENT'))return openView(activeView,{replace:true,date:visitDate})
 const file=new Blob([data],{type:'text/calendar;charset=utf-8'})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(file)
 a.download=catalog.events[i].slug+'.ics'
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),15000)
}
