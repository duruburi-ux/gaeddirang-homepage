const go=(id,s,cls='key')=>buttons(id,s,cls)
const meetingLabel=()=>l('모임 일정','集まりの日程','Event calendar')
const langNotice=()=>l('주문과 결제는 한국어로 진행해요.','ご注文とお支払いのページは韓国語です。','Ordering and checkout are in Korean.')
const navToContact=()=>go('contact',icontext('mail',l('출판·판권 문의','出版・版権','Rights & contact')),'key green')
const money=e=>e.price?(lang?'₩':'')+e.price+(lang===0?'원':''):''
const tabs=(labels,active)=>'<div class="chips">'+labels.map(([a,v])=>`<button type="button" class="key ${a===active?'green':''}" data-act="${a}" aria-pressed="${a===active}">${v}</button>`).join('')+'</div>'
const formatHead=(title,ico)=>`<div class="diahead">
  ${historyStack.length?buttons('back','‹','close back',l('이전 화면','戻る','Back')):''}
  <h2 id="dialogtitle" tabindex="-1">${icontext(ico,title)}</h2>
  ${languageMenu()}${buttons('quit','×','close',l('닫기','閉じる','Close'))}</div>`
const copyline=(title,value)=>`<div class="copyblock"><div><small>${title}</small><b class="copyvalue">${value}</b></div><button class="copy" type="button" data-act="copy" data-text="${value}">${l('복사','コピー','Copy')}</button><output aria-live="polite"></output></div>`
const isList=id=>/^(books|printed|cards|author[0-2])$/.test(id)
// A contributor is not necessarily the author. Keep the display and the next/previous sequence together.
function authorSections(n){
 const groups=[
   {label:l('쓴 책','著書','Authored books'),ids:[]},
   {label:l('만든 카드','カード','Card decks'),ids:[]},
   {label:l('함께 쓴 책','共著','Co-written books'),ids:[]},
   {label:l('그림으로 참여한 책','挿絵を担当した本','Illustrated for other writers'),ids:[]}
 ]
 catalog.books.forEach((book,i)=>{
   if(!book.makers.includes(n))return
   const writers=book.writers||book.makers
   const section=book.kind==='card'?1:!writers.includes(n)?3:writers.length>1?2:0
   groups[section].ids.push(i)
 })
 return groups.filter(g=>g.ids.length)
}
const listOf=id=>id.startsWith('author')?authorSections(Number(id.slice(-1))).flatMap(g=>g.ids):
 catalog.books.map((_,i)=>i).filter(i=>id==='books'||catalog.books[i].kind===(id==='cards'?'card':'book'))
