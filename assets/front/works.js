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
  duru_anxiety_night_walk:l('글　장두루 · 편집·디자인　개띠랑과 두루','文　ドゥル、編集・デザイン　Gaeddirang、ドゥル','Written by Duru · Edited and designed by Gaeddirang and Duru'),
  moongori:l('글·음악　신태림 · 기획·편집·북디자인　출판사 개띠랑','文・音楽　シン・テリム、企画・編集・装丁　Gaeddirang','Stories and music by Shin Taerim · Editing and design by Gaeddirang Press'),
  duru_toward_outside_of_depression:l('글·편집　두루 · 그림·표지 디자인　개띠랑','文・編集　ドゥル、絵・表紙デザイン　Gaeddirang','Written and edited by Duru · Art and cover design by Gaeddirang')
 }[slug]||'')
 const intro=()=>`<div class="studioShelf"><div>
  <p>${l('개띠랑에서 펴내는 책은 대부분 직접 디자인합니다.','私たちが出版する本のほとんどを、自分たちでデザインしています。','We design most of the books we publish.')}</p>
  <span>${l('교실에서 쓴 시와 두 컷 만화, 도서관에서 모은 시민들의 에세이를 책으로 엮어 왔어요.','教室で書いた詩や二コマ漫画、図書館で集めた市民のエッセイも本にしてきました。','We also make books with schools and libraries, from student poems and two-panel comics to essays by local residents.')}</span></div>
  <div class="jacketLine">${['gaeddirang_baekbbang1','duru_anxiety_night_walk','dasom_all_emotions_atlas','moongori','duru_toward_outside_of_depression'].map(slug=>{
   const i=catalog.books.findIndex(b=>b.slug===slug)
   if(i<0)return ''
   return buttons('book'+i,`<img src="${covers[i]}" lang="ko" alt="${catalog.books[i].title}">`)
  }).join('')}</div></div>`
 const pressName=()=>l('출판사 개띠랑','出版社ケッティラン（개띠랑）','Gaeddirang Press')
 const illustrator=()=>l('작가 개띠랑','作家 Gaeddirang','Gaeddirang (artist)')
 const dasom=()=>l('이다솜','イ・ダソム','Dasom Lee')
 const duru=()=>l('두루','ドゥル','Duru')
 const park=()=>l('박지현(아홉프레스)','パク・ジヒョン（아홉프레스）','Park Jihyeon (아홉프레스)')
 const schoolCredits=pupils=>[
  [l('글·그림','文・絵','Words and art'),pupils],
  [l('감정 글쓰기','気持ちを書く授業','Writing workshop'),dasom()],
  [l('만화·책 만들기','漫画と本作りの授業','Comics and bookmaking'),illustrator()],
  [l('편집·디자인·인쇄','編集・デザイン・印刷','Editing, design and print'),pressName()]
 ]
 const schools=()=>[
  {id:'hojeo',year:2026,partner:l('문막교육도서관 · 호저초등학교','文幕教育図書館・호저초등학교','Munmak Education Library · Hojeo Elementary School'),
   title:'우당탕탕 호저초 마음탐험대!',ko:true,
   photos:[
    ['hojeo-nl',l('국립중앙도서관에 등록된 호저초 앞표지 일부','韓国国立中央図書館の登録画像、表紙の一部','Partial cover from the National Library of Korea'),l('앞표지 일부','表紙の一部','Cover detail')],
    ['hojeo',l('호저초 어린이들의 글과 그림을 엮은 노란색 문집','호저초등학교の子どもたちの文章と絵を収めた黄色い本','Yellow cover of the Hojeo pupils’ anthology'),l('책 목업','装丁見本','Book mockup')]],
   body:l('아이들이 매일 다니는 학교에서 마음 탐험이 시작됩니다. 세 학년 어린이의 글과 그림을 한 권으로 엮어 출간기념회에서 함께 펼쳤습니다.','冒険の出発点は、毎日通う学校です。三つの学年の子どもたちの文と絵を一冊にまとめ、出版のお祝いで一緒に開きました。','The adventure begins in a familiar place, the children’s own school. Three grades shared their stories and drawings in one volume and opened it together at the launch.'),
   people:schoolCredits(l('호저초등학교 4·5·6학년','호저초등학교 4・5・6年生','Hojeo pupils in grades 4, 5 and 6'))},
  {id:'heungeop',year:2026,partner:l('문막교육도서관 · 흥업초등학교','文幕教育図書館・흥업초등학교','Munmak Education Library · Heungeop Elementary School'),
   title:'우당탕탕 흥업초 마음탐험대!',ko:true,
   photos:[['heungeop',l('흥업초 어린이들이 함께 만든 문집의 하늘색 앞표지 시안','흥업초등학교の子どもたちの文集の水色の表紙案','Sky-blue cover proposal for the Heungeop class book'),l('앞표지 시안','表紙案','Cover proposal')]],
   body:l('기쁨, 분노, 당황, 슬픔, 응원. 여섯 번의 수업에서 만난 다섯 가지 마음이 책의 다섯 장이 됐습니다. 한 반의 글과 두 컷 만화를 모았습니다.','喜び、怒り、戸惑い、悲しみ、応援。六回の授業で出会った五つの気持ちが、文章と二コマ漫画で綴る五つの章になりました。','Joy, anger, embarrassment, sadness and encouragement became the five chapters of this class book. It brings together stories and two-panel comics from six workshops.'),
   people:schoolCredits(l('흥업초등학교 4학년 1반','흥업초등학교 4年1組','Heungeop pupils in grade 4, class 1'))},
  {id:'poems',year:2026,partner:l('경기도화성오산교육지원청','京畿道華城烏山教育支援庁','Hwaseong Osan Office of Education'),
   title:l('열 학교의 시가 두 권의 책으로','十校の詩から生まれた二冊','Ten schools, two poetry collections'),
   photos:[
    ['elementary-front',l('어린이 그림 다섯 점이 실린 초등편 내 마음의 날씨 앞표지','小学生編『내 마음의 날씨』の表紙','Elementary anthology 내 마음의 날씨, digital cover'),'내 마음의 날씨'],
    ['middle-front',l('학생 공동시집 중등편 아직 자라는 중입니다 앞표지','中学生編『아직 자라는 중입니다』の表紙','Middle school anthology 아직 자라는 중입니다, digital cover'),'아직 자라는 중입니다']
   ],
   body:l('초등학생 123명과 중학생 145명이 시를 썼습니다. 10월 31일 출판기념회에서 두 권을 함께 펼쳤습니다.','小学生123人と中学生145人が詩を書きました。10月31日の出版記念会で二冊を一緒に開きました。','123 elementary pupils and 145 middle school students wrote poems. Both volumes were presented at the book launch on 31 October.'),
   lines:[
    [l('초등편','小学生編','Elementary'), '마루초 · 서경초 · 양감초 · 청연초 · 치동초'],
    [l('중등편','中学生編','Middle school'),'동탄목동중 · 신백중 · 예당중 · 치동중 · 화성중']
   ],
   people:[
    [l('동시','子どもの詩','Poems'),l('초등학교 5곳의 어린이들','小学校5校の児童','Children from five elementary schools')],
    [l('시·그림','詩・絵','Poems and art'),l('중학교 5곳의 학생들','中学校5校の生徒','Students from five middle schools')],
    [l('초등 동시 수업','小学生の詩の授業','Elementary workshops'),dasom()],
    [l('중등 수업·원고 검수','中学生の授業・原稿確認','Middle school workshops and manuscript review'),duru()],
    [l('수업 보조·디자인·조판','授業補助・表紙デザイン・組版','Classroom support, design and typesetting'),illustrator()],
    [l('발행','発行','Publisher'),pressName()]
   ]}
 ]
 const libraries=()=>[
  {id:'forest',year:2026,partner:l('경기상상캠퍼스 · 숲숲학교','京畿想像キャンパス・森の学校','Gyeonggi Sangsang Campus · Forest School'),
   title:'숲의 문장들',ko:true,
   photos:[
    ['forest-spring',l('나무 테이블에 나란히 놓인 나의 감사 108 문장집과 봄 문집 숲의 문장들','木の机に並んだ記録帳と春の文集『숲의 문장들』','Spring writing journal and the anthology 숲의 문장들 on a wooden table'),l('봄 문집과 기록장','春の文集と記録帳','Spring anthology and journal')],
    ['forest-anthologies',l('성과공유회 발표 자료의 봄·가을 공동문집 두 권','発表資料に掲載された春と秋の文集の表紙','Spring and autumn anthology covers in the project slides'),l('봄·가을 문집 표지','春と秋の表紙','Anthology covers')],
    ['forest-fall',l('쓰는 손을 표지에 담은 가을학기 나의 감사 108 문장집','書く手を表紙にした秋の記録帳','Autumn writing journal with a hand holding a pen on its cover'),l('가을 기록장','秋の記録帳','Autumn journal')]
   ],
   body:l('같은 숲을 걸어도 기억에 남는 장면은 달랐습니다. 봄에는 아홉 권, 가을에는 여섯 권의 개인 책이 나왔습니다. 두 계절의 글을 모아 공동문집도 한 권씩 엮었습니다.','同じ森を歩いても心に残る景色は人それぞれ。春は九冊、秋は六冊の個人作品が生まれ、季節ごとにみんなの文集も一冊ずつ作りました。','Everyone walked the same forest and remembered different scenes. The writers made nine individual books in spring and six in autumn, plus one shared anthology each season.'),
   people:[
    [l('글과 기록','文章と記録','Writing and journals'),l('숲숲학교 봄·가을 참여 작가들','春と秋の参加者','The spring and autumn groups')],
    [l('숲 해설·감정 기록','森の案内・感情の記録','Forest walks and reflection'),dasom()],
    [l('드로잉·편집 디자인 수업','ドローイング・編集デザインの授業','Drawing and editorial design workshops'),illustrator()],
    [l('기획·글쓰기 수업','企画・執筆指導','Planning and writing workshops'),duru()],
    [l('책 만들기 지도','本作りの指導','Bookmaking workshops'),park()],
    [l('108 문장집 공동 기획','記録帳の共同企画','Journal planning'),l('개띠랑 · 박지현','Gaeddirang、パク・ジヒョン','Gaeddirang and Park Jihyeon')]
   ]},
  {id:'daerim5',year:2025,partner:l('영등포구립 대림도서관 · 기록공작소 5기','大林図書館・記録工房 第5期','Daerim Library · Writing workshop 5'),
   title:'감정을 쓰다, 나를 만나다',ko:true,
   photos:[
    ['daerim5-cover',
     l('분홍색과 연보라색이 어우러진 《감정을 쓰다, 나를 만나다》 실물 앞표지. 오른쪽에 아홉 작가의 이름이 적혀 있습니다.',
       '『감정을 쓰다, 나를 만나다』の実物の表紙。淡いピンクと紫の右側に九人の書き手の名前が並びます。',
       'The printed cover of 감정을 쓰다, 나를 만나다 in soft pink and lilac, with the nine writers’ names on the right.'),
     l('실물 앞표지 보기','実物の表紙を見る','View the printed cover')]
   ],
   body:l('시민들이 자기 마음을 쓰고 고친 글을 한 권의 에세이집으로 엮었습니다. 도서관에서 열린 출판기념회에서는 저자들이 직접 자기 문장을 낭독했습니다.','市民が自分の気持ちを何度も書き直し、一冊のエッセイ集にまとめました。図書館での出版記念会では書き手自身が朗読しました。','Residents wrote and revised essays about their inner lives. We brought the essays together in a collection that the authors read from at the library launch.'),
   people:[
    [l('글','執筆','Writers'),'김율 · 김진 · 무아 · 보라 · 샐리 · 써니 · 윤하나 · 진화 · 햇빛나 지연'],
    [l('기획','企画','Planning'),'이민지'],
    [l('글쓰기·퇴고 지도','執筆と推敲の指導','Writing and revision'),duru()],
    [l('편집디자인','編集デザイン','Editorial design'),l('두루 · 개띠랑','ドゥル、Gaeddirang','Duru and Gaeddirang')],
    [l('출판제작','出版制作','Production'),pressName()],
    [l('발행','発行','Publisher'),l('영등포구립 대림도서관','大林図書館','Daerim Library')]
   ]},
  {id:'daerim6',year:2026,partner:l('영등포구립 대림도서관 · 기록공작소 6기','大林図書館・記録工房 第6期','Daerim Library · Writing workshop 6'),
   title:'나의 계절도감',ko:true,
   body:l('여덟 번의 만남 동안 참여자들이 글과 이미지로 각자의 계절을 기록했습니다. 완성된 원고는 도서관에 모였습니다.','八回の集まりで、参加者がそれぞれの季節を文章と画像にしました。原稿をまとめて図書館に届けました。','Over eight sessions, writers recorded the seasons in words and images. Their manuscripts were collected and delivered to the library.'),
   status:l('ISBN에 등록된 발행 예정일은 2026년 12월 17일입니다.','ISBN登録上の発行予定日は2026年12月17日です。','The ISBN record lists 17 December 2026 as the planned publication date.'),
   people:[
    [l('글·이미지','文章・画像','Writing and images'),l('기록공작소 6기 참여 작가들','第6期の参加者','Writers in the sixth group')],
    [l('수업 기획·진행','講座の企画・進行','Workshop design and facilitation'),duru()],
    [l('질문 기록장 제작','記録ノート制作','Writing journal'),pressName()],
    [l('등록 발행처','登録発行者','Publisher of record'),l('영등포문화재단','永登浦文化財団','Yeongdeungpo Cultural Foundation')]
   ]}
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
 const creditRows=(pairs,cls)=>`<dl class="${cls}">${pairs.map(([key,text])=>`<div><dt>${key}</dt><dd>${text}</dd></div>`).join('')}</dl>`
 const photoPath=key=>'/assets/works/'+key+'.webp'
 const seasons=()=>`<section class="seasonTitles">
   <h3>${l('봄에 쓴 아홉 권의 책','春に生まれた九冊','Nine books from the spring group')}</h3>
   <p>${l('숲숲학교에 모인 아홉 작가가 같은 봄을 저마다 다른 책으로 남겼습니다. 표지를 눌러 한 권씩 만나보세요.','同じ春を過ごした九人が、それぞれの一冊を作りました。表紙をタップしてご覧ください。','Nine writers spent the spring together and each made a different book. Select a cover for a closer look.')}</p>
   <div class="leafRow">${[
    ['spring-01',136,199,'이제야 안부를 묻는다. 지나온 나의 날들에게 · 안영애'],['spring-02',113,199,l('석양과 나무를 담은 표지','夕暮れの木の表紙','Trees at sunset')],['spring-03',138,200,'어쩌면 나는'],['spring-04',140,199,'일상의 문을 열다'],['spring-05',136,199,'나는 언제 웃고 있었지? · 엄인용'],['spring-06',912,1350,'꽃은 컬러로 말한다 · 장지은'],['spring-07',137,200,'어쩌면 당신 vol.2'],['spring-08',121,199,l('나뭇가지 사이 파란 하늘','青空と木の枝','Branches against a blue sky')],['spring-09',135,199,'나 사용설명서']
   ].map(([k,w,h,name],i)=>`<button type="button" aria-haspopup="dialog" data-case-image="${k}" aria-label="${i+1} · ${name}"><img loading="lazy" decoding="async" width="${Math.round(170*w/h)}" height="170" alt="${name}" src="${photoPath(k)}"><span>0${i+1}</span></button>`).join('')}</div>
 </section>`

 const casePhotos=photos=>`<div class="casePhotos">${photos.map(([key,description,label])=>`
   <button type="button" data-case-image="${key}" aria-haspopup="dialog" aria-label="${l('크게 보기','拡大する','Enlarge')} · ${description}">
    <img loading="lazy" decoding="async" src="${photoPath(key)}" alt="${description}">
    <span>${label} <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M10 6v8M6 10h8"/></svg></span>
   </button>`).join('')}</div>`
 const identifiers={hojeo:'979-11-999244-7-5',heungeop:'979-11-999244-0-6',daerim5:'979-11-987091-7-2',daerim6:'979-11-996430-5-5'}
 const cases=items=>`<div class="caseList">${items.map(x=>`<article class="caseEntry${x.id==='hojeo'||x.id==='heungeop'?'':' wide'}" data-project="${x.id}">
   ${x.photos?casePhotos(x.photos):''}
   <div class="caseText">
    <div class="casePartner"><time>${x.year}</time> ${x.partner}</div>
    <h3${x.ko?' lang="ko"':''}>${x.title}</h3><p>${x.body}</p>
    ${x.lines?creditRows(x.lines,'poetry'):''}
    ${x.status?`<p class="pubStatus">${x.status}</p>`:''}
    ${identifiers[x.id]?`<small class="reg">ISBN ${identifiers[x.id]}</small>`:''}
   </div>
   <div class="caseTeam">
    <h4>${l('함께 만든 사람들','一緒に作った人たち','Who made it')}</h4>
    ${creditRows(x.people,'makers')}
   </div>
  </article>${x.id==='forest'?seasons():''}`).join('')}</div>`
 function enlarge(button){
   const project=button.closest('.caseEntry,.seasonTitles')
   const modal=document.createElement('dialog')
   modal.className='workPhotoDialog'
   modal.setAttribute('aria-labelledby','workPhotoTitle')
   modal.innerHTML=`<div><h2 id="workPhotoTitle"></h2><button type="button" class="close" aria-label="${l('닫기','閉じる','Close')}" autofocus>×</button></div>`
   const key=button.dataset.caseImage
   const img=button.querySelector('img').cloneNode()
   const isSmall=key.startsWith('spring-')&&key!=='spring-06'
   const caption=project.matches('.seasonTitles')?img.alt:project.querySelector('h3').textContent+' · '+button.querySelector('span').textContent.trim()
   modal.querySelector('h2').textContent=caption
   // A print-quality file may have a small shelf thumbnail. Size the viewer from the actual image.
   img.removeAttribute('width')
   img.removeAttribute('height')
   if(isSmall)modal.querySelector('h2').textContent+=' · '+l('미리보기','プレビュー','Preview')
   img.loading='eager'
   img.removeAttribute('decoding')
   const frame=document.createElement('div')
   frame.className='photoFrame'
   frame.append(img)
   modal.append(frame)
   modal.querySelector('.close').onclick=()=>modal.close()
   if(!isSmall){
     const zoom=document.createElement('button')
     zoom.type='button'
     zoom.className='zoomPhoto'
     const larger=l('원본 크기로 보기','原寸で見る','View at full size')
     const smaller=l('화면에 맞추기','画面に合わせる','Fit to screen')
     zoom.textContent=larger
     zoom.onclick=()=>{
       const full=frame.classList.toggle('fullSize')
       zoom.textContent=full?smaller:larger
       frame.tabIndex=full?0:-1
       if(!full)frame.scrollTo(0,0)
     }
     modal.append(zoom)
     // Only offer enlargement when the file has more detail than the fitted view.
     img.decode().then(()=>{
       if(modal.open&&!frame.classList.contains('fullSize')&&img.clientWidth>=img.naturalWidth)zoom.remove()
     }).catch(()=>zoom.remove())
   }
   modal.addEventListener('click',e=>{if(e.target===modal)modal.close()})
   modal.addEventListener('close',()=>{
     modal.remove()
     if(button.isConnected)button.focus({preventScroll:true})
   },{once:true})
   document.body.append(modal)
   modal.showModal()
 }

 const shelves=(kind,omitFeatured)=>`<div class="pressGrid">${catalog.books.map((b,i)=>{
  if(b.kind!==kind||omitFeatured&&featured.includes(b.slug))return ''
  return buttons('book'+i,`<img loading="lazy" src="${covers[i]}" alt=""><b lang="ko">${b.title}</b><small> ${txt(b.by)}</small>${omitFeatured&&edition(b.slug)?'<small class="edition">'+edition(b.slug)+'</small>':''}`)
 }).join('')}</div>`
 const smallHeading=text=>`<h3 class="subShelf">${text}</h3>`
 function collection(key){
  if(key==='schools')return cases(schools())
  if(key==='joint')return `<nav class="collectionJump" aria-label="${l('기관별 작업','団体別の作品','By partner')}">
   <a href="#gallery/${languages[lang]}/joint/forest">${l('숲숲학교','森の学校','Forest School')} ↓</a>
   <a href="#gallery/${languages[lang]}/joint/daerim5">${l('대림도서관','大林図書館','Daerim Library')} ↓</a>
  </nav>`+cases(libraries())+workshopCases()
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
 function select(key){
   category=tabs().some(([k])=>k===key)?key:'all'
 }
 const current=()=>category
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
 return {render,entrance,byAuthor,filter,credit,enlarge,select,current}
})()
