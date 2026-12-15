// The bibliography includes work outside the shop. Only stocked titles open a purchase page.
const workGallery=(()=>{
 let category='design'
 const previous=()=>[
  {person:0,cover:'gaeddirang_korea_bread_odyssey',title:'대한민국 빵집 대장정',year:'2026',
   role:l('개띠랑 글·앞뒤 표지 일러스트 · 청림Life','Gaeddirang 文・表裏の表紙イラスト · 청림Life','Writing and front & back cover illustration by Gaeddirang · 청림Life')},
  {person:0,cover:'gaeddirang_quit_company_bakery_parttimer',title:'회사 버리고 어쩌다 빵집 알바생',year:'2022',
   role:l('개띠랑 글·그림','Gaeddirang 文・絵','Writing and art by Gaeddirang')},
  {person:1,cover:'dasom_snapshot_emotion',title:'순간 포착! 이 감정, 대체 뭔데?!',year:'2025',
   role:l('이다솜 글·그림','イ・ダソム 文・絵','Writing and art by Dasom Lee')},
  {person:2,cover:'duru_night_snow_erased_edges',title:'밤새 내린 눈이 세상의 모서리를 모두 지웠다',year:'2024',
   role:l('두루 공저','ドゥル 共著','Co-written by Duru')},
  {person:2,cover:'duru_family_cant_tell',title:'가족이어서 할 수 없는 이야기',
   role:l('두루 외 11인 공저','ドゥルほか11名の共著','Co-written by Duru and eleven other authors')},
  {person:2,cover:'duru_you_should_write_too',title:'당신도 썼으면 좋겠다.',year:'2025',
   role:l('두루 글 · 그런의미에서 9월의 작가 기획전 에세이','ドゥル 文・9月の作家展のエッセイ','Exhibition essay by Duru · September featured writer')}
 ]
 const worksLabel=()=>l('작업 전시','制作実績','Our work')
 const credits=()=>[
  [0,'2023',l('개띠랑 · 화성시도서관 소식지 《풍경》 기고','Gaeddirang・華城市図書館の広報誌『풍경』に寄稿','Gaeddirang · Contributor to 풍경, the Hwaseong City Libraries newsletter')],
  [1,'2025',l('이다솜 · 화성시도서관 소식지 《풍경》 겨울호 기고','イ・ダソム・華城市図書館の広報誌『풍경』冬号に寄稿','Dasom Lee · Winter issue of 풍경, the Hwaseong City Libraries newsletter')]
 ]
 const notes=n=>credits().filter(([person])=>n==null||person===n).map(([,year,line])=>`<p class="workNote">${year}　${line}</p>`).join('')
 const byAuthor=n=>{
  const list=previous().filter(b=>b.person===n)
  return `<h3 class="creditLabel">${l('다른 책과 글','その他の参加作品','Further credits')}</h3>`+
   list.map(b=>`<div class="earlier"><img loading="lazy" alt="" src="/assets/books/${b.cover}.jpg"><b lang="ko">${b.title}</b><small>${b.role}</small></div>`).join('')+notes(n)
 }
 function entrance(){
   return `<a class="intoWorks" href="/bookshop/#gallery/${languages[lang]}">${icon('books')} <b>${worksLabel()}</b> <span>${l('편집·디자인·제작','編集・装丁・制作','Editing, design & production')}</span><strong>›</strong></a>`
 }
 function design(){
  const book=(slug,year,role,copy)=>{
   const i=catalog.books.findIndex(b=>b.slug===slug)
   const b=catalog.books[i]
   return {i,cover:covers[i],title:b.title,year,role,copy}
  }
  const bread=previous()[0]
  return [
   book('moongori','2026',
    l('기획 · 편집 · 북디자인 · 출판','企画・編集・装丁・出版','Editorial direction, design & publishing'),
    l('신태림 작가의 단편 여섯 편에 작가가 직접 만든 노래를 한 곡씩 짝지었습니다. 책을 펼치면 소설과 음악을 함께 만납니다.','シン・テリムの短編六作に、作家自身の曲を一曲ずつ組み合わせた短編集です。','We paired each of Shin Taerim’s six short stories with a song by the author. Open the book to read and listen.')),
   {...bread,cover:'/assets/books/'+bread.cover+'.jpg',
    copy:l('작가 개띠랑이 전국 빵집을 찾아다니며 쓴 책입니다. 앞표지에서 뒤표지까지, 길에서 만난 빵을 그렸습니다.','各地のパン屋を訪ねたGaeddirangの一冊。旅で出会ったパンを表紙と裏表紙に描きました。','Gaeddirang visited bakeries across Korea, then drew the breads from those trips for both covers.')},
   book('duru_toward_outside_of_depression','2023',
    l('표지 디자인 · 그림','表紙デザイン・絵','Cover design & illustration'),
    l('두루가 우울의 바깥으로 걸음을 떼며 쓴 글에 개띠랑이 그림을 그렸습니다. 표지 디자인도 맡았습니다.','ドゥルの文章にGaeddirangが絵を添え、表紙もデザインしました。','Duru wrote about taking small steps through depression. Gaeddirang illustrated the book and designed its cover.'))
  ]
 }
 const joint=()=>[
  ['2026','우당탕탕 흥업초 마음탐험대!','우당탕탕 호저초 마음탐험대!',
   l('문막교육도서관 · 원고 편집, 디자인, 인쇄','文幕教育図書館・原稿編集、デザイン、印刷','Munmak Education Library · Editing, design & printing'),
   l('두 학교 어린이들이 다섯 가지 감정을 글과 두 컷 만화로 표현했습니다. 수업에서 나온 글과 그림을 학교별로 묶어 두 권의 문집을 만들었습니다.','二校の子どもたちが五つの気持ちを文章と二コマ漫画で表現。授業で生まれた作品を学校ごとに一冊にまとめました。','Children at two schools explored five emotions in words and two-panel comics. We taught the workshops and made one anthology for each school.')],
  ['2026',l('숲숲학교 〈숲의 문장들〉','森の学校 〈숲의 문장들〉','Forest workshops 〈숲의 문장들〉'),'',
   l('경기상상캠퍼스 · 수업 기획, 편집과 디자인','京畿想像キャンパス・企画、編集、デザイン','Gyeonggi Sangsang Campus · Workshops, editing & design'),
   l('봄학기 열 번의 산책과 글쓰기 끝에 아홉 권의 책이 나왔습니다. 같은 숲을 걸어도 저마다 다른 장면을 책 안에 남겼습니다.','春の十回の講座で、同じ森を歩き、書き、それぞれの視点から九冊の本が生まれました。','Ten spring workshops, nine individual books. Each writer took a different scene home from the same forest.')],
  ['2025','감정을 쓰다, 나를 만나다','',
   l('대림도서관 · 원고 편집, 표지·내지 디자인, 인쇄용 파일 제작','大林図書館・編集、表紙と本文のデザイン、入稿データ作成','Daerim Library · Editing, cover and interior design, print preparation'),
   l('두루가 진행한 마음기록공작소 5기에서 시민들이 쓴 마음 기록을 한 권으로 엮었습니다.','ドゥルが進行した第5期の講座で、市民が綴った心の記録を一冊にまとめました。','We edited the personal reflections written in Duru’s fifth community writing group into a single volume.')]
 ]
 const tabs=()=>[
  ['all',l('전체','すべて','All')],['design',l('책 디자인','装丁・挿絵','Book design')],
  ['joint',l('기관 협업','団体との制作','Partnerships')],['press',l('책과 카드','本とカード','Books & cards')],
  ['more',l('다른 책과 글','その他の著作','Other credits')]
 ]
 const designRow=b=>`<article class="folio"><div class="plate"><img src="${b.cover}" alt=""></div><div>
  <small>${b.year}</small><h3 lang="ko">${b.title}</h3><b>${b.role}</b><p>${b.copy}</p>
  ${b.i!=null?buttons('book'+b.i,l('책 펼치기','本を開く','Open book')+'　›','textLink'):external('https://ch.yes24.com/Article/Details/81852',l('작가 인터뷰 · 한국어','インタビュー・韓国語','Interview · Korean')+' ↗','textLink')}</div></article>`
 function collection(key){
  if(key==='design')return `<div class="folioGrid">${design().map(designRow).join('')}</div>`
  if(key==='joint')return `<div class="jointGrid">${joint().map(([year,t,t2,role,copy])=>`<article><time>${year}</time><div><h3>${t}${t2?'<br>'+t2:''}</h3><b>${role}</b></div><p>${copy}</p></article>`).join('')}</div>`
  if(key==='press')return `<div class="pressGrid">${catalog.books.map((b,i)=>buttons('book'+i,`<img loading="lazy" src="${covers[i]}" alt=""><b lang="ko">${b.title}</b><small>${txt(b.by)}</small>`)).join('')}</div>`
  return `<div class="pressGrid">${previous().map(b=>`<article><img loading="lazy" src="/assets/books/${b.cover}.jpg" alt=""><b lang="ko">${b.title}</b><small>${b.role}${b.year?' · '+b.year:''}</small></article>`).join('')}</div>${notes()}`
 }
 function results(){
  return tabs().slice(1).filter(([key])=>category==='all'||key===category).map(([key,label])=>
   `<section data-collection="${key}"><h2>${label}</h2>${collection(key)}</section>`).join('')
 }
 function filter(button){
  category=button.dataset.works
  front.querySelectorAll('[data-works]').forEach(b=>b.setAttribute('aria-pressed',b===button?'true':'false'))
  front.querySelector('.collections').innerHTML=results()
 }
 function render(){
   return `<div class="stopHeading"><h1>${icontext('books',worksLabel())}</h1>${buttons('contact',l('제작 문의','制作のご相談','Work with us')+'　›','textLink')}</div>
   <div class="folioNav" role="group" aria-label="${worksLabel()}">${tabs().map(([key,label])=>`<button type="button" aria-pressed="${key===category}" data-works="${key}">${label}</button>`).join('')}</div>
   <div class="collections">${results()}</div>`
 }
 return {render,entrance,byAuthor,filter}
})()