const viewTabs=()=>[['books',l('전체','すべて','All')],['printed',l('책','本','Books')],['cards',l('카드','カード','Cards')]]
const shelfName=id=>id.startsWith('author')?txt(catalog.people[Number(id.slice(-1))].name):label('books')
function creatorMeetings(n){
 const host=['개띠랑','이다솜','두루'][n]
 const meetings=catalog.events.flatMap((e,i)=>e.host[0].split(' · ')[0]===host?[i]:[])
 if(!meetings.length)return ''
 return `<details class="creatorMeetings"><summary>${l('진행한 모임과 일정','担当の集まり・日程','Meetings led by this creator')} · ${meetings.length}</summary>${meetings.map(i=>buttons('event'+i,`<span>${txt(catalog.events[i].title)}</span><small>${eventTabName(eventState(i))} ›</small>`)).join('')}</details>`
}
function library(act){
 const ids=listOf(act)
 const isAuthor=act.startsWith('author'),n=Number(act.slice(-1))
 const strip=isAuthor?`<div class="bio"><img src="${faces[n]}" alt=""><div><strong>${txt(catalog.people[n].name)}</strong><p>${txt(catalog.people[n].desc)}</p></div></div>`:
 tabs(viewTabs().map(([id,v])=>[id,v+' '+listOf(id).length]),act)
 const tile=i=>{
   const book=catalog.books[i]
   return '<div class="pickable">'+go('book'+i,`<div class="showcase"><img src="${covers[i]}" alt=""></div><b lang="ko">${book.title}</b><small>${isAuthor?txt(book.by):genreOf(i)}</small><span class="shelfPrice">${priceLabel(book)}</span>`,'item')+markButton(i,true)+'</div>'
 }
 const items=isAuthor?authorSections(n).map(g=>`<h3 class="creditLabel">${g.label}<span>${g.ids.length}</span></h3>`+g.ids.map(tile).join('')).join(''):ids.map(tile).join('')
 const archive=isAuthor?workGallery.byAuthor(n):''
 return `<div class="filterTools${isAuthor?' bioHead':''}">${basketLink('small')}${strip}</div>${isAuthor?'<div class="directory48">'+profileLink(n)+'</div>'+creatorMeetings(n):''}<div class="shelfpage">${items}${archive}</div>
   <div class="look">${go(isAuthor?'books':'people',icontext(isAuthor?'books':'paw',label(isAuthor?'books':'people')),'touch')}${navToContact()}</div><p class="demo">${langNotice()}</p>`
}
// Pair titles by subject. These links do not imply bundled products.
const readingPairs=[
 ['gaeddirang_baekbbang1','gaeddirang_baekbbang2'],
 ['dasom_all_emotions_atlas','dasom_32_emotion_cards'],
 ['dasom_uncomfortable_is_uncomfortable','dasom_35_uncomfortable_emotion_cards'],
 ['duru_someday_want_live_well','duru_check_card1'],
 ['duru_toward_outside_of_depression','duru_check_card2']
]
function relatedReading(book){
 const pair=readingPairs.find(ids=>ids.includes(book.slug))
 if(!pair)return ''
 const i=catalog.books.findIndex(b=>b.slug!==book.slug&&pair.includes(b.slug))
 if(i<0)return ''
 const item=catalog.books[i]
 const label=item.kind==='card'?l('함께 펼쳐 볼 카드','あわせて楽しむカード','Companion cards'):
    book.kind==='card'?l('함께 읽을 책','あわせて読みたい本','Related book'):l('같은 시리즈','同じシリーズ','In this series')
 return buttons('book'+i,`<img src="${covers[i]}" alt=""><span><small>${label}</small><b lang="ko">${item.title}</b></span><i aria-hidden="true">›</i>`,'relatedReading')
}
function bookDetail(num){
 const b=catalog.books[num]
 const credit=workGallery.credit(b.slug)
 if(!listOf(shelf).includes(num))shelf='books'
 const seq=listOf(shelf)
 const joins=b.makers.length===1?go('author'+b.makers[0],l('이 작가의 책과 카드','この人の作品','More by this creator')):b.makers.length>1?go('people',label('people')):''
 return `<div class="single"><img src="${covers[num]}" alt="${b.title}"><div>
    <div class="category">${genreOf(num)}</div><h3 lang="ko">${b.title}</h3><p class="byline">${credit&&b.kind==='book'?credit:txt(b.by)}</p>
    ${credit&&b.kind==='card'?`<p class="byline workCredit">${credit}</p>`:''}<p>${txt(b.desc)}</p>${extras(num)}
    <div class="purchase"><strong>${priceLabel(b)}</strong>${buyLink(b)}</div>
    <div class="savebar">${markButton(num,false)}${basketLink()}</div>
    <div class="subgroup">${joins}${navToContact()}</div>
    ${relatedReading(b)}
   </div></div>
    <div class="look">${go('returnShelf',icontext('books',l('책장으로','本棚へ','To shelf')),'touch')}<div class="slides">
    ${buttons('prev','‹','key',l('이전','前へ','Previous'))}${seq.indexOf(num)+1} / ${seq.length}${buttons('next','›','key',l('다음','次へ','Next'))}</div></div>
    <p class="demo">${langNotice()}</p>`
}
const pastFairTitle=()=>l('행사·페어 기록','イベント出展記録','Past events & fairs')
const publicHandles=['gaeddirang','dasom_unnie','from.duru']
function profileLink(n){
 const handle=publicHandles[n],name=txt(catalog.people[n].name)
 return external('https://www.instagram.com/'+handle+'/',`<img src="${faces[n]}" alt=""><span><b>${name}</b><small>@${handle}</small></span><i aria-hidden="true">↗</i>`,'profile48')
}
function creatorDirectory(){
 return `<section class="directory48"><h3>${l('작가별 인스타그램','作家のInstagram','Creators on Instagram')}</h3>${publicHandles.map((_,n)=>profileLink(n)).join('')}<p>${l('메일로 작가에게 전할 이야기는 제목에 작가 이름을 적어 출판사로 보내 주세요.','作家宛のメールは件名に作家名を入れ、出版社までお送りください。','To reach a creator by email, include their name in the subject and write to the publisher.')}</p></section>`
}
function pastFairList(){
 const seoul=['서울국제도서전','ソウル国際図書展','Seoul International Book Fair']
 const cities=[
 ['서울','ソウル','Seoul'],['전주','全州','Jeonju'],['대구','大邱','Daegu'],['부산','釜山','Busan'],['평택','平沢','Pyeongtaek'],['수원','水原','Suwon'],['동탄','東灘','Dongtan'],['목포','木浦','Mokpo'],['일산','一山','Ilsan'],['제주','済州','Jeju'],['군산','群山','Gunsan']]
 const chaek=['책쾌','チェックェ','Chaekkwae']
 const amado=['아마도마켓','アマドマーケット','Amado Market']
 const years=[
 [2026,[
  [12,5,['쪽지 아트북마켓','チョクチ・<wbr>アートブックマーケット','JJOKJI Art Book Market']],
  [5,0,['관악책빵축제','冠岳 本とパンの祭り','Gwanak Book & Bread Festival']],
  [5,5,['경기상상캠퍼스 그루버 마켓','京畿想像キャンパス<wbr>グルーバーマーケット','Groover Market at Gyeonggi Sangsang Campus']]]],
 [2025,[[8,10,['군산북페어','群山ブックフェア','Gunsan Book Fair']],[6,0,seoul],[6,1,chaek]]],
 [2024,[[11,2,amado],[7,1,chaek],[6,0,seoul]]],
 [2023,[
  [12,3,['마우스 북페어','マウス・ブックフェア','Mouse Book Fair']],
  [11,4,['미니미','ミニミ','Minimi']],
  [10,2,amado],[10,5,['북키즈콘','ブックキッズコン','Book Kids Con']],
  [10,6,['아나바다마켓','アナバダマーケット','Anabada Market']],
  [9,7,['문학박람회','文学博覧会','Literature Expo']],
  [9,8,['독서대전','読書の祭典','Reading Festival']],
  [7,1,chaek],[4,9,['책운동회','本の運動会','Book Sports Day']]]]]
 const formatMonth=new Intl.DateTimeFormat(languages[lang],{month:'short',timeZone:'UTC'})
 function row(year,[m,c,t]){
  const date=new Date(Date.UTC(year,m-1,1))
  const original=lang?`<small lang="ko">${t[0]}</small>`:''
  return `<li><time datetime="${date.toISOString().slice(0,7)}">${formatMonth.format(date)}</time><div><strong>${txt(t)}</strong>${original}</div><span>${txt(cities[c])}</span></li>`
 }
 return `<div class="fairs48"><p>${l('제주 책운동회에서 수원 쪽지 아트북마켓까지, 개띠랑이 책을 들고 독자들을 만난 자리예요.','済州の本の運動会から水原のアートブックマーケットまで、本を手に読者の皆さんと出会った場所です。','From Jeju to Suwon, these are the fairs and markets where we’ve met readers across Korea.')}</p>
 ${lang?`<p class="translation49">${l('','イベント名には読み方や説明のための訳を含みます。韓国語の原名を併記しています。','Some event names are translated or romanized for clarity. Korean names appear below.')}</p>`:''}
 ${years.map(([year,entries])=>`<section><h3>${year}</h3><ul>${entries.map(entry=>row(year,entry)).join('')}</ul></section>`).join('')}
 <div class="subgroup">${go('books',label('books'))}${go('contact',l('행사 초청 문의','出展のご相談','Invite us'),'key green')}</div></div>`
}
function team(){
 return `<p class="teamline">${l('개띠랑, 이다솜, 장두루. 세 사람이 동탄호수공원 곁에서 책과 카드를 만들고, 함께 읽고 쓰는 모임을 열어요.','東灘湖公園のそばで、三人で本やカードを作り、読んだり書いたりする会を開いています。','We’re a team of three by Dongtan Lake Park, Korea. We make books and cards and host reading and writing groups.')}</p>
 ${go('pastFairs',pastFairTitle()+' →','archive48')}
 <div class="teamlist">${catalog.people.map((v,n)=>go('author'+n,`<img src="${faces[n]}" alt=""><div><b>${txt(v.name)}</b><p>${txt(v.desc)}</p><em>${l('책과 카드 보기','作品を見る','See their work')}　›</em></div>`,'person')).join('')}</div>
 <div class="subgroup">${go('books',icontext('books',label('books')))}${navToContact()}</div>`
}
const writingStepNames=()=>[['이야기 꺼내기','이어 쓰기','다시 읽기','원고 모으기'],['話を見つける','書き継ぐ','読み直す','原稿を集める'],['Find a story','Keep writing','Reread','Gather drafts']][lang]
function writingSteps(){
 return '<div class="steps">'+writingStepNames().map(v=>'<span>'+v+'</span>').join(' <i>→</i> ')+'</div>'
}
const prompts=[
 ['아무도 읽지 않아도 남겨 두고 싶은 이야기가 있나요?','誰にも読まれなくても、書き残しておきたい話はありますか？','What story would you want to keep, even if nobody else ever read it?'],
 ['요즘 이유 없이 자꾸 생각나는 장면이 있나요?','最近、ふと思い浮かぶ場面はありますか？','What scene keeps coming back to you lately?'],
 ['나는 언제 가장 나답다고 느끼나요?','いちばん自分らしいと感じるのは、どんなときですか？','When do you feel most like yourself?']
]
// The opening session shares its question and draft with the first general card.
const duruPrompts=[
 prompts[0],
 ['지난번 문장 끝에 한 줄을 더한다면, 어떤 장면이 이어질까요?','前回書いた文の最後に一行加えるとしたら、どんな場面が続きますか？','If you added one line at the end of your last sentence, what scene would follow?'],
 ['천천히 다시 읽었을 때, 오래 머물고 싶은 문장은 어디인가요?','ゆっくり読み返して、しばらく立ち止まりたい一文はどこですか？','When you read slowly, which sentence makes you want to linger?'],
 ['지금까지 쓴 글을 한데 모은다면 어떤 제목을 붙이고 싶나요?','これまでの文章をまとめたら、どんな題名を付けたいですか？','What title would you give the pieces you have gathered?']
]
const draftPrompts=[...prompts,...duruPrompts.slice(1)]
let promptId=0,sessionIndex=-1
const samples=draftPrompts.map(()=>'')
function chooseWritingSession(n){
 if(!Number.isInteger(n)||!duruPrompts[n])return
 sessionIndex=n
 promptId=n===0?0:prompts.length+n-1
}
function nextGeneralPrompt(){
 promptId=sessionIndex<0?(promptId+1)%prompts.length:0
 sessionIndex=-1
}
page.addEventListener('input',e=>{
 if(e.target.id!=='sample')return
 samples[promptId]=e.target.value
 $ui("#draftStatus")?.replaceChildren()
 $ui('[data-act=export]').disabled=!e.target.value.trim()
})
function exportWriting(){
 const value=samples[promptId]
 if(!value.trim())return
 const date=sessionIndex<0?'':catalog.events.find(e=>e.slug==='duru-writing-7').sessions[sessionIndex].date
 const file=new Blob([(date?date+' · '+writingStepNames()[sessionIndex]+'\n\n':'')+'# '+txt(draftPrompts[promptId])+'\n\n'+value+'\n'],{type:'text/markdown;charset=utf-8'})
 const link=document.createElement('a')
 link.href=URL.createObjectURL(file)
 link.download=date?'duru-7-'+date+'-0'+(sessionIndex+1)+'.md':'duru-0'+(promptId+1)+'.md'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),1500)
}
function desk(act){
 const panel=act==='write'
 const image=panel?'<img alt="" class="writingPic" src="'+writing+'">':''
 const heading=sessionIndex<0?l('일반 질문','自由な問い','General prompt')+'　0'+(promptId+1)+' / 03':
  l('두루쓰기 7기','두루쓰기 第7期','Duru Writing · Group 7')+' · '+catalog.events.find(e=>e.slug==='duru-writing-7').sessions[sessionIndex].date+' · '+writingStepNames()[sessionIndex]+'　0'+(sessionIndex+1)+' / 04'
 const note=`<div class="note"><small>${heading}</small><h3>${txt(draftPrompts[promptId])}</h3></div>`
 const below=panel?`<p>${l('각자 하고 싶은 이야기를 꺼내, 함께 원고를 쌓는 모임이에요.<br>숙제와 첨삭, 공개는 모두 선택이에요.','それぞれが書きたい話を持ち寄り、一緒に原稿を重ねる会です。宿題・添削・共有は自由です。','Write the story you want to tell, alongside others. Homework, feedback and sharing are all optional.')}</p>
   ${tabs(writingStepNames().map((step,n)=>['writingSession:'+n,(n+1)+' '+step]),'writingSession:'+sessionIndex)}
   <div class="subgroup">${go('event0',eventState(0)==='past'?l('지난 모임','過去の会','Past group'):l('두루쓰기 7기','第7期の案内','Group 7'))}${go('another',sessionIndex<0?l('다른 질문','次の問い','Next prompt'):l('일반 질문으로','通常の問いへ','General prompts'))}${go('try',icontext('pencil',samples[promptId]?l('이어서 쓰기','書き続ける','Continue'):l('한 줄 써보기','一行書く','Try a line')),'key green')}</div>`:
   `<label for="sample">${l('나의 초고','自分の下書き','My draft')}</label><textarea id="sample" autocomplete="off" spellcheck="false" aria-describedby="draftnotice"></textarea><div class="subgroup">${go('write',l('질문으로','問いに戻る','Prompts'))}${go('export',l('원고 받기 (.md)','原稿を保存 (.md)','Download (.md)'),'key green')}</div>`
 return image+note+below+(panel?`<p class="demo" id="draftnotice">${l('판매용 카드와는 다른 모임용 질문입니다. 글은 직접 저장해야 해요. 같은 기기와 브라우저에서 같은 질문을 열고 ‘불러오기’를 눌러 주세요.','これらの問いは集まり用で、商品カードとは別です。保存は手動です。同じ端末とブラウザで同じ問いを開き、執筆画面で読み込んでください。','These group prompts are separate from the printed cards. Save manually. To load a draft, open the same prompt in the same browser on this device and go to the writing screen.')}</p>${originalRoom()}`:draftActions())
}
function visit(){
 const address='경기 화성시 동탄구 동탄대로5길 21 라크몽 B동 2층 W241호'
 return `<img class="atshop" src="${workshop}" alt="${l('책공방 모임에서 책과 카드를 펼친 테이블','集まりのテーブルに並ぶ本とカード','Books and cards on the workshop table')}">
  <div class="notes visit"><img alt="" src="${dog}"><div><h3>${l('동탄 라크몽 B동 2층 W241호','東灘 ラクモン B棟 2階 W241号','Lac Mong · Building B · 2F, W241')}</h3>
  <p>${l('경기도 화성시 동탄구 동탄대로5길 21','韓国 京畿道 華城市 東灘区 東灘大路5キル 21','21 Dongtan-daero 5-gil, Dongtan-gu, Hwaseong-si, Gyeonggi-do, Korea.')}</p>
  <p>${l('일반 방문','通常営業時間','Browsing hours')} · ${shopHours(true)}</p>
  <p>${l('B동 엘리베이터로 2층에 올라오세요. 복도 안쪽 W241호입니다.','B棟のエレベーターで2階へ。廊下の奥のW241号室です。','Take the lift in Building B to the second floor. Look for W241 down the corridor.')}</p></div></div>
  ${copyline(l('지도 검색용 주소','地図検索用の住所（韓国語）','Address for maps (Korean)'),address)}
  <p class="compact">${l('책은 예약 없이 둘러볼 수 있어요. 모임은 일반 영업시간과 다를 수 있으니 회차별 시간과 장소를 확인해 주세요.','見学やお買い物は予約不要です。集まりは通常営業時間外の場合もあります。各回の時間と会場をご確認ください。','No reservation is needed to browse. Meetings may take place outside shop hours. Check the time and venue for your session.')} ${closureMessage(true)}</p>
  <div class="subgroup">${external(catalog.visit.map,icontext('pin',l('네이버 지도','NAVER地図','Naver Map')),'key green map') }${go('calendar',icontext('cal',calendarLabel()))}</div>
  <div class="shopInfo">${go('eventList',meetingLabel()+'　›','touch')}${go('contact',label('contact')+'　›','touch')}</div>`
}
function contact(){
 const prev=historyStack.at(-1)?.mode||''
 const id=/^book[0-9]+$/.test(prev)?Number(prev.slice(4)):null
 return `<div class="notes"><img alt="" src="${dog}"><div><h3>${l('개띠랑 책공방','Gaeddirang 本の工房','Gaeddirang Books')}</h3><p>${l('책공방 방문과 모임은 인스타그램으로 문의해 주세요. 출판·판권 문의에는 책 제목을, 학교·도서관 의뢰에는 참여 대상과 희망 시기를 적어 메일로 보내 주세요.','ご来店や集まりのご質問は工房のInstagramへ。出版・版権のご相談は書名を、学校・図書館からのご依頼は対象者とご希望の時期を添えてメールでお送りください。','Message the workshop on Instagram about visits or events. For publishing and rights, email us the book title. For school or library projects, tell us who will take part and when.')}</p></div></div>
   ${id===null?'':copyline(l('문의할 작품','お問い合わせの本・カード','Title for your enquiry'),catalog.books[id].title)}
   ${copyline(l('출판·판권·기관 협업','出版・版権・学校や図書館との連携','Publishing, rights & partnerships'),contactEmail)}
   ${copyline(l('출판사 인스타그램','出版社のInstagram','Publisher on Instagram'),'@gaeddirangverse')}
   ${copyline(l('책공방 방문·모임 안내','ご来店・集まりのお問い合わせ','Bookshop visits & events'),'@gaeddirang0bbang')}
   ${contactLinks(id,false)}
   ${external(publisherIG,l('출판사 인스타그램 열기','出版社のInstagram','Publisher on Instagram')+' ↗','touch')}
   ${creatorDirectory()}
   <div class="subgroup">${go('visit',icontext('pin',label('visit')))}${go('books',icontext('books',label('books')),'key green')}</div>`
}
function show(act){
 let title,ico,body
 const num=Number(act.replace(/^\D+/,''))
 if(isList(act)){shelf=act;title=shelfName(act);ico='books';body=library(act)}
 else if(/^book\d+$/.test(act)){title=label('books');ico='books';body=bookDetail(num)}
 else if(caseIds.includes(act)){title=caseName();ico='books';body=casePage(act)}
 else if(act==='pastFairs'){title=pastFairTitle();ico='books';body=pastFairList()}
 else if(act==='people'){title=label(act);ico='paw';body=team()}
 else if(eventTabs.includes(act)){title=meetingLabel();ico='cal';body=eventsList(act)}
 else if(act==='calendar'){title=calendarLabel();ico='cal';body=calendarView()+go('eventList',meetingLabel()+'　›','touch')}
 else if(/^event\d+$/.test(act)){title=l('모임 안내','集まりの案内','Event details');ico='cal';body=eventDetail(num)}
 else if(act==='write'||act==='try'){title=label('write');ico='pencil';body=desk(act)}
 else if(act==='visit'){title=label(act);ico='pin';body=visit()}
 else if(act==='bag'){title=bagTitle();ico='ribbon';body=bagView()}
 else if(act==='contact'){title=label(act);ico='mail';body=isFair?fairContact():contact()}
 else return
 activeView=act;page.dataset.mode=act
 page.classList.toggle('library',isList(act))
 page.innerHTML=formatHead(title,ico)+'<div class="inside">'+body+'</div>'
 if(act==='bread')panel35(0)
 if(!page.open)page.showModal()
 if(act==='try'){
  $ui('#sample').value=samples[promptId]
  $ui('[data-act=export]').disabled=!samples[promptId].trim()
 }
}
