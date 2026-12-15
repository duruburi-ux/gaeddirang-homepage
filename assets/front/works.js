// The bibliography includes work outside the shop. Only stocked titles open a purchase page.
const workGallery=(()=>{
 let category='all'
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
 const featured=['duru_anxiety_night_walk','moongori','duru_toward_outside_of_depression']
 const credit=slug=>({
  duru_anxiety_night_walk:l('편집·디자인　개띠랑과 두루','編集・デザイン　Gaeddirang、ドゥル','Edited and designed by Gaeddirang and Duru'),
  moongori:l('기획·편집·북디자인　개띠랑','企画・編集・装丁　Gaeddirang','Editorial direction and book design by Gaeddirang'),
  duru_toward_outside_of_depression:l('표지 디자인·그림　개띠랑 · 편집　두루','表紙デザイン・絵　Gaeddirang、編集　ドゥル','Cover design and illustration by Gaeddirang · Edited by Duru')
 }[slug]||'')
 const intro=()=>`<div class="studioShelf"><div>
  <p>${l('개띠랑에서 펴내는 책은 대부분 직접 디자인합니다.','私たちが出版する本のほとんどを、自分たちでデザインしています。','We design most of the books we publish.')}</p>
  <span>${l('교실에서 쓴 시, 두 컷 만화, 도서관에서 모은 시민들의 에세이도 한 권씩 엮어 왔어요.','教室で書いた詩や二コマ漫画、図書館で集めた市民のエッセイも本にしてきました。','We also make books with schools and libraries, from student poems and two-panel comics to essays by local residents.')}</span></div>
  <div class="jacketLine">${['gaeddirang_baekbbang1','duru_anxiety_night_walk','dasom_all_emotions_atlas','moongori','duru_toward_outside_of_depression'].map(slug=>{
   const i=catalog.books.findIndex(b=>b.slug===slug)
   if(i<0)return ''
   return buttons('book'+i,`<img src="${covers[i]}" lang="ko" alt="${catalog.books[i].title}">`)
  }).join('')}</div></div>`
 const schools=()=>[
  {year:2026,partner:l('경기도화성오산교육지원청','京畿道華城烏山教育支援庁','Hwaseong Osan Office of Education'),
   title:l('열 학교의 시, 초등과 중등 두 권으로','十校の詩を小学生と中学生の二冊に','Ten schools, two poetry collections'),
   role:l('시 창작 수업 · 시와 그림 대조 · 내지 편집·디자인','詩の授業・詩と絵の照合・本文の編集とデザイン','Poetry workshops, matching poems to artwork, editing and page design'),
   body:l('〈학교로 찾아가는 독서인문교육 시 창작 프로젝트〉에서 이다솜은 초등학교 다섯 곳, 두루는 중학교 다섯 곳을 찾았습니다. 학생들이 쓴 시와 그림을 짝지어 초등과 중등 시집의 내지를 각각 디자인했습니다.','詩の訪問授業で、イ・ダソムは小学校五校、ドゥルは中学校五校へ。詩と絵を一組ずつ確かめ、小学生と中学生で異なる紙面をデザインしました。','Dasom Lee visited five elementary schools and Duru visited five middle schools. We matched the students’ poems with their artwork and designed a different page layout for each collection.'),
   lines:[
    [l('초등 동시집','小学生の詩集','Elementary poetry'),l('그림과 시가 한눈에 들어오도록 밝고 생동감 있게 구성했습니다.','絵と詩が一緒に目に入る、リズムのある紙面に。','The artwork and poems share the page in a playful layout.')],
    [l('중등 현대시집','中学生の詩集','Middle school poetry'),l('시의 한 행 한 행을 따라 읽을 수 있도록 차분하게 구성했습니다.','一行ずつじっくり読める、落ち着いた紙面に。','A quieter layout invites readers to follow each poem line by line.')]
   ]},
  {year:2026,partner:l('문막교육도서관 · 흥업초등학교','文幕教育図書館・흥업초등학교','Munmak Education Library · Heungeop Elementary School'),
   title:'우당탕탕 흥업초 마음탐험대!',ko:true,
   role:l('글쓰기와 두 컷 만화 수업 · 원고 편집 · 디자인 · 인쇄','文章と二コマ漫画の授業・原稿編集・デザイン・印刷','Writing and comics workshops, editing, design and printing'),
   body:l('4학년 한 반이 쓴 글과 두 컷 만화를 기쁨, 분노, 당황, 슬픔, 응원으로 나누었습니다. 여섯 번의 수업에서 만난 다섯 가지 감정이 책의 다섯 장이 됐습니다.','小学四年生の一クラスが書いた文章と二コマ漫画を、喜び、怒り、戸惑い、悲しみ、応援に分けました。六回の授業で出会った五つの気持ちが五つの章になりました。','One fourth-grade class wrote stories and drew two-panel comics. Five feelings from six workshops became five chapters in the class book.')},
  {year:2026,partner:l('문막교육도서관 · 호저초등학교','文幕教育図書館・호저초등학교','Munmak Education Library · Hojeo Elementary School'),
   title:'우당탕탕 호저초 마음탐험대!',ko:true,
   role:l('감정 표현 수업 · 원고 편집 · 표지와 내지 디자인 · 인쇄','感情表現の授業・原稿編集・表紙と本文のデザイン・印刷','Workshops, editing, cover and interior design, printing'),
   body:l('책을 펼치면 아이들이 매일 다니는 학교에서 탐험이 시작됩니다. 4·5·6학년 어린이의 글과 그림을 한 권으로 묶고, 출간기념회에서 함께 책을 펼쳤습니다.','本を開くと、いつもの校舎から探検が始まります。四、五、六年生の文章と絵を一冊にまとめ、出版のお祝いで一緒に開きました。','The adventure starts in a familiar place, the children’s own school. Fourth, fifth and sixth graders saw their writing and drawings bound together at the book launch.')}
 ]
 const libraries=()=>[
  {year:2025,partner:l('영등포구립 대림도서관 · 기록공작소 5기','大林図書館・記録工房 第5期','Daerim Library · Writing workshop 5'),
   title:'감정을 쓰다, 나를 만나다',ko:true,
   role:l('두루 진행 · 원고 편집 · 표지와 내지 디자인 · 인쇄용 파일 제작','ドゥル 進行・原稿編集・表紙と本文のデザイン・入稿データ制作','Led by Duru · Editing, cover and interior design, print preparation'),
   body:l('시민들이 자기 마음을 쓰고 고친 글을 한 권의 에세이집으로 엮었습니다. 도서관에서 열린 출판기념회에서는 저자들이 직접 자기 문장을 낭독했습니다.','市民が自分の気持ちを何度も書き直し、一冊のエッセイ集にまとめました。図書館での出版記念会では書き手自身が朗読しました。','Residents wrote and revised essays about their inner lives. We made them into a collection that the authors read from at the library launch.')},
  {year:2026,partner:l('영등포구립 대림도서관 · 기록공작소 6기','大林図書館・記録工房 第6期','Daerim Library · Writing workshop 6'),
   title:l('나의 계절 도감 만들기','季節を記録する図鑑づくり','Making a personal field guide to the seasons'),
   role:l('두루 진행 · 기록 수업 8회 · 최종 원고 정리와 전달','ドゥル 進行・全八回・最終原稿の整理と引き渡し','Led by Duru · Eight sessions, manuscript preparation and handover'),
   body:l('참여자마다 다른 계절의 표정을 글과 이미지로 기록했습니다. 여덟 번의 만남 뒤에 각자의 기록을 모아 도서관에 전달했습니다.','参加者が見つけた季節の表情を文章と画像で記録しました。八回の講座のあと、記録をまとめて図書館に届けました。','Participants captured the seasons in words and images. After eight meetings we gathered their work and delivered the manuscripts to the library.')},
  {year:2026,partner:l('경기상상캠퍼스 · 숲숲학교','京畿想像キャンパス・森の学校','Gyeonggi Sangsang Campus · Forest School'),
   title:'숲의 문장들',ko:true,
   role:l('수업 기획과 진행 · 편집과 디자인 참여 · 아홉프레스 협업','企画・進行・編集とデザインに参加・아홉프레스と協働','Workshop planning and facilitation, editing and design with 아홉프레스'),
   body:l('같은 숲을 걸어도 기억에 남는 장면은 달랐습니다. 봄학기에는 열 번의 산책과 글쓰기로 각자의 책 아홉 권을 완성했습니다. 봄과 가을에는 참여자들의 글을 함께 엮은 문집도 만들었습니다.','同じ森を歩いても心に残る景色はそれぞれ。春学期の十回の散歩と執筆から、九冊の個人作品が生まれました。春と秋には共同の文集も作りました。','Ten spring walks and writing sessions in the same forest led to nine individual books. The spring and autumn groups also made shared anthologies.')}
 ]


 const workshopCases=()=>`<aside class="alsoMade"><h3>${l('수업에서 만든 작은 책','講座で作った小さな本','Small books made in class')}</h3>
 <ul>${[
  [l('양감초등학교 × 양감작은도서관','양감초등학교 × 양감작은도서관','Yanggam Elementary School × Yanggam Small Library'),l('사진과 글을 함께 엮는 포토북 수업','写真と文章でフォトブックを作る講座','Photo books combining images and writing')],
  [l('삼괴도서관 × 장안여자중학교','삼괴도서관 × 장안여자중학교','Samgoe Library × Jangan Girls’ Middle School'),l('식물 관찰 기록으로 만드는 작은 도감','植物の観察記録をまとめた小さな図鑑','A small field guide based on plant observations')],
  [l('대림도서관 여름 독서교실','大林図書館・夏の読書教室','Daerim Library summer reading group'),l('어린이가 감정을 표현하는 소책자','子どもたちの気持ちを綴る小冊子','A zine for children to express feelings')],
  [l('다원이음터도서관 겨울 독서교실','다원이음터도서관・冬の読書教室','Dawon Ieumteo Library winter reading group'),l('내 마음을 담은 미니북','自分の気持ちを綴るミニブック','Mini books about feelings')]
 ].map(([a,b])=>`<li><strong>${a}</strong><span>${b}</span></li>`).join('')}</ul></aside>`
 const edition=slug=>({
   gaeddirang_baekbbang1:l('3쇄 · 120 × 165 mm · 192쪽','第3刷 · 120 × 165 mm · 192頁','3rd printing · 120 × 165 mm · 192 pp.'),
   dasom_all_emotions_atlas:l('4쇄 · 유광 표지 · 164쪽','第4刷 · 光沢のある表紙 · 164頁','4th printing · Gloss cover · 164 pp.'),
   dasom_uncomfortable_is_uncomfortable:l('무광 표지 · 224쪽','マットな表紙 · 224頁','Matt cover · 224 pp.'),
   dasom_caught_my_emotion:l('리커버 · 230 × 230 mm · 64쪽','新装版 · 230 × 230 mm · 64頁','New cover edition · 230 × 230 mm · 64 pp.'),
   collective_breadful_day_needed:l('120 × 165 mm · 무광 표지','120 × 165 mm · マットな表紙','120 × 165 mm · Matt cover')
 }[slug]||'')
 const tabs=()=>[
  ['all',l('전체','すべて','All')],
  ['schools',l('학교·교육청','学校・教育庁','Schools')],
  ['joint',l('도서관·기관','図書館・団体','Libraries & partners')],
  ['design',l('책 디자인','本のデザイン','Book design')],
  ['press',l('책과 카드','本とカード','Books & cards')],
  ['more',l('다른 책과 글','その他の著作','Other work')]
 ]
 const designNotes=()=>[
  l('장두루가 밤마다 산책하듯 불안을 들여다본 산문집입니다. 원고를 다듬고 책의 모양을 정하는 일을 개띠랑과 두루가 함께했습니다.','ドゥルが不安を見つめたエッセイ集。原稿を整えるところから本のデザインまで、二人で手がけました。','Duru’s essays explore what it feels like to live with anxiety. Gaeddirang and Duru worked together on the manuscript and the design.'),
  l('신태림 작가가 쓴 단편 여섯 편에 직접 만든 노래를 한 곡씩 짝지었습니다. 읽다가 음악을 들을 수 있는 소설집입니다.','シン・テリムが書いた六つの短編に、本人の曲を一曲ずつ組み合わせた短編集です。','Each of Shin Taerim’s six stories is paired with a song by the author. Readers can pause to listen as they go.'),
  l('두루가 우울의 바깥으로 한 걸음씩 나아가며 쓴 글입니다. 작가 개띠랑이 그린 그림이 본문에서 표지까지 이어집니다.','ドゥルが一歩ずつ歩み出す日々を綴りました。作家Gaeddirangが挿絵と表紙デザインを手がけました。','Duru writes about taking small steps through depression. Gaeddirang illustrated the book and designed its cover.')
 ]
 function designs(){
  const notes=designNotes()
  return `<div class="folioGrid">${featured.map((slug,n)=>{
   const i=catalog.books.findIndex(b=>b.slug===slug)
   const openBook=l('책 펼치기','本を開く','Open book')
   const openLabel=openBook+' · '+catalog.books[i].title
   return `<article class="folio"><button type="button" data-act="book${i}" class="plate" aria-label="${openLabel}"><img src="${covers[i]}" alt=""></button><div>
    <small>${[2025,2026,2023][n]}</small><h3 lang="ko">${catalog.books[i].title}</h3><b>${credit(slug)}</b>
    <p>${notes[n]}</p>${buttons('book'+i,openBook+'　›','textLink',openLabel)}</div></article>`
  }).join('')}</div>`
 }
 const cases=items=>`<div class="caseList">${items.map(x=>`<article class="caseEntry">
   <div><time>${x.year}</time><strong>${x.partner}</strong></div>
   <div><h3${x.ko?' lang="ko"':''}>${x.title}</h3><b>${x.role}</b></div>
   <p>${x.body}</p>
   ${x.lines?`<dl>${x.lines.map(([name,copy])=>`<div><dt>${name}</dt><dd>${copy}</dd></div>`).join('')}</dl>`:''}
  </article>`).join('')}</div>`
 const shelves=(kind,omitFeatured)=>`<div class="pressGrid">${catalog.books.map((b,i)=>{
  if(b.kind!==kind||omitFeatured&&featured.includes(b.slug))return ''
  return buttons('book'+i,`<img loading="lazy" src="${covers[i]}" alt=""><b lang="ko">${b.title}</b><small> ${txt(b.by)}</small>${omitFeatured&&edition(b.slug)?'<small class="edition">'+edition(b.slug)+'</small>':''}`)
 }).join('')}</div>`
 const smallHeading=text=>`<h3 class="subShelf">${text}</h3>`
 function collection(key){
  if(key==='schools')return cases(schools())
  if(key==='joint')return cases(libraries())+workshopCases()
  if(key==='design')return designs()+smallHeading(l('개띠랑이 펴낸 다른 책','ほかの自社刊行物','More from our press'))+shelves('book',true)
  if(key==='press')return (category==='all'?'':shelves('book',false)+smallHeading(l('기록 카드','記録カード','Card decks')))+shelves('card',false)
  return `<div class="pressGrid">${previous().map(b=>`<article><img loading="lazy" src="/assets/books/${b.cover}.jpg" alt=""><b lang="ko">${b.title}</b><small>${b.role}${b.year?' · '+b.year:''}</small>
    ${b.person===0&&b.year==='2026'?external('https://ch.yes24.com/Article/Details/81852',l('작가 인터뷰 · 한국어','インタビュー・韓国語','Interview · Korean')+' ↗','textLink'):''}
   </article>`).join('')}</div>${notes()}`
 }
 function results(){
  const headings={
   schools:l('학교와 함께 만든 책','学校と作った本','Books with schools'),
   joint:l('도서관과 지역에서 모은 이야기','図書館と地域で集めた物語','Stories from libraries and the community'),
   design:l('개띠랑의 편집과 북디자인','私たちの編集と本のデザイン','Our editing and book design'),
   press:category==='all'?l('기록 카드','記録カード','Card decks'):label('books')
  }
  return tabs().slice(1).filter(([key])=>category==='all'||key===category).map(([key,name])=>
   `<section data-collection="${key}"><h2>${headings[key]||name}</h2>${collection(key)}</section>`).join('')
 }
 function filter(button){
  category=button.dataset.works
  front.querySelectorAll('[data-works]').forEach(b=>b.setAttribute('aria-pressed',b===button?'true':'false'))
  front.querySelector('.collections').innerHTML=results()
 }
 function render(){
  return `<div class="stopHeading"><h1>${icontext('books',worksLabel())}</h1>${buttons('contact',l('제작 문의','制作のご相談','Work with us')+'　›','textLink')}</div>
   ${intro()}
   <div class="folioNav" role="group" aria-label="${worksLabel()}">${tabs().map(([key,label])=>`<button type="button" aria-pressed="${key===category}" data-works="${key}">${label}</button>`).join('')}</div>
   <div class="collections">${results()}</div>`
 }
 return {render,entrance,byAuthor,filter,credit}
})()
