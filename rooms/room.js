'use strict';
(()=>{
const db=window.roomDB, app=document.querySelector('#app'), out=document.querySelector('#out'), status=document.querySelector('#status');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const btn=(action,label,style='',id='')=>`<button type="button" data-action="${action}" data-id="${esc(id)}" class="${style}">${label}</button>`;
const submit=label=>`<button class="primary" type="submit">${label}</button>`;
const text=(name,label,max,type='text')=>`<label>${label}<input type="${type}" name="${name}" required maxlength="${max}"></label>`;
const form=(kind,html,cl='')=>`<form data-kind="${kind}" class="stack ${cl}">${html}</form>`;
const section=(title,html)=>`<details><summary>${title}</summary>${html}</details>`;
const questions=['아무도 읽지 않아도 남겨 두고 싶은 이야기가 있나요?','요즘 자꾸 생각나는 장면이 있나요?','지금 내게 가장 중요한 건 무엇인가요?','나는 언제 가장 나답다고 느끼나요?','오늘을 다시 떠올리게 할 소리나 냄새가 있나요?','나는 왜 쓰고 싶을까요?','오늘 들은 말 중에서 오래 간직하고 싶은 말은요?','처음 이 모임에 오기로 한 날, 어떤 마음이었나요?'];
const mode={write:'내 기록',read:'함께 읽기',staff:'운영 일지'};
let user=null, catalog, room, sessions=[], meeting, notes=[], people=[], logs=[], tab='write',dirty=false,busy=false,epoch=0,timer,q=0;
function say(t){clearTimeout(timer);status.innerText=t;status.hidden=!t;if(t)timer=setTimeout(()=>status.hidden=true,5500)}
function paint(t){app.innerHTML=t;dirty=false;out.hidden=!user;window.scrollTo(0,0)}
function entry(){
 paint(`<div class="hero"><div><p class="eyebrow">개띠랑책공방 / 모임 기록실</p><h1 class="display">우리 모임의 글을<br>한 권씩 쌓아요.</h1><p>모임마다 한 칸, 만나는 날마다 한 쪽.<br>내 글은 나만 간직하거나 같은 기수와 나눌 수 있어요.</p><div class="books" aria-hidden="true"><i>읽기</i><i>쓰기</i><i>산책</i><i>기록</i></div></div>
 ${form('login',`<h2>기록실에 들어가기</h2><p class="hint">책공방 홈페이지 계정으로 로그인해 주세요.</p><label>이메일<input type="email" name="email" required autocomplete="username"></label><label>비밀번호<input type="password" name="password" autocomplete="current-password" required></label>${submit('로그인')}<p class="hint">처음이라면 <a href="/">홈페이지</a>에서 회원 가입과 이메일 인증을 마치고, 진행자에게 받은 초대 코드를 입력하세요.</p>`,'panel entry')}</div>`)
}
function clearState(){user=catalog=room=meeting=null;sessions=[];notes=[];people=[];logs=[];epoch++;say('');entry()}
async function rpc(op,p={}){
 const e=epoch;
 const {data,error}=await db.rpc('gd_journal_v1',{op,p});
 if(e!==epoch)throw Error('changed');
 if(error)throw error;
 return data;
}
function home(){
 room=meeting=null;notes=[];logs=[];people=[];sessions=[];
 paint(`<div class="hero"><div><p class="eyebrow">내 모임 · ${catalog.rooms.length}곳</p><h1>모임 기록실</h1><p>지난 원고를 이어 쓰거나, 오늘의 한 줄을 남겨 보세요.</p></div><div class="books" aria-hidden="true"><i>읽기</i><i>쓰기</i><i>산책</i><i>기록</i></div></div>
 <div class="rooms">${catalog.rooms.map(r=>btn('open',`<span>${esc(r.cohort)} · ${r.host?'진행자':'참여자'}</span><b>${esc(r.program)}</b><span>기록 펼치기 ↗</span>`,'cover',r.id)).join('')}</div>
 <div class="grid"><div><h3>새 모임에 오셨나요?</h3><br><p class="hint">진행자에게 받은 일회용 코드를 사용하세요. 필명은 내 글을 나눌 때 표시돼요.</p></div>
 <div>${form('join',text('code','초대 코드',32)+text('nickname','이 모임에서 쓸 필명',20)+submit('모임에 참여하기'),'panel')}
 ${catalog.can_create?section('진행자 · 새 모임 만들기',form('new',text('program','프로그램 이름',64)+text('cohort','기수 또는 기간',48)+submit('기록실 만들기'))):''}</div></div>`)
}
const ctx=()=>({room:room?.id,meeting:meeting?.id});
async function open(id,mid){
 room=catalog.rooms.find(r=>r.id===id);if(!room)throw Error('forbidden');
 sessions=await rpc('sessions',{room:id});
 meeting=sessions.find(m=>m.id===mid)||sessions.filter(m=>m.day<=new Date(Date.now()+32400000).toISOString().slice(0,10)).at(-1)||sessions[0];
 tab='write';q=0;await refresh()
}
async function refresh(){
 const e=epoch;
 const [n,p,l]=await Promise.all([meeting?rpc('notes',ctx()):[],room.host&&tab==='staff'?rpc('people',ctx()):[],room.host&&tab==='staff'&&meeting?rpc('log',ctx()):[]]);
 if(e!==epoch)return;
 notes=n;people=p;logs=l;render();
}
const mine=()=>notes.find(n=>n.mine);
const prompt=()=>[meeting?.prompt,...questions].filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i);
function editor(){
 const n=mine();
 return `<div class="grid"><div class="stack"><div class="question"><p class="eyebrow">글감 카드</p><h3 class="display" id="prompt">${esc(prompt()[q])}</h3>${btn('next','다른 질문 ↻')}</div><p class="hint">질문은 가볍게 지나쳐도 좋아요. 지금 쓰고 싶은 이야기를 적어 보세요.</p></div>
 ${form('save',`<div class="line"><h3>오늘의 기록</h3><span class="badge">${n?.shared?'모임에 공유 중':n?'나만 보는 글':'새 글'}</span></div>
 <label><textarea class="paper" maxlength="30000" name="body" aria-label="오늘의 기록" required placeholder="어디서부터 시작해도 괜찮아요.">${esc(n?.body)}</textarea></label>
 <p class="hint" id="count">${(n?.body||'').length.toLocaleString()}자 · 저장 버튼을 눌러야 기록이 남아요.</p>
 <div class="line">${submit('나만 보기로 저장')}${btn('share',n?.shared?'공유 글 갱신':'모임에 공유')}${n?btn('delete','삭제','danger push'):''}</div>
 <p class="hint">나만 보기로 저장하면 진행자에게도 보이지 않아요. 이미 공유한 글도 다시 비공개로 바뀝니다.</p>`,'panel')}</div>`
}
function reader(){
 const shared=notes.filter(n=>n.shared);
 return `<div class="line"><h3>함께 읽는 글 · ${shared.length}편</h3>${btn('refresh','새로고침','push')}</div>`+(shared.length?shared.map(n=>`<article class="reader"><b>${esc(n.nickname)}${n.mine?' · 나':''}</b><blockquote>${esc(n.body)}</blockquote></article>`).join(''):'<p class="empty">아직 이 회차에 나눈 글이 없어요.</p>')
}
function staff(){
 return `<div class="grid"><div class="stack"><h3>진행자 전용</h3><p class="hint">이 모임의 참여자와 다른 기수의 진행자에게는 출석과 메모가 보이지 않아요.</p>
 ${section('참여자 초대',`<div class="stack">${btn('ticket','한 사람 초대 코드 만들기')}<div id="code"></div><p class="hint">코드는 24시간 이내 한 번만 쓸 수 있어요. 초대할 분에게만 개별로 전해 주세요.</p>${btn('invalidate','남은 코드 모두 취소','danger')}</div>`)}
 ${section('회차 추가',form('session',text('day','모임 날짜',10,'date')+text('title','회차 이름',80)+'<label>글감 카드 (선택)<textarea name="prompt" maxlength="500"></textarea></label>'+submit('회차 추가하기')))}</div>
 <div class="stack"><h3>참여자 · ${people.length}명</h3>${people.map(x=>{
 const l=logs.find(a=>a.member===x.id);
 return form('attendance',`<input type="hidden" name="member" value="${esc(x.id)}"><input type="hidden" name="revision" value="${l?.revision||0}"><div class="line"><b>${esc(x.nickname)}</b>${btn('revoke','모임 접근 해제','danger push',x.id)}</div>${meeting?`<label>출석<select name="attendance">${Object.entries({pending:'미확인',attended:'출석',absent:'결석',late:'지각'}).map(([k,v])=>`<option value="${k}" ${k===l?.attendance?'selected':''}>${v}</option>`).join('')}</select></label><label>진행자 메모<textarea name="memo" maxlength="1500">${esc(l?.memo)}</textarea></label>${submit('출석과 메모 저장')}`:''}`,'panel')
 }).join('')||'<p class="empty">초대 코드로 참여하면 여기에 필명이 표시돼요.</p>'}</div></div>`
}
function render(){
 paint(`<div class="line top">${btn('home','← 모든 모임','link')}<span class="push badge">${esc(room.cohort)}</span></div><h1>${esc(room.program)}</h1>
 ${meeting?`<label>회차 선택<select id="meeting">${sessions.map((m,i)=>`<option value="${m.id}" ${m.id===meeting.id?'selected':''}>${esc(m.day)}　${esc(m.title)}</option>`).join('')}</select></label>`:'<p>아직 열린 회차가 없어요.</p>'}
 <nav aria-label="기록 구분">${Object.entries(mode).filter(([k])=>k!=='staff'||room.host).map(([k,v])=>`<button data-action="tab" data-id="${k}" aria-current="${tab===k}">${v}</button>`).join('')}</nav>
 ${tab==='staff'&&room.host?staff():!meeting?(room.host?btn('tab','첫 회차 만들기','primary','staff'):''):tab==='read'?reader():editor()}`)
}
function check(){return !dirty||confirm('저장하지 않은 내용이 사라져요. 이동할까요?')}
async function start(){
 const e=epoch;const {data:{user:u}}=await db.auth.getUser();if(e!==epoch)return;
 if(!u){clearState();return}
 user=u.id;out.hidden=false;catalog=await rpc('home');home();
}
async function task(fn){
 if(busy)return;
 busy=true;app.inert=true;out.disabled=true;say('');
 try{await fn()}catch(err){
   if(err.message==='changed')return;
   const msg={invalid_code:'만료됐거나 이미 쓴 코드예요. 진행자에게 새 코드를 받아 주세요.',already_member:'이미 참여 중인 모임이에요.',stale_revision:'다른 창에서 바뀐 기록이 있어요. 글을 복사하고 다시 열어 주세요.',login:'이메일과 비밀번호, 이메일 인증을 확인해 주세요.',blank:'내용을 적어 주세요.',sign_in_required:'로그인 시간이 끝났어요. 다시 로그인해 주세요.',forbidden:'접근할 수 없는 모임입니다.'};
   if(['forbidden','sign_in_required'].includes(err.message)||err.code==='42501')clearState();
   if(!app.querySelector('form')&&!catalog&&user)paint('<p class="empty">기록실에 연결되지 않았어요. 잠시 후 다시 시도해 주세요.</p>'+btn('retry','다시 연결'));
   say(msg[err.message]||(err.code==='23505'?'같은 항목이 이미 있어요. 중복된 모임·회차·필명이나 이전 저장 내용을 확인해 주세요.':'연결 상태를 확인한 뒤 다시 시도해 주세요.'))
 }finally{busy=false;app.inert=false;out.disabled=false}
}
async function save(body,shared){
 if(!body.trim())throw Error('blank');
 if(shared&&!confirm(room.program+' '+room.cohort+'의 현재 및 이후 참여자와 진행자에게 이 글을 공유할까요?'))return;
 await rpc('save',{...ctx(),body,shared,revision:mine()?.revision||0});await refresh();say(shared?'모임에 공유했어요.':'나만 보는 글로 저장했어요.')
}
app.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target,k=f.dataset.kind,p=Object.fromEntries(new FormData(f));
 task(async()=>{
 if(k==='login'){const res=await db.auth.signInWithPassword(p);if(res.error)throw Error('login');return start()}
 if(k==='save')return save(p.body,false);
 if(k==='new'||k==='join'){const v=await rpc(k,p);catalog=await rpc('home');return open(v.room)}
 if(!room?.host)return;
 if(k==='session'){if(app.querySelector('[data-kind=attendance][data-dirty=yes]')&&!check())return;const v=await rpc('session',{...ctx(),...p});await open(room.id,v.meeting);say('회차를 추가했어요.')}
 if(k==='attendance'){const v=await rpc(k,{...ctx(),...p});f.elements.revision.value=v.revision;f.dataset.dirty='';dirty=!!app.querySelector('[data-dirty="yes"]');say('출석과 메모를 저장했어요.')}
 })
});
app.addEventListener('input',e=>{
 const f=e.target.closest('form');if(!f)return;
 if(['save','attendance','session'].includes(f.dataset.kind)){dirty=true;f.dataset.dirty='yes'}
 if(e.target.name==='body')document.querySelector('#count').innerText=e.target.value.length.toLocaleString()+'자 · 아직 저장하지 않았어요.'
});
app.addEventListener('change',e=>{if(e.target.id==='meeting'){if(!check()){e.target.value=meeting.id;return}task(()=>open(room.id,e.target.value))}});
app.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const {action:a,id}=b.dataset;
 if(['home','open','tab','refresh','delete','revoke'].includes(a)&&!check())return;
 task(async()=>{
 if(a==='retry')return start();
 if(a==='home'){catalog=await rpc('home');return home()}
 if(a==='open')return open(id);
 if(a==='tab'){tab=id;q=0;return refresh()}
 if(a==='refresh')return refresh();
 if(a==='next'){q=(q+1)%prompt().length;document.querySelector('#prompt').textContent=prompt()[q];return}
 if(a==='share')return save(app.querySelector('.paper').value,true);
 if(a==='delete'&&confirm('이 회차에 저장한 내 글을 삭제할까요?')){await rpc('delete',{...ctx(),revision:mine().revision});await refresh();say('삭제했어요.')}
 if(!room?.host)return;
 if(a==='ticket'){const v=await rpc('ticket',ctx());document.querySelector('#code').innerHTML=`<label>한 번만 표시되는 코드<input readonly value="${esc(v.code)}"></label>`}
 if(a==='invalidate'&&confirm('아직 쓰지 않은 이 모임의 모든 초대 코드를 취소할까요?')){await rpc('invalidate',ctx());document.querySelector('#code').innerHTML='';say('남은 코드를 취소했어요.')}
 if(a==='revoke'&&confirm('이 참여자의 접근을 해제할까요? 해당 참여자가 공유한 글은 비공개가 되고 이 모임의 모든 미사용 코드가 취소돼요.')){await rpc('revoke',{...ctx(),member:id});await refresh();say('접근을 해제했어요.')}
 })
});
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
if(!db||window.top!==window){paint('<p class="empty">개띠랑책공방 홈페이지에서 기록실을 직접 열어 주세요.</p>');return}
out.onclick=()=>{if(check())task(async()=>{const {error}=await db.auth.signOut({scope:'local'});if(error)throw error;clearState()})};
db.auth.onAuthStateChange((evt,s)=>{if(evt==='SIGNED_OUT'||(user&&s?.user?.id&&user!==s.user.id))clearState()});
task(start);
})();
