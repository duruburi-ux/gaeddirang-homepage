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
 return `<div class="filterTools${isAuthor?' bioHead':''}">${basketLink('small')}${strip}</div>${isAuthor?creatorMeetings(n):''}<div class="shelfpage">${items}${archive}</div>
   <div class="look">${go(isAuthor?'books':'people',icontext(isAuthor?'books':'paw',label(isAuthor?'books':'people')),'touch')}${navToContact()}</div><p class="demo">${langNotice()}</p>`
}
function bookDetail(num){
 const b=catalog.books[num]
 if(!listOf(shelf).includes(num))shelf='books'
 const seq=listOf(shelf)
 const joins=b.makers.length===1?go('author'+b.makers[0],l('이 작가의 책과 카드','この人の作品','More by this creator')):b.makers.length>1?go('people',label('people')):''
 return `<div class="single"><img src="${covers[num]}" alt="${b.title}"><div>
    <div class="category">${genreOf(num)}</div><h3 lang="ko">${b.title}</h3><p class="byline">${txt(b.by)}</p>
    ${workGallery.credit(b.slug)?`<p class="byline workCredit">${workGallery.credit(b.slug)}</p>`:''}<p>${txt(b.desc)}</p>${extras(num)}
    <div class="purchase"><strong>${priceLabel(b)}</strong>${buyLink(b)}</div>
    <div class="savebar">${markButton(num,false)}${basketLink()}</div>
    <div class="subgroup">${joins}${navToContact()}</div>
   </div></div>
    <div class="look">${go('returnShelf',icontext('books',l('책장으로','本棚へ','To shelf')),'touch')}<div class="slides">
    ${buttons('prev','‹','key',l('이전','前へ','Previous'))}${seq.indexOf(num)+1} / ${seq.length}${buttons('next','›','key',l('다음','次へ','Next'))}</div></div>
    <p class="demo">${langNotice()}</p>`
}
function team(){
 return `<p class="teamline">${l('개띠랑, 이다솜, 장두루. 세 사람이 동탄호수공원 곁에서 책과 카드를 만들고, 함께 읽고 쓰는 모임을 열어요.','東灘湖公園のそばで、三人で本やカードを作り、読んだり書いたりする会を開いています。','We’re a team of three by Dongtan Lake Park, Korea. We make books and cards and host reading and writing groups.')}</p>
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
 ['지난번 문장 끝에 한 줄을 더한다면, 어떤 장면이 이어질까요?','前回の文章に一行足すなら、次はどんな場面ですか？','If you added one line to your last piece, what scene would come next?'],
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
 const file=new Blob(['# '+txt(draftPrompts[promptId])+'\n\n'+value+'\n'],{type:'text/markdown;charset=utf-8'})
 const link=document.createElement('a')
 link.href=URL.createObjectURL(file)
 link.download='duru-0'+(promptId+1)+'.md'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),1500)
}
function desk(act){
 const panel=act==='write'
 const image=panel?'<img alt="" class="writingPic" src="'+writing+'">':''
 const heading=sessionIndex<0?l('모임용 질문','集まりの問い','Writing circle prompt')+'　0'+(promptId+1)+' / 03':
  l('두루쓰기 7기','第7期','Duru Writing · Group 7')+' · '+writingStepNames()[sessionIndex]+'　0'+(sessionIndex+1)+' / 04'
 const note=`<div class="note"><small>${heading}</small><h3>${txt(draftPrompts[promptId])}</h3></div>`
 const below=panel?`<p>${l('각자 하고 싶은 이야기를 꺼내, 함께 원고를 쌓는 모임이에요.<br>숙제와 첨삭, 공개는 모두 선택이에요.','それぞれが書きたい話を持ち寄り、一緒に原稿を重ねる会です。宿題・添削・共有は自由です。','Write the story you want to tell, alongside others. Homework, feedback and sharing are all optional.')}</p>
   ${tabs(writingStepNames().map((step,n)=>['writingSession:'+n,(n+1)+' '+step]),'writingSession:'+sessionIndex)}
   <div class="subgroup">${go('event0',eventState(0)==='past'?l('지난 모임','過去の会','Past group'):l('두루쓰기 7기','第7期の案内','Group 7'))}${go('another',sessionIndex<0?l('다른 질문','次の問い','Next prompt'):l('일반 질문으로','通常の問いへ','General prompts'))}${go('try',icontext('pencil',samples[promptId]?l('이어서 쓰기','書き続ける','Continue'):l('한 줄 써보기','一行書く','Try a line')),'key green')}</div>`:
   `<label for="sample">${l('나의 초고','自分の下書き','My draft')}</label><textarea id="sample" autocomplete="off" spellcheck="false" aria-describedby="draftnotice"></textarea><div class="subgroup">${go('write',l('질문으로','問いに戻る','Prompts'))}${go('export',l('원고 받기 (.md)','原稿を保存 (.md)','Download (.md)'),'key green')}</div>`
 return image+note+below+(panel?`<p class="demo" id="draftnotice">${l('인쇄 카드와 다른 모임용 질문입니다. 저장한 글은 같은 질문을 열고 ‘불러오기’를 눌러 주세요.','これらの問いは集まり用で、商品カードとは別です。保存した文章は同じ問いの執筆画面で読み込めます。','These group prompts are separate from the printed cards. To load a saved draft, open the same prompt and go to the writing screen.')}</p>${originalRoom()}`:draftActions())
}
function visit(){
 const address='경기 화성시 동탄구 동탄대로5길 21 라크몽 B동 2층 W241호'
 return `<img class="atshop" src="${workshop}" alt="${l('책공방 모임에서 책과 카드를 펼친 테이블','集まりのテーブルに並ぶ本とカード','Books and cards on the workshop table')}">
  <div class="notes visit"><img alt="" src="${dog}"><div><h3>${l('동탄 라크몽 B동 2층 W241호','東灘 ラクモン B棟 2階 W241号','Lac Mong · Building B · 2F, W241')}</h3>
  <p>${l('경기도 화성시 동탄구 동탄대로5길 21','韓国 京畿道 華城市 東灘区 東灘大路5キル 21','21 Dongtan-daero 5-gil, Dongtan-gu, Hwaseong-si, Gyeonggi-do, Korea.')}</p>
  <p>${shopHours(true)}</p></div></div>
  ${copyline(l('지도 검색용 주소','地図検索用の住所（韓国語）','Address for maps (Korean)'),address)}
  <p class="compact">${l('예약 없이 책을 보러 오셔도 돼요.','お買い物や見学にご予約は不要です。','You can browse without a reservation.')} ${closureMessage(true)}</p>
  <div class="subgroup">${external(catalog.visit.map,icontext('pin',l('네이버 지도','NAVER地図','Naver Map')),'key green map') }${go('calendar',icontext('cal',calendarLabel()))}</div>
  <div class="shopInfo">${go('eventList',meetingLabel()+'　›','touch')}${go('contact',label('contact')+'　›','touch')}</div>`
}
function contact(){
 return `<div class="notes"><img alt="" src="${dog}"><div><h3>${l('개띠랑 책공방','Gaeddirang 本の工房','Gaeddirang Books')}</h3><p>${l('두루쓰기와 책공방 모임은 책공방 인스타그램으로, 출판과 판권 이야기는 메일로 보내 주세요.','集まりのお問い合わせは書店のInstagramへ。出版・版権のご相談はメールでどうぞ。','For visits or events, message our bookshop on Instagram. For publishing and rights, please email us.')}</p></div></div>
   ${copyline(l('출판·판권·도서전','出版・版権・ブックフェア','Publishing, rights & book fairs'),'gaeddirang085@naver.com')}
   ${copyline(l('출판사 인스타그램','出版社のInstagram','Publisher on Instagram'),'@gaeddirangverse')}
   ${copyline(l('책공방 방문·모임 안내','ご来店・集まりのお問い合わせ','Bookshop visits & events'),'@gaeddirang0bbang')}
   ${contactLinks(null,false)}
   <div class="subgroup">${go('visit',icontext('pin',label('visit')))}${go('books',icontext('books',label('books')),'key green')}</div>`
}
function show(act){
 let title,ico,body
 const num=Number(act.replace(/^\D+/,''))
 if(isList(act)){shelf=act;title=shelfName(act);ico='books';body=library(act)}
 else if(/^book\d+$/.test(act)){title=label('books');ico='books';body=bookDetail(num)}
 else if(caseIds.includes(act)){title=caseName();ico='books';body=casePage(act)}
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
