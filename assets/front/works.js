// The bibliography includes work outside the shop. Only stocked titles open a purchase page.
const workGallery=(()=>{
 let category='all'
 const previous=()=>[
  {person:0,cover:'gaeddirang_korea_bread_odyssey',title:'대한민국 빵집 대장정',year:'2026',
   role:l('개띠랑 글·앞뒤 표지와 포스터 그림 · 청림Life','Gaeddirang 文・表紙・裏表紙・ポスターの絵 · 청림Life','Writing, cover and poster art by Gaeddirang · 청림Life')},
  {person:0,cover:'gaeddirang_quit_company_bakery_parttimer',title:'회사 버리고 어쩌다 빵집 알바생',year:'2022',
   role:l('개띠랑 글·그림','Gaeddirang 文・絵','Writing and art by Gaeddirang')+' · 루리책방'},
  {person:1,cover:'dasom_snapshot_emotion',title:'순간 포착! 이 감정, 대체 뭔데?!',year:'2025',
   role:l('이다솜 글·그림','イ・ダソム 文・絵','Writing and art by Dasom Lee')+' · 조용한흥분색'},
  {person:2,cover:'duru_night_snow_erased_edges',title:'밤새 내린 눈이 세상의 모서리를 모두 지웠다',year:'2024',
   authors:'본본 · 서솔 · 유보 · 호담 · 두루',role:l('두루 공저','ドゥル 共著','Co-written by Duru')+' · 그런 의미에서'},
  {person:2,cover:'duru_family_cant_tell',title:'가족이어서 할 수 없는 이야기',year:'2025',
   authors:'강백수 · 김시은 · 김연지 · 두루 · 리누 · 박지용 · 손현녕 · 안소현 · 이성혁 · 정현지 · 조가비 · 차영남',role:l('두루 외 11인 공저','ドゥルほか11名の共著','Co-written by Duru and eleven other authors')+' · 77page'},
  {person:2,cover:'duru_you_should_write_too',title:'당신도 썼으면 좋겠다.',year:'2025',
   role:l('두루 글 · 그런의미에서 9월의 작가 기획전 에세이','ドゥル 文・9月の作家展のエッセイ','Exhibition essay by Duru · September featured writer')}
 ]
 const worksLabel=()=>l('책과 활동','本と活動','Books & activities')
 const notes=n=>features().filter(b=>b.person===n).map(b=>`<p class="workNote">${issue(b)} · <span lang="ko">〈${b.title}〉</span> · ${b.by}</p>`).join('')
 const byAuthor=n=>{
  const list=previous().filter(b=>b.person===n)
  return `<h3 class="creditLabel">${l('다른 책과 글','その他の参加作品','Further credits')}</h3>`+
   list.map(b=>`<div class="earlier"><img loading="lazy" alt="" src="/assets/books/${b.cover}.jpg"><b lang="ko">${b.title}</b><small>${b.role}</small></div>`).join('')+notes(n)
 }
 function entrance(){
   return `<a class="intoWorks" href="/bookshop/#gallery/${languages[lang]}">${icon('books')} <b>${worksLabel()}</b> <span>${l('출판·교육·모임·작가 이력','出版・教育・交流・作家実績','Publishing, education, gatherings & creators')}</span><strong>›</strong></a>`
 }
 const featured=['duru_anxiety_night_walk','moongori','duru_toward_outside_of_depression']
 const cardCredit=()=>l('두루의 산문에서 고른 낱말과 문장 · 개띠랑 유니버스 공동 제작','ドゥルのエッセイから選んだ言葉 · Gaeddirang Universe共同制作','From Duru’s essays · Made by the Gaeddirang Universe team')
 const credit=slug=>({
  dasom_all_emotions_atlas:l('이다솜 글·그림·내지 디자인 · 개띠랑 표지 캐릭터 · 이다솜과 개띠랑 표지 디자인','文・絵・本文デザイン イ・ダソム · 表紙のキャラクター Gaeddirang · 表紙デザインは二人の共作','Text, art and interior design by Dasom Lee · Cover character by Gaeddirang · Cover designed together'),
  dasom_uncomfortable_is_uncomfortable:l('글·그림 이다솜 · 디자인 개띠랑','文・絵 イ・ダソム · デザイン Gaeddirang','Words and art by Dasom Lee · Design by Gaeddirang'),
  collective_breadful_day_needed:l('공동 집필·디자인 개띠랑, 이다솜, 두루 · 그림 개띠랑','文・デザイン Gaeddirang、イ・ダソム、ドゥル · 絵 Gaeddirang','Written and designed by Gaeddirang, Dasom Lee and Duru · Art by Gaeddirang'),
  duru_someday_want_live_well:l('두루 글 · 변수빈 그림 · 두루와 변수빈 편집·표지 디자인','文 ドゥル · 絵 ピョン・スビン · 編集と表紙デザインは二人の共作','Writing by Duru · Art by Byun Subin · Editing and cover design by both'),
  duru_check_card1:cardCredit(),
  duru_check_card2:cardCredit(),
  duru_anxiety_night_walk:l('글　장두루 · 편집·디자인　개띠랑과 두루','文　ドゥル、編集・デザイン　Gaeddirang、ドゥル','Written by Duru · Edited and designed by Gaeddirang and Duru'),
  moongori:l('글·음악　신태림 · 기획·편집·북디자인　출판사 개띠랑','文・音楽　シン・テリム、企画・編集・装丁　Gaeddirang','Stories and music by Shin Taerim · Editing and design by Gaeddirang Press'),
  duru_toward_outside_of_depression:l('글·편집　두루 · 그림·표지 디자인　개띠랑','文・編集　ドゥル、絵・表紙デザイン　Gaeddirang','Written and edited by Duru · Art and cover design by Gaeddirang')
 }[slug]||'')
 const pressName=()=>l('출판사 개띠랑','出版社ケッティラン（개띠랑）','Gaeddirang Press')
 const illustrator=()=>l('작가 개띠랑','作家 Gaeddirang','Gaeddirang (artist)')
 const dasom=()=>l('이다솜','イ・ダソム','Dasom Lee')
 const duru=()=>l('두루','ドゥル','Duru')
 const park=()=>l('박지현(아홉프레스)','パク・ジヒョン（아홉프레스）','Park Jihyeon (아홉프레스)')
 const educationLectures=()=>[
  {id:'dunchon-emotions-202605',key:'schools',person:1,year:2026,ko:true,title:'5월 취향문화살롱 〈모든 감정 도감〉',
   partner:l('강동구립둔촌도서관','江東区立遁村図書館','Gangdong Dunchon Library'),
   caption:l('강동구립둔촌도서관 · 이다솜 강연','江東区立遁村図書館・イ・ダソムの講演','Gangdong Dunchon Library · Talk by Dasom Lee'),
   status:'2026. 5. 23.',
   body:l('『모든 감정 도감』을 중심으로 감정을 살피는 작가 강연을 진행했습니다.','『모든 감정 도감』を中心に、感情を見つめる作家講演を行いました。','An author talk exploring emotions through 《모든 감정 도감》.'),
   people:[[l('진행','進行','Speaker'),dasom()]],
   links:[['https://www.gdlibrary.or.kr/dc/menu/525/tmpr/lctr-evnt/reading/100850',l('기관의 강연 안내','図書館の講演案内','Library event notice')]]},
  {id:'mokdong-emotion-opening-202604',key:'schools',person:1,year:2026,ko:true,title:'마음 OPENing: 마음 치유 워크숍',
   partner:l('화성시 목동이음터도서관','華城市 木洞イウムト図書館','Hwaseong Mokdong Ieumteo Library'),
   caption:l('목동이음터도서관 · 이다솜 진행','木洞イウムト図書館・イ・ダソム進行','Mokdong Ieumteo Library · Led by Dasom Lee'),
   status:'2026. 4. 15.',
   body:l('도서관주간을 맞아 감정카드로 마음을 읽고, 글과 그림으로 나만의 감정카드를 만드는 워크숍을 진행했습니다.','図書館週間に感情カードを使い、文章と絵で自分の感情カードをつくる講座を行いました。','For Library Week, the workshop used emotion cards, writing and drawing to explore and express personal feelings.'),
   people:[[l('진행','進行','Facilitator'),dasom()],[l('활동','活動','Activity'),l('나만의 감정카드 만들기','自分の感情カード作り','Make personal emotion cards')]],
   links:[['https://yeyak.hscity.go.kr/1002/3001/lectureDetail.do?lectureIdx=28952',l('기관의 워크숍 안내','図書館の講座案内','Official workshop notice')]]},
  {id:'hwaseong-citizen-ai-2026',key:'schools',person:1,year:2026,ko:true,title:'내 삶이 콘텐츠가 되는 순간: 생성형 AI와 함께 쓰고, 만들고, 남기다',
   partner:l('화성특례시 평생학습과 · 화성시민대학','華城特例市 生涯学習課・華城市民大学','Hwaseong City Lifelong Learning Division · Hwaseong Citizen University'),
   caption:l('화성시민대학 · 이다솜 진행','華城市民大学・イ・ダソム進行','Hwaseong Citizen University · Led by Dasom Lee'),
   body:l('일상의 경험을 글로 기록하고 생성형 AI를 활용해 표현의 범위를 넓히는 글쓰기 교육을 진행했습니다.','日常の経験を記録し、生成AIを活用して表現を広げる文章講座を行いました。','A writing course exploring how to record everyday experience and extend creative expression with generative AI.'),
   people:[[l('진행','進行','Facilitator'),dasom()]],
   links:[['https://statnorth.kr/lifelong-learning/%EA%B2%BD%EA%B8%B0/%ED%99%94%EC%84%B1%EC%8B%9C-%ED%9A%A8%ED%96%89%EA%B5%AC/%ED%99%94%EC%84%B1%EC%8B%9C%EB%AF%BC%EB%8C%80%ED%95%99-%EB%82%B4-%EC%82%B6%EC%9D%B4-%EC%BD%98%ED%85%90%EC%B8%A0%EA%B0%80-%EB%90%98%EB%8A%94-%EC%88%9C%EA%B0%84-%EC%83%9D%EC%84%B1%ED%98%95-AI%EC%99%80-%ED%95%A8%EA%BB%98-%EC%93%B0%EA%B3%A0-%EB%A7%8C%EB%93%A4%EA%B3%A0-%EB%82%A8%EA%B8%B0%EB%8B%A4%EB%B4%89%EB%8B%B4-cc299081a815',l('공공데이터 기반 강좌 정보(봉담)','公共データに基づく講座情報（峰潭）','Course information based on public data (Bongdam)')]]}
 ]
 const commissionedBooks=()=>[
  {id:'village-stories-2026',key:'design',year:2026,ko:true,title:'2026 마을이야기',
   partner:l('영등포문화재단 · 영등포구립도서관','永登浦文化財団・永登浦区立図書館','Yeongdeungpo Cultural Foundation · Yeongdeungpo District Libraries'),
   caption:l('영등포문화재단·영등포구립도서관','永登浦文化財団・永登浦区立図書館','Yeongdeungpo Cultural Foundation · District Libraries'),
   body:l('영등포의 마을과 사람들의 이야기를 담은 기록집입니다. 개띠랑은 원고의 편집과 책의 디자인을 맡았습니다.','永登浦のまちと人々の物語を収めた記録集。Gaeddirangは編集とブックデザインを担当しました。','A collection documenting the neighbourhoods and people of Yeongdeungpo. Gaeddirang was responsible for editing and book design.'),
   people:[[l('편집·디자인','編集・デザイン','Editing and design'),pressName()]]}
 ]
 const completedPrograms=()=>[
  {id:'walk-and-write-3-review',key:'programs',year:2026,ko:true,title:'같이 걷고 같이 써요 3기',
   partner:l('개띠랑책공방 · 동탄호수공원','Gaeddirangの工房・東灘湖公園','Gaeddirang Book Studio · Dongtan Lake Park'),
   caption:l('겨울 산책 글쓰기 · 이다솜','冬の散歩と執筆・イ・ダソム','Winter walk and write · Dasom Lee'),
   status:l('12월 프로그램 후기','12月の開催記録','December gathering report'),
   body:l('겨울 호수공원에서 나무와 풀을 자세히 관찰하고, 걸으며 발견한 자연의 조각을 작은 책에 담았습니다.','冬の湖公園で木や草を観察し、散歩で見つけた自然のかけらを小さな本にしました。','Participants observed trees and grasses in the winter park, then made little books from discoveries along the walk.'),
   people:[[l('진행','進行','Facilitator'),dasom()],[l('운영','運営','Organized by'),l('개띠랑책공방','Gaeddirangの本の工房','Gaeddirang Book Studio')],[l('결과물','制作物','Outcome'),l('자연의 조각을 담은 작은 책','自然のかけらを収めた小さな本','Small books with natural materials')]]}
 ]
 const schoolCredits=pupils=>[
  [l('글·그림','文・絵','Words and art'),pupils],
  [l('감정 글쓰기','気持ちを書く授業','Writing workshop'),dasom()],
  [l('만화·책 만들기','漫画と本作りの授業','Comics and bookmaking'),illustrator()],
  [l('편집·디자인·인쇄','編集・デザイン・印刷','Editing, design and print'),pressName()]
 ]
 const schools=()=>[
  {id:'hojeo',year:2026,partner:l('강원특별자치도교육청 원주교육문화관·문막교육도서관 · 호저초등학교','江原特別自治道教育庁 原州教育文化館・文幕教育図書館 · 호저초등학교','Gangwon State Office of Education · Wonju Education & Culture Center / Munmak Education Library · Hojeo Elementary School'),
   title:'우당탕탕 호저초 마음탐험대!',ko:true,
   photos:[
    ['hojeo-nl',l('국립중앙도서관에 등록된 호저초 앞표지 일부','韓国国立中央図書館の登録画像、表紙の一部','Partial cover from the National Library of Korea'),l('앞표지 일부','表紙の一部','Cover detail')],
    ['hojeo',l('호저초 어린이들의 글과 그림을 엮은 노란색 문집','호저초등학교の子どもたちの文章と絵を収めた黄色い本','Yellow cover of the Hojeo pupils’ anthology'),l('책 목업','装丁見本','Book mockup')]],
   body:l('아이들이 매일 다니는 학교에서 마음 탐험이 시작됩니다. 세 학년 어린이의 글과 그림을 한 권으로 엮어 출간기념회에서 함께 펼쳤습니다.','冒険の出発点は、毎日通う学校です。三つの学年の子どもたちの文と絵を一冊にまとめ、出版のお祝いで一緒に開きました。','The adventure begins in a familiar place, the children’s own school. Three grades shared their stories and drawings in one volume and opened it together at the launch.'),
   people:schoolCredits(l('호저초등학교 4·5·6학년','호저초등학교 4・5・6年生','Hojeo pupils in grades 4, 5 and 6'))},
  {id:'heungeop',year:2026,partner:l('강원특별자치도교육청 원주교육문화관·문막교육도서관 · 흥업초등학교','江原特別自治道教育庁 原州教育文化館・文幕教育図書館 · 흥업초등학교','Gangwon State Office of Education · Wonju Education & Culture Center / Munmak Education Library · Heungeop Elementary School'),
   title:'우당탕탕 흥업초 마음탐험대!',ko:true,
   photos:[['heungeop',l('흥업초 어린이들이 함께 만든 문집의 하늘색 앞표지 시안','흥업초등학교の子どもたちの文集の水色の表紙案','Sky-blue cover proposal for the Heungeop class book'),l('앞표지 시안','表紙案','Cover proposal')]],
   body:l('기쁨, 분노, 당황, 슬픔, 응원. 여섯 번의 수업에서 만난 다섯 가지 마음이 책의 다섯 장이 됐습니다. 한 반의 글과 두 컷 만화를 모았습니다.','喜び、怒り、戸惑い、悲しみ、応援。六回の授業で出会った五つの気持ちが、文章と二コマ漫画で綴る五つの章になりました。','Joy, anger, embarrassment, sadness and encouragement became the five chapters of this class book. It brings together stories and two-panel comics from six workshops.'),
   people:schoolCredits(l('흥업초등학교 4학년 1반','흥업초등학교 4年1組','Heungeop pupils in grade 4, class 1'))},
  {id:'poems',year:2026,partner:l('경기도화성오산교육지원청','京畿道華城烏山教育支援庁','Hwaseong Osan Office of Education'),
   title:l('열 학교의 시가 두 권의 책으로','十校の詩から生まれた二冊','Ten schools, two poetry collections'),
   body:l('좋아하는 노래에서 마음에 남은 한 줄을 골랐습니다. 그 한 줄에서 시작한 이야기가 초등학생 123명과 중학생 145명의 시가 됐습니다.','好きな歌から心に残る一行を選ぶことから始めました。小学生123人と中学生145人が、その一行から自分の詩を書きました。','Each writer chose a line from a favourite song. From that starting point, 123 elementary and 145 middle school students wrote poems of their own.'),
   photos:[
    ['/assets/works/weather-print.png',l('《내 마음의 날씨》 초등편 종이책 앞표지','『내 마음의 날씨』小学生編の表紙（紙版）','내 마음의 날씨 · elementary print cover'),l('초등편','小学生編','Elementary')],
    ['/assets/works/growing-print.png',l('《아직 자라는 중입니다》 중등편 종이책 앞표지','『아직 자라는 중입니다』中学生編の表紙（紙版）','아직 자라는 중입니다 · middle school print cover'),l('중등편','中学生編','Middle school')]
   ],
   volumes:[
    ['elementary',l('초등편','小学生編','Elementary'),'내 마음의 날씨','마루초 · 서경초 · 양감초 · 청연초 · 치동초',272,'979-11-992715-3-1'],
    ['middle',l('중등편','中学生編','Middle school'),'아직 자라는 중입니다','동탄목동중 · 신백중 · 예당중 · 치동중 · 화성중',212,'979-11-992715-4-8']
   ],
   links:[
    ['https://www.goehs.kr/upload/goehs/ba/2026/10/A0FB70AC-BCE2-83BA-BA75-3D09608C3B5D.png',l('두 권의 표지 보기 · 교육지원청','二冊の表紙を見る（教育支援庁）','View both covers at the Office of Education')],
    ['https://www.goehs.kr/goehs/na/ntt/selectNttInfo.do?mi=17847&amp;bbsId=9827&amp;nttSn=1317527',l('발간 이야기','刊行について','Publication story')]
   ],
   people:[
    [l('시와 그림','詩と絵','Poems and art'),l('화성·오산 열 학교 학생 작가들','華城・烏山の十校の児童と生徒','Young writers at ten schools in Hwaseong and Osan')],
    [l('초등 동시 수업','小学生の詩の授業','Elementary workshops'),dasom()],
    [l('중등 수업·원고 검수','中学生の授業・原稿確認','Middle school workshops and manuscript review'),duru()],
    [l('수업 보조·표지 디자인·조판','授業補助・紙版の表紙デザインと組版','Workshop support, print cover design and typesetting'),illustrator()],
    [l('종이책 편집·디자인·발행','紙版の編集・デザイン・発行','Print editing, design and publishing'),pressName()],
    [l('전자책 제작·편집','電子版の制作・編集','Digital production and editing'),l('경기도화성오산교육지원청','京畿道華城烏山教育支援庁','Hwaseong Osan Office of Education')]
   ]}
 ]
 const libraries=()=>[
  {id:'daerim6',year:2026,partner:l('영등포구립 대림도서관 · 기록공작소 6기','大林図書館・記録工房 第6期','Daerim Library · Writing workshop 6'),
   title:'나의 계절도감',ko:true,
   photos:[['/assets/works/daerim6-cover.png',l('나의 계절도감 · 인쇄본 앞표지 발췌','나의 계절도감・表紙抜粋','나의 계절도감 · front cover excerpt'),figureLabel()]],
   body:l('일곱 작가가 저마다의 봄, 여름, 가을, 겨울을 꺼냈습니다. 대림도서관에서 여덟 번 만나 쓰고 다듬은 글과 이미지를 192쪽의 에세이집으로 엮었습니다.','七人の書き手が、それぞれの春夏秋冬を振り返りました。大林図書館で八回にわたって書き、推敲した文章とイメージを、192ページのエッセイ集にまとめました。','Seven writers revisited the four seasons through their own memories. Over eight meetings at Daerim Library they wrote and revised the essays, collected here with images in a 192-page volume.'),
   status:l('119 × 205 mm · 비매품 · 2026. 12. 17. 출간기념회','119 × 205 mm · 非売品 · 2026年12月17日 出版記念会','119 × 205 mm · Not for sale · Launch gathering: 17 December 2026'),
   links:[['https://www.nl.go.kr/seoji/contents/S80100000000.do?schM=intgr_detail_view_isbn&amp;cipId=230768461%2C&amp;schFld=ea_isbn&amp;isbn=9791199643055&amp;schStr=9791199643055&amp;schType=simple',l('국립중앙도서관 서지 보기','韓国国立中央図書館の書誌情報','National Library of Korea record')]],
   people:[
    [l('지은이','著者','Writers'),'김꽃 · 도리 · 무아 · 바다 · 샐리 · 탐정 · 평화'],
    [l('수업 기획·진행','講座の企画・進行','Workshop design and facilitation'),duru()],
    [l('편집·디자인','編集・デザイン','Editing and design'),pressName()],
    [l('질문 기록장 제작','記録ノート制作','Writing journal'),pressName()],
    [l('발행처','発行元','Publisher'),l('영등포문화재단','永登浦文化財団','Yeongdeungpo Cultural Foundation')]
   ]},
  {id:'forest',year:2026,partner:l('경기문화재단 · 경기상상캠퍼스 숲숲학교','京畿文化財団・京畿想像キャンパス 森の学校','Gyeonggi Cultural Foundation · Gyeonggi Sangsang Campus Forest School'),
   title:'숲의 문장들',ko:true,
   photos:[
    ['forest-spring-cover',l('2026 숲숲학교 봄 문집 숲의 문장들 원본 앞표지','2026年 春の文集『숲의 문장들』の表紙','Spring anthology original front cover'),l('봄, 문장을 심는 숲','春の文集','Spring anthology')],
    ['forest-autumn-cover',l('2026 숲숲학교 가을 문집 숲의 문장들 원본 앞표지','2026年 秋の文集『숲의 문장들』の表紙','Autumn anthology original front cover'),l('가을, 문장을 거두는 숲','秋の文集','Autumn anthology')],
    ['forest-spring',l('나무 테이블에 나란히 놓인 나의 감사 108 문장집과 봄 문집 숲의 문장들','木の机に並んだ記録帳と春の文集『숲의 문장들』','Spring writing journal and the anthology 숲의 문장들 on a wooden table'),l('봄 문집과 기록장','春の文集と記録帳','Spring anthology and journal')],
    ['forest-anthologies',l('성과공유회 발표 자료의 봄·가을 공동문집 두 권','発表資料に掲載された春と秋の文集の表紙','Spring and autumn anthology covers in the project slides'),l('봄·가을 문집 표지','春と秋の表紙','Anthology covers')],
    ['forest-fall',l('쓰는 손을 표지에 담은 가을학기 나의 감사 108 문장집','書く手を表紙にした秋の記録帳','Autumn writing journal with a hand holding a pen on its cover'),l('가을 기록장','秋の記録帳','Autumn journal')]
   ],
   body:l('경기문화재단 경기상상캠퍼스 숲숲학교의 봄·가을 두 계절을 함께 걸었습니다. 봄(5/31~8/2)과 가을(9/20~11/22)에 각각 10회, 총 20회의 숲 인문학 수업을 진행했습니다. 봄 개인 책 9종과 가을 개인 책 6종, 계절별 공동문집 한 권씩을 제작했습니다.','京畿文化財団・京畿想像キャンパスの森の学校で春（5/31〜8/2）と秋（9/20〜11/22）に各10回、全20回の森と人文学の講座を実施しました。春は個人作品9種、秋は6種、両季節それぞれ共同文集1冊を制作しました。','At Gyeonggi Sangsang Campus Forest School, we ran ten forest-and-humanities workshops in spring (31 May–2 August) and ten in autumn (20 September–22 November): twenty in total. The writers made nine individual books in spring and six in autumn, plus one shared anthology each season.'),
   people:[
    [l('글과 기록','文章と記録','Writing and journals'),l('숲숲학교 봄·가을 참여 작가들','春と秋の参加者','The spring and autumn groups')],
    [l('숲 해설·감정 기록','森の案内・感情の記録','Forest walks and reflection'),dasom()],
    [l('드로잉 수업·편집 디자인','ドローイング講座・編集デザイン','Drawing workshops and editorial design'),illustrator()],
    [l('기획·글쓰기 수업','企画・執筆指導','Planning and writing workshops'),duru()],
    [l('책 만들기 지도','本作りの指導','Bookmaking workshops'),park()],
    [l('편집·디자인','編集・デザイン','Editing and design'),pressName()],
    [l('108 문장집 공동 기획','記録帳の共同企画','Journal planning'),l('개띠랑 · 박지현','Gaeddirang、パク・ジヒョン','Gaeddirang and Park Jihyeon')]
   ]},
  {id:'daerim5',year:2025,partner:l('영등포구립 대림도서관 · 기록공작소 5기','大林図書館・記録工房 第5期','Daerim Library · Writing workshop 5'),
   title:'감정을 쓰다, 나를 만나다',ko:true,
   photos:[
    ['daerim5-front',l('감정을 쓰다, 나를 만나다 인쇄 원본 앞표지','『감정을 쓰다, 나를 만나다』の印刷用原本表紙','Original print front cover of 감정을 쓰다, 나를 만나다'),l('원본 앞표지','原本表紙','Original front cover')],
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
 ]

 const workshopCases=()=>`<details class="alsoMade"><summary>${l('수업에서 만든 작은 책','講座で作った小さな本','Small books made in class')}</summary>
 <ul>${[
  [l('여의샛강도서관','여의샛강도서관','Yeoui Saetgang Library'),l('초등 3·4학년 어린이들이 이다솜과 함께 색과 카드로 만든 나만의 감정도감','小学3・4年生がイ・ダソムと色やカードを使って作った感情図鑑','Children in grades 3 and 4 used colours and cards to make personal emotion guides with Dasom Lee')],
  [l('양감초등학교 × 양감작은도서관','양감초등학교 × 양감작은도서관','Yanggam Elementary School × Yanggam Small Library'),l('사진과 글을 함께 엮는 포토북 수업','写真と文章でフォトブックを作る講座','Photo books combining images and writing')],
  [l('삼괴도서관 × 장안여자중학교','삼괴도서관 × 장안여자중학교','Samgoe Library × Jangan Girls’ Middle School'),l('식물 관찰 기록으로 만드는 작은 도감','植物の観察記録をまとめた小さな図鑑','A small field guide based on plant observations')],
  [l('대림도서관 여름 독서교실','大林図書館・夏の読書教室','Daerim Library summer reading group'),l('작가 개띠랑과 어린이들이 함께 만든 감정 진(ZINE)과 키링','作家Gaeddirangと子どもたちが作る感情のZINEとキーホルダー','Emotion zines and key rings made by children with Gaeddirang')],
  [l('다원이음터도서관 겨울 독서교실','다원이음터도서관・冬の読書教室','Dawon Ieumteo Library winter reading group'),l('내 마음을 담은 미니북','自分の気持ちを綴るミニブック','Mini books about feelings')]
 ].map(([a,b])=>`<li><strong>${a}</strong><span>${b}</span></li>`).join('')}</ul></details>`
 const edition=slug=>({
   duru_someday_want_live_well:l('2022 초판','2022年 初版','2022 first edition'),
   gaeddirang_baekbbang1:l('3쇄 · 120 × 165 mm · 192쪽','第3刷 · 120 × 165 mm · 192頁','3rd printing · 120 × 165 mm · 192 pp.'),
   dasom_all_emotions_atlas:l('4쇄 · 유광 표지 · 164쪽','第4刷 · 光沢のある表紙 · 164頁','4th printing · Gloss cover · 164 pp.'),
   dasom_uncomfortable_is_uncomfortable:l('무광 표지 · 224쪽','マットな表紙 · 224頁','Matt cover · 224 pp.'),
   dasom_caught_my_emotion:l('리커버 · 230 × 230 mm · 64쪽','新装版 · 230 × 230 mm · 64頁','New cover edition · 230 × 230 mm · 64 pp.'),
   collective_breadful_day_needed:l('120 × 165 mm · 무광 표지','120 × 165 mm · マットな表紙','120 × 165 mm · Matt cover')
 }[slug]||'')
 const designNotes=()=>[
  l('장두루가 밤마다 산책하듯 불안을 들여다본 산문집입니다. 원고를 다듬고 책의 모양을 정하는 일을 개띠랑과 두루가 함께했습니다.','ドゥルが不安を見つめたエッセイ集。原稿を整えるところから本のデザインまで、二人で手がけました。','Duru’s essays explore what it feels like to live with anxiety. Gaeddirang and Duru worked together on the manuscript and the design.'),
  l('늘 손을 뻗던 문고리가 낯설게 느껴진 적 있나요? 신태림은 익숙한 물건과 가까운 사람 사이에 스미는 불안을 여섯 편의 소설로 썼습니다. QR로 작가가 직접 만든 여섯 곡을 들으며 방금 읽은 장면을 다시 떠올려 보세요.','いつものドアノブが、ふと見慣れないものに思えたことはありませんか。シン・テリムは身近な物や人との間に忍び込む不安を六つの短編に描きました。QRコードから作者自身が作った六曲を聴き、読み終えた場面を思い浮かべてみてください。','Has a familiar doorknob ever felt strange in your hand? In six stories, Shin Taerim follows the unease that creeps into everyday objects and close relationships. Scan the QR code for six original pieces by the author and picture the scene you just read.'),
  l('두루가 우울의 바깥으로 한 걸음씩 나아가며 쓴 글입니다. 작가 개띠랑이 그린 그림이 본문에서 표지까지 이어집니다.','ドゥルが一歩ずつ歩み出す日々を綴りました。作家Gaeddirangが挿絵と表紙デザインを手がけました。','Duru writes about taking small steps through depression. Gaeddirang illustrated the book and designed its cover.')
 ]
 const creditRows=(pairs,cls)=>`<dl class="${cls}">${pairs.map(([key,text])=>`<div><dt>${key}</dt><dd>${text}</dd></div>`).join('')}</dl>`
 const photoPath=key=>key.startsWith('/assets/')?key:key==='duru-original'?covers[catalog.books.findIndex(b=>b.slug===seriesSlug)]:'/assets/works/'+key+'.webp'
 const seasons=()=>`<section class="seasonTitles">
   <h3>${l('봄에 쓴 아홉 권의 책','春に生まれた九冊','Nine books from the spring group')}</h3>
   <p>${l('숲숲학교에 모인 아홉 작가가 같은 봄을 저마다 다른 책으로 남겼습니다. 표지를 눌러 한 권씩 만나보세요.','同じ春を過ごした九人が、それぞれの一冊を作りました。表紙をタップしてご覧ください。','Nine writers spent the spring together and each made a different book. Select a cover for a closer look.')}</p>
   <div class="leafRow">${[
    ['spring-01',136,199,'이제야 안부를 묻는다. 지나온 나의 날들에게 · 안영애'],['spring-02',113,199,l('석양과 나무를 담은 표지','夕暮れの木の表紙','Trees at sunset')],['spring-03',138,200,'어쩌면 나는'],['spring-04',140,199,'일상의 문을 열다'],['spring-05-hd',2236,3004,'나는 언제 웃고 있었지? · 엄인용'],['spring-06',912,1350,'꽃은 컬러로 말한다 · 장지은'],['spring-07',137,200,'어쩌면 당신 vol.2'],['spring-08',121,199,l('나뭇가지 사이 파란 하늘','青空と木の枝','Branches against a blue sky')],['spring-09',135,199,'나 사용설명서']
   ].map(([k,w,h,name],i)=>`<button type="button" aria-haspopup="dialog" data-case-image="${k}" aria-label="${i+1} · ${name}"><img loading="lazy" decoding="async" width="${Math.round(170*w/h)}" height="170" alt="${name}" src="${photoPath(k)}"><span>0${i+1}</span></button>`).join('')}</div>
 </section>`

 const casePhotos=photos=>`<div class="casePhotos">${photos.map(([key,description,label])=>`
   <button type="button" data-case-image="${key}" aria-haspopup="dialog" aria-label="${l('크게 보기','拡大する','Enlarge')} · ${description}">
    <img loading="lazy" decoding="async" src="${photoPath(key)}" alt="${description}">
    <span>${label} <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M10 6v8M6 10h8"/></svg></span>
   </button>`).join('')}</div>`
 const identifiers={hojeo:'979-11-999244-7-5',heungeop:'979-11-999244-0-6',daerim5:'979-11-987091-7-2',daerim6:'979-11-996430-5-5'}
 function enlarge(button){
   const project=button.closest('.caseEntry,.seasonTitles')
   const modal=document.createElement('dialog')
   modal.className='workPhotoDialog'
   modal.setAttribute('aria-labelledby','workPhotoTitle')
   modal.innerHTML=`<div><h2 id="workPhotoTitle"></h2><button type="button" class="close" aria-label="${l('닫기','閉じる','Close')}" autofocus>×</button></div>`
   const key=button.dataset.caseImage
   const img=button.querySelector('img').cloneNode()
   const isSmall=key.startsWith('spring-')&&key!=='spring-06'&&key!=='spring-05-hd'
   const caption=project.closest('[data-collection=programs]')?l('지난 모임','過去の集まり','Past programme')+' · '+img.alt:project.matches('.seasonTitles')?img.alt:project.querySelector('h2').textContent+' · '+button.querySelector('span').textContent.trim()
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

 const koreanLink=(url,name)=>external(url,name+l('','（韓国語）',' · Korean')+' ↗','workSource')
 const bookPages=n=>n+l('쪽','頁',' pp.')
 const volumes=rows=>`<dl class="poetry">${rows.map(([id,name,title,schools,pages,isbn])=>`<div>
    <dt>${name} <strong lang="ko">${title}</strong></dt>
    <dd><span lang="ko">${schools}</span>
     <small class="reg">${bookPages(pages)} · ISBN ${isbn}</small>
     ${koreanLink('https://hwaseong-osan-student-poetry.lushhare4.chatgpt.site/#'+id+'/1',l(name+' 전자책 읽기',name+'を読む','Read the '+name.toLowerCase()+' edition'))}
    </dd>
   </div>`).join('')}</dl>`
 const editions=bookInfo=>{
   const book=catalog.books.find(b=>b.slug===seriesSlug)
   const first=l('2022 초판','2022年 初版','2022 first edition')
   const next=l('2026 개정판','2026年 改訂版','2026 revised edition')
   return `<article class="caseEntry editionPair" data-project="editions">
    ${casePhotos([
     ['duru-original',l('노란 우산을 든 사람과 검은 파도가 그려진 초판 표지','黄色い傘と黒い波が描かれた初版の表紙','First edition with a yellow umbrella and dark waves'),first],
     ['duru-revised',l('푸른 바다와 만화를 담은 개정판 인쇄용 앞표지','青い海とコマ絵をあしらった改訂版の表紙','Blue sea and comic panels on the revised print cover'),next]
    ])}
    <div class="caseTitle"><div class="casePartner">${l('초판과 개정판','初版と改訂版','First and revised editions')}</div>
     <h2 lang="ko">${book.title}</h2></div>
    <div class="caseText">
     <p>${l('초판 표지에는 거센 파도 앞에 노란 우산을 든 사람이 서 있습니다. 개정판에서는 푸른 바다 위로 작은 만화가 펼쳐집니다.','初版の黄色い傘から、改訂版では青い海と短い漫画へ。絵と題字の配置を見比べてみてください。','A yellow umbrella on the first edition gives way to blue water and a short comic. Open the covers to compare how the art frames the title.')}</p>
    <div class="caseTeam">${creditRows([
      [first,credit(book.slug)+'<small class="reg">ISBN 979-11-980169-4-2</small>'],
      [next,l('글·편집 장두루 · 표지와 내지 그림 검은콩','文・編集 チャン・ドゥル、表紙と挿絵 검은콩','Writing and editing by Jang Duru · Cover and interior art by 검은콩')+'<small class="reg">ISBN 979-11-992715-5-5</small>']
    ],'makers')}</div>
    <p class="editionNote">${l('주문 페이지에 소개된 책은 변수빈 작가가 그린 초판입니다.','注文ページにはピョン・スビンが絵を描いた初版を掲載しています。','The shop lists the first edition illustrated by Byun Subin.')}</p>
    ${bookInfo}</div></article>`
 }
 const features=()=>[
  {person:0,year:2023,no:56,page:16,title:'내 곁엔 언제나 도서관!',url:'https://blog.naver.com/gaeddirang085/223305459936',by:l('글·그림 개띠랑','文・絵 Gaeddirang','Words and art by Gaeddirang')},
  {person:1,year:2025,no:64,page:14,title:'선물을 고르듯 마음을 기록하며',url:'https://blog.naver.com/daasom135/224147572484',by:l('글 이다솜','文 イ・ダソム','Writing by Dasom Lee')}
 ]
 const issue=b=>l('화성시 도서관 소식지 《풍경》 '+b.year+' 겨울호','華城市図書館の広報誌『풍경』'+b.year+'年冬号','Hwaseong City Libraries · 풍경 · Winter '+b.year)
 function collaborations(){
  const trio=l('개띠랑·이다솜·두루','Gaeddirang、イ・ダソム、ドゥル','Gaeddirang, Dasom Lee and Duru')
  const story=(post,label)=>external('https://blog.naver.com/gaeddirang085/'+post,label+l(' · 한국어','・韓国語',' · Korean')+' ↗','textLink')
  return [
   {id:'mundeuk',year:2024,title:'문을 열다, 문장을 얻다 — 문득',
    category:l('출판사 고잠 · 출간 클래스','出版社 고잠・出版講座','Publishing workshop with 고잠'),
    by:l('두루 · 출판사 고잠 협업','ドゥルと出版社 고잠 の共同講座','Duru in collaboration with publisher 고잠'),
    body:l('두루와 출판사 고잠이 온라인과 오프라인에서 함께한 출간 수업입니다. 글의 주제를 정하고, 원고의 순서를 짜고, 문장을 다듬어 한 권으로 엮는 과정을 다뤘습니다.','ドゥルが出版社 고잠 とオンラインと対面で開いた講座です。テーマの選び方から、原稿の構成、文章の推敲、一冊にまとめるまでを取り上げました。','Duru and publisher 고잠 held this workshop online and in person. They explored how to choose a theme, arrange a manuscript and revise the writing for a book.')},
   {id:'pencils',year:2026,title:'연필문학',
    category:l('문장 연필','言葉を刻んだ鉛筆','Engraved pencils'),
    photos:[['pencils',l('개띠랑 책 세 권에서 고른 문장을 새긴 연필 네 세트','Gaeddirangの本3冊から選んだ言葉を刻んだ鉛筆4組','Four pencil sets with lines from three Gaeddirang books'),l('개띠랑 책 속 문장','本から選んだ言葉','Lines from our books')]],
    body:l('연필 다섯 자루를 나란히 놓으면 한 편의 글이 됩니다. 《나에게도 빵빵한 하루가 필요해!》, 《모든 감정 도감》, 《불안과 밤 산책》에서 고른 문장을 새겼습니다.','鉛筆を5本並べると、ひとつの文章が読めます。写真の4組には、私たちが出版した3冊から言葉を選びました。','Line up five pencils to read a passage, one line at a time. The four sets pictured here draw on three books we published.'),
    by:l('문장','文','Words by')+'　'+trio,
    extra:`<div class="collabAside"><p>${l('화성오산교육지원청과 함께한 수업에서는 초·중학생이 직접 쓴 다섯 문장을 한 자루에 한 문장씩 새겼어요.','華城烏山教育支援庁と行った授業では、小中学生が自分で書いた5つの文を、鉛筆にひとつずつ刻みました。','In a separate project with the Hwaseong Osan Office of Education, elementary and middle school students each wrote five sentences, one for each pencil.')}</p>
     ${story('224318103539',l('학생들의 연필 제작기','生徒の鉛筆づくり','The student project'))}</div>`},
   {id:'memez',year:2022,title:'MEMEZ × 개띠랑',
    category:l('캐릭터 협업','キャラクターコラボ','Character collaboration'),
    photos:[['memez',l('개띠랑 캐릭터가 그려진 MEMEZ 무지노트','Gaeddirangのキャラクターを描いたMEMEZの無地ノート','An unlined MEMEZ notebook featuring Gaeddirang'),l('무지노트','無地ノート','Unlined notebook')]],
    body:l('책 속에서 빵을 찾아다니던 개띠랑이 무지노트와 컵, 스티커에 등장합니다.','本の中でパンを探し歩くGaeddirangが、無地のノートやカップ、ステッカーに登場します。','Gaeddirang’s search for bread continues beyond the page, on unlined notebooks, cups and stickers.'),
    by:l('캐릭터　개띠랑 · 제작 협업　샌드박스 MEMEZ','キャラクター　Gaeddirang · 制作協力　SANDBOX MEMEZ','Character by Gaeddirang · Produced with SANDBOX MEMEZ'),
    extra:story('222896362470',l('처음 선보인 날','初公開の記録','See the collection'))},
   {id:'stickers',year:2026,title:l('개띠랑 기록실의 문장 스티커','記録室のメッセージステッカー','Message stickers from our writing room'),translated:true,
    category:l('기록 문구','文具','Stationery'),
    photos:[
     ['sticker-2',l('빵 바구니 위 개띠랑의 “오늘도 빵빵!” 스티커','パンかごの上の「오늘도 빵빵!」ステッカー','Gaeddirang’s “오늘도 빵빵!” sticker in a basket of bread'),l('개띠랑','Gaeddirang','Gaeddirang')],
     ['sticker-4',l('이다솜의 “나는 나를 믿어” 스티커','イ・ダソムの「나는 나를 믿어」ステッカー','Dasom Lee’s “나는 나를 믿어” sticker'),dasom()],
     ['sticker-3',l('두루의 “지금도 충분해!” 스티커','ドゥルの「지금도 충분해!」ステッカー','Duru’s “지금도 충분해!” sticker'),duru()]
    ],
    body:l('“오늘도 빵빵!” “나는 나를 믿어” “지금도 충분해!” 세 작가가 자신에게 건네고 싶은 한마디를 각자의 얼굴과 함께 담았어요.','「今日もパンで元気に！」「自分を信じる」「今のままで十分！」。3人の作家が自分に贈る言葉を、それぞれの似顔絵に添えました。','Each writer paired a character portrait with a little encouragement. A bread-filled day, a vote of confidence and a reminder that you’re already enough.'),
    by:l('문장','言葉','Messages by')+'　'+trio},
   {id:'blindbook',year:2026,title:'마음으로 고른 블라인드북',
    category:l('책공방의 책 고르기','本の工房での選書','Book matching at the studio'),
    body:l('이다솜의 감정카드나 두루의 키워드카드에서 끌리는 말 하나를 고르세요. 책공방에서 그 말과 어울리는 책을 골라 드립니다.','イ・ダソムの感情カードかドゥルのキーワードカードから、気になる言葉をひとつ。工房のスタッフがその言葉に合う本を選びます。','Pick a word from Dasom Lee’s emotion cards or Duru’s keyword cards. At the studio, we choose a book to match it.'),
    by:l('책 선정　개띠랑 책공방 · 카드　이다솜·두루','選書　Gaeddirangの本の工房 · カード　イ・ダソム、ドゥル','Book selection by Gaeddirang · Cards by Dasom Lee and Duru')},
   {id:'writers-study',year:2026,title:'기록하는 마음: 작가의 서재',
    category:l('경기상상캠퍼스 전시','京畿想像キャンパスでの展示','Exhibition at Gyeonggi Sangsang Campus'),
    body:l('박지현 작가의 책과 작업 도구 옆에 그의 수업에서 탄생한 책들을 나란히 놓았어요. 유리창에는 관람객이 남긴 문장들이 쌓였습니다.','パク・ジヒョンの本や仕事道具の隣に、その講座で生まれた本を並べました。窓ガラスには来場者の言葉が少しずつ増えていきました。','Books made in Park Jihyun’s classes sat alongside the author’s own books and tools. Visitors filled the windows with lines of their own.'),
    by:l('기획　두루 · 공동 기획·공간 구성　박지현(아홉프레스)','企画　ドゥル · 共同企画・空間構成　パク・ジヒョン（아홉프레스）','Planned by Duru with Park Jihyun (아홉프레스), who also curated the space'),
    extra:story('224315798701',l('작가 교류회 읽기','交流会の記録','Read about the writers’ gathering'))},
   {id:'bread-detective',year:2026,title:'빵!탐정 개띠랑',
    category:l('추리툰 연재','連載ミステリー漫画','Mystery comic series'),
    body:l('빵을 좋아하는 개띠랑이 탐정으로 나섰어요. 7화에서는 똑같이 생긴 빵과 떡을 둘러싼 사건을 쫓습니다.','パンが大好きなGaeddirangが探偵に。第7話では、そっくりなパンとお餅をめぐる事件を追います。','Bread lover Gaeddirang turns detective. In episode seven, the mystery hinges on a piece of bread and a rice cake that look just alike.'),
    by:l('글　신태림 · 그림　개띠랑','文　シン・テリム · 絵　Gaeddirang','Written by Shin Taerim · Illustrated by Gaeddirang'),
    extra:`<a class="textLink" href="/#home/${languages[lang]}/bread">${l('첫 사건 풀어보기','事件をのぞく','Explore the case')} →</a> `+external('https://www.instagram.com/p/DewQ6cUoIFH/?img_index=1',l('추리툰 7화 보기 · 한국어','第7話を読む・韓国語','Read episode 7 · Korean')+' ↗','textLink')}
  ]
 }
 // A route identifies one work, while several older route groups share the same shelf.
 const tabs=()=>[
  ['design',l('출판·편집디자인','出版・編集デザイン','Publishing & design')],
  ['schools',l('기관 교육·강연','教育・講演','Institutional education')],
  ['programs',l('책공방 운영 프로그램','工房のプログラム','Studio programs')],
  ['more',l('작가별 이력','作家別の実績','Creator credits')],
  ['collabs',l('협업·전시','コラボ・展示','Collaborations')]
 ]
 const group=key=>({all:'schools',joint:'schools',press:'design'}[key]||key)
 const path=(key,id='')=>'#gallery/'+languages[lang]+(key==='all'?'':'/'+key)+(id?'/'+id:'')
 const tabName=key=>tabs().find(([id])=>id===group(key))[1]
 const figureLabel=()=>l('표지 보기','表紙を見る','View cover')
 const seriesSlug='duru_someday_want_live_well'
 const shortCredit=b=>txt(b.by).replace(/^(글·그림|글|文・絵|文|著|By|Words and art by|Written by|Text by)\s+/i,'').split(/\s+(?:\/|／|·)\s+/)[0]
 const creators=()=>[illustrator(),dasom(),duru()]
 function institutions(){
   const items=[...schools().map(x=>({...x,key:'schools'})),...libraries().map(x=>({...x,key:'joint'}))]
   const captions={
    forest:l('경기상상캠퍼스 · 숲숲학교','京畿想像キャンパス・森の学校','Forest School'),
    hojeo:l('호저초등학교','호저초등학교','Hojeo Elementary School'),
    heungeop:l('흥업초등학교','흥업초등학교','Heungeop Elementary School'),
    daerim5:l('대림도서관 · 기록공작소 5기','大林図書館・記録工房 第5期','Daerim Library · Writing workshop 5'),
    daerim6:l('대림도서관 · 기록공작소 6기','大林図書館・記録工房 第6期','Daerim Library · Writing workshop 6')
   }
   // Use the full mockup on the shelf, not the partial ISBN thumbnail.
   return ['daerim6','daerim5','forest','hojeo','heungeop','poems'].map(id=>{
     const x=items.find(item=>item.id===id)
     return {...x,caption:captions[id]||x.partner,art:id==='daerim6'?'/assets/works/daerim6-cover.png':id==='hojeo'?'hojeo':x.photos?.[0][0],
       listing:id==='poems'?'내 마음의 날씨 · 아직 자라는 중입니다':x.title}
   })
 }
 function ourBooks(){
   const notes=designNotes()
   return catalog.books.map((b,i)=>{
     const revised=b.slug===seriesSlug
     const n=featured.indexOf(b.slug)
     return {key:b.kind==='card'?'press':'design',id:revised?'editions':b.slug,year:b.date?.slice(0,4),
       title:b.title,ko:true,book:i,art:covers[i],caption:revised?l('두루 · 초판과 개정판','ドゥル・初版と改訂版','Duru · Two editions'):shortCredit(b),
       partner:txt(b.genre),body:notes[n]||txt(b.desc),status:edition(b.slug),
       photos:[[covers[i],b.title,figureLabel()]],by:credit(b.slug)||txt(b.by)}
   })
 }
 function writing(){
   const books=previous().map(b=>{
     const art='/assets/books/'+b.cover+'.jpg'
     const contributor=l('함께 쓴 사람들','共著者','Co-authors')
     return {id:b.cover,key:'more',person:b.person,year:b.year,art,ko:true,title:b.title,caption:creators()[b.person],
      partner:creators()[b.person],body:b.role,people:b.authors?[[contributor,b.authors]]:null,
      photos:[[art,b.title,figureLabel()]],
      extra:b.cover==='gaeddirang_korea_bread_odyssey'?koreanLink('https://ch.yes24.com/Article/Details/81852',l('작가 인터뷰','インタビュー','Author interview')):''}
   })
   return books.concat(features().map(b=>({
    id:'wind-'+b.no,key:'more',person:b.person,year:b.year,art:'wind-'+b.no,title:b.title,ko:true,
    caption:'《풍경》 · '+creators()[b.person],partner:issue(b)+' · p. '+b.page,body:b.by,
    photos:[['wind-'+b.no,issue(b),l('제'+b.no+'호 표지','第'+b.no+'号 表紙','Issue '+b.no+' cover')]],
    extra:koreanLink(b.url,l('작가의 기고 이야기','寄稿について','Contributor’s note'))
   })))
 }
 function itemsFor(key){
   switch(group(key)){
    case 'schools':return institutions().concat(educationLectures())
    case 'design':return ourBooks().concat(commissionedBooks())
    case 'programs':return studioArchive()
    case 'collabs':return collaborations().map(x=>({...x,key:'collabs',art:x.photos?.[0][0],ko:!x.translated,
     partner:x.category,caption:x.category}))
    case 'more':return writing()
   }
 }
 const coverPair=x=>x.id==='forest'
 // Rendering dimensions only. Trim (mm), height, spine. Estimates are
 // visual proxies, never catalog metadata or manufacturing instructions.
 const paperSizes={
   gaeddirang_baekbbang1:[120,165,10], // second printing
   dasom_all_emotions_atlas:[128,190,13.5], // second printing
   duru_anxiety_night_walk:[117,178,13.1], // inferred flap width
   collective_breadful_day_needed:[120,165,8.5],
   gaeddirang_baekbbang2:[120,165,12],
   dasom_uncomfortable_is_uncomfortable:[128,190,11.7],
   dasom_caught_my_emotion:[230,230,4.5],
   'duru-revised':[117,178,9.7], // revised print order
   duru_someday_want_live_well:[117,178,12.7], // second printing
   duru_toward_outside_of_depression:[117,178,9.5],
   collective_gray_hair_so_what:[120,165,4.5],
   cover:[117,180,12.53], // moongori spine PDF
   hojeo:[150,210,8], // estimated trim, design spread spine
   heungeop:[148,210,12.5], // inferred from spread
   'daerim5-front':[128,188,24],
   'daerim6-cover':[119,205,9.8],
   gaeddirang_korea_bread_odyssey:[135,200,15.5],
   // Normalized from front artwork where trim is unavailable
   'forest-spring-cover':[128,189.3,7],
   'forest-autumn-cover':[128,189.3,7],
   gaeddirang_quit_company_bakery_parttimer:[132.5,190,9],
   dasom_snapshot_emotion:[135,190,9],
   duru_family_cant_tell:[126,190,9]
 }
 // Source aspect ratios keep the actual cover edges on the same baseline.
 const coverRatios={cover:602/900,'forest-spring-cover':931/1377,'forest-autumn-cover':931/1378,'daerim5-front':931/1389,heungeop:952/1350,'daerim6-cover':347/587}
 const paperStyle=(key,flat)=>{
   const id=key.split('/').pop().replace(/\.(jpg|webp|png)$/,'')
   const size=paperSizes[id] || (flat && ['weather-print','growing-print'].includes(id) ? [329,474,0] : null)
   if(!size)return ''
   const [width,height,depth]=size
   const edge=depth*.44, projected=width*.90+edge
   const pct=n=>n.toFixed(2)+'%'
   if(flat){
     const ratio=coverRatios[id]||width/height
     return `--shape:${ratio};--shelf-width:${pct(Math.min(80,92*ratio))};--mini:84%;--bench:${pct(36*ratio)}`
   }
   return `--shape:${(projected/height).toFixed(5)};--spine:${pct(100*edge/projected)};--shelf-width:${pct(Math.min(88,100*projected/190))};--mini:${pct(100*projected/123)};--bench:${pct(projected/5)};--fair:${pct(height/2.35)}`
 }

 // Match only these editions. Hojeo already includes a photographed spine.
 const spineFiles=new Map([
   ['/assets/moongori/cover.png','/assets/moongori/spine.png'],
   ['heungeop','/assets/works/heungeop-spine.png'],
   ['/assets/books/gaeddirang_korea_bread_odyssey.jpg','/assets/works/bread-odyssey-spine.png']
 ])
 const displayArt=(x,mode='lazy',flat=['design','joint','schools'].includes(x.key))=>{
   const image=(key,description='')=>`<img src="${photoPath(key)}" loading="${mode}" decoding="async" alt="${description}">`
   if(!['schools','joint','design','more'].includes(x.key)||x.id?.startsWith('wind-'))return image(x.art)
   const mock=(key,desc='',hidden=false)=>{
     const style=paperStyle(key,flat)
     if(!style)return image(key,desc)
     if(flat)return `<span class="book34${key==='hojeo'?' real34':''}" data-flat style="${style}"${hidden?' hidden':''}>${image(key,desc)}</span>`
     const spine=spineFiles.get(key)
     const edge=spine?image(spine):image(key)
     return `<span class="book34${key==='hojeo'?' real34':''}" style="${style}"${hidden?' hidden':''}><span class="edge34"${spine?' data-spine="art"':''}>${edge}</span><span class="face34">${image(key,desc)}</span></span>`
   }
   return coverPair(x)?mock('forest-spring-cover',l('봄 문집','春の文集','Spring anthology'))+mock('forest-autumn-cover',l('가을 문집','秋の文集','Autumn anthology'),true):mock(x.art,x.printAlt)
 }
 function withSeasons(x,link){
   if(!coverPair(x))return link
   return `<div class="seasonBooks"><div class="switch38" role="group" aria-label="${l('숲의 문장들 표지','表紙を選ぶ','Choose a cover')}">${[l('봄','春','Spring'),l('가을','秋','Fall')].map((s,n)=>`<button type="button" data-season="${n}" aria-pressed="${!n}">${s}</button>`).join('')}</div>${link}</div>`
 }

 const printPair=(x,cls,mode)=>`<span class="poemPair">${x.photos.map(([art,alt])=>`<span class="${cls}">${displayArt({...x,art,printAlt:alt},mode,true)}</span>`).join('')}</span>`
 const sourceCoverCount=x=>x.id==='forest'?2:x.id==='daerim5'?1:0
 const caseExhibition=x=>{
   if(x.id==='poems')return `<div class="caseExhibition"><section class="coverShelf">${casePhotos(x.photos)}</section></div>`
   const count=sourceCoverCount(x)
   return count?`<div class="caseExhibition"><section class="coverShelf" aria-label="${l('책 표지','本の表紙','Book covers')}">${casePhotos(x.photos.slice(0,count))}</section></div>`:casePhotos(x.photos)
 }
 const caseRecords=x=>sourceCoverCount(x)?`<section class="recordShelf"><h3>${l('실물·제작 기록','実物・制作記録','Books & production archive')}</h3>${casePhotos(x.photos.slice(sourceCoverCount(x)))}</section>`:''

 const labelFor=x=>x.year!=null?`<span>${x.year}</span> · ${x.partner}`:x.partner
 // Gallery labels are editorial copy. Titles and credits come from the catalogue.
 const exhibitLabels={
 "gaeddirang_baekbbang1": [
  "제주에서 강릉까지, 여행지를 고르는 기준은 딱 하나. 그곳에 먹고 싶은 빵이 있을 것. 개띠랑이 빵집을 찾아다니며 만난 사람과 동네를 만화로 그렸다.",
  "済州島から江陵まで、パン屋をめぐる旅。パンが縁で出会った人々と街の日常を漫画に。",
  "From Jeju to Gangneung, Gaeddirang draws the people and neighbourhoods discovered one bakery at a time."
 ],
 "dasom_all_emotions_atlas": [
  "“오늘 기분이 어때?” 묻는 말에 늘 “그냥”이라고 답한다면, 이다솜이 그린 서른두 가지 감정 사이에서 지금 내 마음에 가까운 말을 골라 보자.",
  "「今日の気分は？」言葉に詰まったら、32の感情を描いた絵から今の気持ちを探してみよう。",
  "How are you feeling? When the words won’t come, try looking through Dasom’s drawings of 32 emotions."
 ],
 "duru_anxiety_night_walk": [
  "잠자리에 들면 오히려 또렷해지는 걱정들. 두루는 불면과 우울로 잠들지 못한 밤부터 다시 아침을 맞기까지의 시간을 산문으로 옮겼다.",
  "眠れない夜、ドゥルは不安と並んで歩く。朝が来るまでの時間を綴ったエッセイ集。",
  "On sleepless nights, anxiety walks beside Duru. These essays follow the hours until morning."
 ],
 "collective_breadful_day_needed": [
  "오늘 하루를 딱 한 장 남긴다면? 개띠랑은 좋아하는 것을, 다솜은 감정을, 두루는 속마음을 기록했다. 세 사람의 서로 다른 하루가 나란히 놓인 그림 에세이.",
  "好きなもの、今日の気分、胸の内。三人三様の一日を並べたイラストエッセイ。",
  "One illustrated book, three ways of keeping a diary. What did I love today? How did I feel? What did I keep to myself?"
 ],
 "gaeddirang_baekbbang2": [
  "첫 권에서 빵집을 따라 길을 나섰다면, 두 번째 여행에서는 사람이 보인다. 서울에서 제주까지, 빵 한 조각이 이어 준 인연에 개띠랑은 ‘빵연’이라는 이름을 붙였다.",
  "パンが結んだ縁を、作者は「빵연（パン縁）」と呼ぶ。旅の二年目、出会った人たちが漫画の主役に。",
  "In the second year of this comics journey, the people take centre stage. The artist calls these friendships 빵연, bonds made over bread."
 ],
 "dasom_uncomfortable_is_uncomfortable": [
  "질투가 날 때, 이미 지나간 일이 자꾸 후회될 때, 그 마음과 어떻게 지낼까? 이다솜이 얼른 덮어 두고 싶던 서른다섯 가지 감정에 하나씩 말을 건넨다.",
  "嫉妬や後悔にも話しかけられるだろうか。ダソムが目を背けたくなる35の感情と向き合う。",
  "What would you say to jealousy or regret? Dasom sits down with 35 feelings she would rather avoid."
 ],
 "dasom_caught_my_emotion": [
  "어느 날 감정이 몽땅 사라졌다! 기쁨과 슬픔, 화와 두려움을 찾아 떠나는 동화. 아이와 한 장씩 넘기며 서로에게 물어보자. “넌 어떤 감정을 제일 먼저 찾을래?”",
  "ある日、感情が全部消えた！喜び、悲しみ、怒り、怖さを探しにいく、親子で読める物語。",
  "One day, every feeling disappears. A read-aloud adventure in search of joy, sadness, anger and fear."
 ],
 "duru_someday_want_live_well": [
  "하루를 버티기 위해 쓰기 시작한 글에 어느 날 ‘잘 살고 싶다’는 마음이 고개를 든다. 우울과 무기력 속에서 두루가 그 마음을 발견하기까지의 기록.",
  "一日を乗り切るために書いた文章から、もう一度ちゃんと生きたいという思いが芽生えた。初版と改訂版を見比べて。",
  "Duru wrote to get through each day and found a wish to live well again. Compare the covers of the first and revised editions."
 ],
 "duru_toward_outside_of_depression": [
  "우울한 날에도 바깥이 궁금해지는 순간이 있다. 두루가 조금씩 세상에 다가간 날들을 적고, 개띠랑이 표지부터 본문까지 그림을 그렸다.",
  "ドゥルがふたたび外の世界に目を向けた瞬間。表紙から本文まで、Gaeddirangの絵がその歩みに寄り添う。",
  "Duru records small moments of reaching out while living with depression. Gaeddirang’s drawings accompany the essays from the cover in."
 ],
 "collective_gray_hair_so_what": [
  "흰머리 한 올을 발견했다. 그런데 그 옆에 요정까지 있다면? 이다솜과 두루의 글에 개띠랑의 그림이 더해진, 나이 드는 이야기.",
  "初めて見つけた白髪の隣に妖精がいたら？ 三人がユーモアたっぷりに語る、年を重ねる話。",
  "What if a fairy appeared next to your first grey hair? Dasom and Duru write about growing older with humour, with illustrations by Gaeddirang."
 ],
 "moongori": [
  "낯익은 물건과 가까운 사람 사이로 불안이 스며든다. 단편 한 편을 읽고 QR로 한 곡을 들어 보자. 여섯 편의 소설도, 여섯 곡의 음악도 신태림이 만들었다.",
  "見慣れた物や身近な人との間に忍び込む不安。短編六編を読み、QRコードから作者自身が作った六曲を聴く。",
  "Unease creeps into familiar objects and close relationships. Read six stories, then scan the QR code to hear six tracks by the author."
 ],
 "gaeddirang_bread_q_card": [
  "빵을 나눠 먹다가 한 장씩. 취향에서 기억으로, 기억에서 사람 이야기로 대화가 옮겨 간다.",
  "パンを分け合いながら一枚ずつ。好みの話が、思い出や大切な人の話へと広がっていく。",
  "Share some bread and draw a question. A conversation about taste can lead to a memory, then to someone you miss."
 ],
 "dasom_32_emotion_cards": [
  "오늘의 마음과 가장 닮은 그림을 골라 보세요. 서른두 가지 감정에 붙은 이름과 뜻을 함께 읽는 카드.",
  "今の気分にいちばん近い絵を選んでみてください。32の感情の名前と意味を一緒に読めるカード。",
  "Pick a picture that matches your mood. Discover the names and meanings of 32 emotions together."
 ],
 "dasom_35_uncomfortable_emotion_cards": [
  "같은 감정도 사람마다 불편한 정도가 다르다. 카드에 표시된 지수와 내가 느끼는 불편함을 비교해 보세요.",
  "同じ感情でも、居心地の悪さは人それぞれ。カードの数値と、自分の感じ方を比べてみてください。",
  "How uncomfortable does a feeling make you? Compare your answer with the rating on the card."
 ],
 "duru_check_card1": [
  "두루의 산문에서 고른 낱말 하나가 내 글의 첫 줄이 된다. 카드를 뽑고 떠오른 장면을 적어 보세요.",
  "ドゥルのエッセイから選んだ一語が、あなたの文章の書き出しに。浮かんだ情景を書いてみてください。",
  "Start with one word from Duru’s essays. Write down the first scene it brings to mind."
 ],
 "duru_check_card2": [
  "《우울의 바깥을 향하며》의 문장에 빈칸이 있다. 그 자리를 내 말로 채우며 읽는 글쓰기 카드.",
  "『우울의 바깥을 향하며』の一節に残された空欄。自分の言葉を入れて読み返す、書くためのカード。",
  "A sentence from Duru’s essays has a gap. Fill it in with your own words, then read it back."
 ],
 "daerim6": [
  "일곱 작가가 여덟 번 만나 각자의 사계절을 쓰고 다듬었다. 글과 이미지로 엮은 192쪽의 계절도감.",
  "七人が八回集まり、それぞれの四季を書き、推敲した。文章とイメージで綴る192ページの図鑑。",
  "Seven writers met eight times to revisit their seasons. Words and images fill this 192-page collection."
 ],
 "daerim5": [
  "자기 감정을 쓰고 고쳐 한 권으로 엮은 시민 작가들. 출판기념회에서는 직접 쓴 문장을 소리 내어 읽었다.",
  "自分の気持ちを書き、推敲して一冊に。出版記念会では市民作家たちが自作を朗読した。",
  "Local writers shaped their feelings into essays, then read their own words aloud at the book launch."
 ],
 "forest": [
  "같은 숲을 봄과 가을에 걸으면 어떤 문장이 남을까? 개인 책 15종과 두 계절의 공동문집이 탄생했다.",
  "同じ森を春と秋に歩いたら、どんな言葉が残るだろう。個人の本15点と季節ごとの文集二冊が生まれた。",
  "What changes when you walk the same woods in spring and autumn? Explore two seasonal anthologies from a project that also produced 15 individual books."
 ],
 "hojeo": [
  "매일 다니는 학교가 마음 탐험의 무대가 됐다. 세 학년 어린이의 글과 그림을 모은 한 권의 문집.",
  "通い慣れた学校が心を探検する舞台に。三つの学年の子どもたちの文章と絵を一冊に。",
  "Children from three grades explore their feelings on familiar school grounds through writing and drawing."
 ],
 "heungeop": [
  "기쁨, 분노, 당황, 슬픔, 응원. 한 반 아이들의 글과 두 컷 만화를 다섯 장으로 엮었다.",
  "喜び、怒り、戸惑い、悲しみ、応援。ひとクラスの文章と二コマ漫画を全五章に。",
  "One class, five chapters. Children tell their stories in words and two-panel comics."
 ],
 "poems": [
  "좋아하는 노래에서 한 줄을 골랐다. 열 학교 학생들이 그 한 줄에서 출발해 자기만의 시를 썼다.",
  "好きな歌から一行を選ぶ。十校の子どもたちが、そこから自分だけの詩を書いた。",
  "Each student chose a line from a favourite song. Across ten schools, those lines became starting points for poems."
 ],
 "village-stories-2026": [
  "영등포의 마을과 사람들을 기록한 원고를 개띠랑이 편집하고 디자인했다.",
  "永登浦のまちと人々を記録した原稿をGaeddirangが編集し、デザインを手がけた。",
  "Gaeddirang edited and designed this collection of stories about Yeongdeungpo and its people."
 ]
}
 const exhibitLabel=x=>txt(exhibitLabels[x.book==null?x.id:catalog.books[x.book].slug]||['','',''])
 const itemLink=x=>{
   const label=group(category)==='design'?exhibitLabel(x):''

   const name=`<strong${x.ko||x.id==='poems'?' lang="ko"':''}>${x.listing||x.title}</strong>`
   const byline=x.book!=null&&group(category)==='design'&&catalog.books[x.book].kind==='book'?txt(catalog.books[x.book].by):x.caption
   const line=`<small>${x.year!=null?x.year+' · ':''}${byline}</small>`
   const art=x.id==='poems'?printPair(x,'workArt','lazy'):x.art?`<span class="workArt${coverPair(x)?' coverPair':''}">${displayArt(x)}</span>`:''
   return withSeasons(x,`<a href="${path(x.key,x.id)}" data-work="${x.id}" class="${x.art?'workTile':'workLine'}">${art}
      <span class="workCaption">${name}${line}${label?`<span class="exhibitLabel">${label}</span>`:''}</span><span class="openArrow" aria-hidden="true">›</span></a>`)
 }
 const groupBlock=(list,cls)=>list.length?`<div class="${cls}">${list.map(itemLink).join('')}</div>`:''
 // Selected projects show real outcomes rather than a list of programme names.
 function selectedProjects(){
   const cases=institutions(), collabs=itemsFor('collabs')
   const find=id=>cases.find(x=>x.id===id)
   const sixth=find('daerim6'),fifth=find('daerim5')
   const covers=[
    [sixth,sixth.caption,l('일곱 작가가 여덟 번 만나 쓴 사계절의 기억','七人の書き手が八回の集まりで綴った四季の記憶','Seven writers, eight meetings and four seasons of memories'),l('두루 수업 기획·진행 · 개띠랑 편집·디자인','ドゥル 講座企画・進行／Gaeddirang 編集・デザイン','Workshop by Duru · Editing and design by Gaeddirang')],
    [fifth,fifth.caption,l('아홉 시민 작가의 에세이가 낭독으로 이어진 날','九人の市民作家が綴ったエッセイと朗読','Nine local writers, an essay collection and a reading'),l('두루 글쓰기·퇴고 지도 · 개띠랑 출판제작','ドゥル 執筆指導／Gaeddirang 制作','Writing guidance by Duru · Production by Gaeddirang')],
    [find('forest'),l('문화기관 · 프로젝트 교육','文化施設・プロジェクト学習','Cultural institution · Project-based education'),l('두 계절 20회, 개인 책 15종과 공동문집 2권','二つの季節・全20回、個人作品15種と共同文集2冊','20 workshops, 15 individual books and 2 anthologies'),l('경기문화재단 · 기획·글쓰기·편집디자인','京畿文化財団・企画・執筆・編集デザイン','Gyeonggi Cultural Foundation · Planning, writing & editorial design')],
    [find('hojeo'),l('학교 · 어린이 출판','学校・子どもの出版','Schools · Children’s publishing'),l('어린이들의 글과 그림이 한 권의 문집으로','子どもたちの文と絵が一冊の文集に','Children’s words and drawings become a class book'),l('원주 문막교육도서관 · 수업·편집·디자인·인쇄','原州 文幕教育図書館・講座・編集・デザイン・印刷','Munmak Education Library · Workshops, editing, design & print')],
    [find('heungeop'),l('흥업초등학교 · 학급 문집','흥업초등학교・学級文集','Heungeop Elementary · Class anthology'),l('다섯 가지 마음을 글과 두 컷 만화로','五つの気持ちを文章と二コマ漫画で','Five emotions in words and two-panel comics'),l('문막교육도서관 · 수업·편집·디자인·인쇄','文幕教育図書館・授業・編集・デザイン・印刷','Munmak Education Library · Workshops, editing, design & print')],
    [ourBooks().find(x=>x.id==='moongori'),l('독립출판 · 소설과 음악','独立出版・小説と音楽','Independent publishing · Fiction & music'),l('여섯 편의 소설과 여섯 곡의 음악을 한 권에','六編の小説と六曲の音楽を一冊に','Six stories and six original tracks in one book'),l('기획·편집·북디자인 | 개띠랑','企画・編集・装丁 | Gaeddirang','Planning, editing & design | Gaeddirang')],
    [find('poems'),l('화성오산교육지원청','華城烏山教育支援庁','Hwaseong Osan Office of Education'),l('초등학생 123명과 중학생 145명이 쓴 두 권의 시집','小学生123人と中学生145人による二冊の詩集','Two collections by 123 elementary and 145 middle school students'),l('개띠랑 · 편집·표지 디자인','Gaeddirang · 編集・装丁','Gaeddirang · Editing & cover design')],
   ]
   const records=[
    ...commissionedBooks().map(x=>[x,x.caption,l('편집·디자인','編集・デザイン','Editing & design')]),
    ...['mundeuk','writers-study','bread-detective','pencils','memez'].map(id=>{
      const x=collabs.find(c=>c.id===id)
      return [x,x.category,x.by]
    })
   ]
   const contributions=writing()
   return {covers,records,contributions,items:[...covers.map(([x])=>x),...records.map(([x])=>x),...contributions]}
 }
 function shelves(source=selectedProjects()){
   const {contributions,items}=source
   const group=(id,label,test)=>({id,label,items:items.filter(test)})
   const inList=ids=>x=>ids.includes(x.id)
   return [
    group('all',l('전체','すべて','All'),()=>true),
    group('library',l('도서관·문화기관','図書館・文化施設','Libraries & culture'),inList(['daerim6','daerim5','forest','village-stories-2026','writers-study'])),
    group('school',l('학교·교육청','学校・教育支援庁','Schools'),inList(['hojeo','heungeop','poems','pencils'])),
    group('partners',l('출판·협업','出版・コラボ','Publishing & collaborations'),inList(['moongori','mundeuk','bread-detective','memez'])),
    group('authors',l('외부 집필·기고','寄稿・挿絵','Writing & illustration'),inList(contributions.map(x=>x.id)))
   ]
 }
 function showroom(filter='all'){
   const all=selectedProjects(),groups=shelves(all),selected=groups.find(g=>g.id===filter)||groups[0]
   const {items}=selected
   const includes=x=>items.some(i=>i.id===x.id)
   const covers=all.covers.filter(([x])=>includes(x)),records=all.records.filter(([x])=>includes(x)),contributions=all.contributions.filter(includes)
   return `<section class="showroom" aria-labelledby="showroom-title">
     <div class="showroomHeader"><div><span class="folioEyebrow">SELECTED WORKS <span>·</span> ${all.items.length}</span>
       <h2 id="showroom-title">${l('함께 만든 책과 프로젝트','<span class="jpUnit">一緒につくった本と</span><span class="jpUnit">プロジェクト</span>','Books and projects we’ve made')}</h2></div>
       <p>${l('도서관에서 쓴 사계절의 기억, 교실에서 그린 두 컷 만화. 책을 펼쳐 함께 만든 사람들을 만나보세요.','図書館で綴った四季の記憶、教室で描いた二コマ漫画。本を開いて、作り手に出会ってください。','Four seasons of memories from a library. Two-panel comics from a classroom. Open a book to meet its makers.')}</p>
     </div>
     <div class="workFilters" role="group" aria-label="${l('작업별로 보기','分野で絞り込む','Filter projects')}">${groups.map(g=>`<button type="button" data-filter-work="${g.id}" aria-pressed="${selected.id===g.id}">${g.label} <small>${g.items.length}</small></button>`).join('')}</div>
     ${covers.length?`     <div class="showroomGrid">${covers.map(([x,kind,result,role],i)=>withSeasons(x,`<a class="showroomCard" href="${path(x.key,x.id)}" data-showcase="${x.id}">
       ${x.id==='poems'?printPair(x,'showroomPhoto','eager'):`<span class="showroomPhoto${coverPair(x)?' coverPair':''}">${displayArt(x,'eager',true)}</span>`}
       <span class="showroomCopy"><span class="showroomMeta"><small>${kind}</small><span aria-hidden="true">0${i+1}</span></span>
         ${x.id==='poems'?x.volumes.map(([,name,title],n)=>`<span class="volumeLine">
           <span>${name} · ${l('학생 작가 '+[123,145][n]+'명','児童・生徒'+[123,145][n]+'人',[123,145][n]+' student poets')}</span>
           <strong lang="ko">${title}</strong></span>`).join(''):`<span class="showroomTitle"><strong lang="ko">${x.title}</strong><span aria-hidden="true">↗</span></span>
         <span class="showroomResult">${result}</span>`}
         <span class="showroomRole">${role}</span>
         ${x.id==='poems'?`<span class="poemOpen">${l('두 권 살펴보기','二冊を見る','Explore both books')} <span aria-hidden="true">→</span></span>`:''}
       </span></a>`)).join('')}</div>`:''}
     ${records.length?`<h3 class="creditsTitle51">${l("시집과 기록집, 수업과 협업","詩集と記録集、講座とコラボ","Poetry, local histories and collaborations")}</h3><div class="projectIndex51">${records.map(([x,kind,role])=>`<a href="${path(x.key,x.id)}" data-showcase="${x.id}">
       <small>${x.year} · ${kind}</small>
       <strong${x.ko||x.listing?' lang="ko"':''}>${x.listing||x.title}</strong>
       <span>${role}</span><i aria-hidden="true">↗</i></a>`).join('')}</div>`:''}
     ${contributions.length?`<h3 class="creditsTitle51">${l('다른 출판사와 매체에서 쓴 글과 그린 그림','他の出版社や広報誌での執筆とイラスト','Writing and illustration for other publishers and magazines')}</h3>
     <div class="projectIndex51 credits51">${contributions.map(x=>`<a href="${path(x.key,x.id)}" data-showcase="${x.id}">
       <img loading="lazy" alt="" src="${x.art.startsWith('/')?x.art:'/assets/works/'+x.art+'.webp'}">
       <small>${x.id.startsWith('wind-')?x.partner:x.year+' · '+x.caption}</small>
       <strong lang="ko">${x.title}</strong>
       <span>${x.body}</span><i aria-hidden="true">↗</i></a>`).join('')}</div>`:''}
     </section>`
 }
 function activityAreas(){
   return [
    ['design',l('출판·편집디자인','出版・編集デザイン','Publishing & design'),l('작가의 원고를 다듬고, 글과 그림을 편집·디자인해 실제 책으로 만듭니다.','作家の原稿を整え、文章と絵を編集・デザインして本にします。','We edit manuscripts and turn writing and artwork into real books.')],
    ['schools',l('기관 교육·강연','教育・講演','Education & talks'),l('학교·도서관·문화기관에서 시 창작과 감정 글쓰기, 기록·책 만들기 활동을 진행합니다.','学校・図書館・文化施設で詩作、感情を綴る文章、記録と本づくりを行います。','We lead poetry, emotional writing, documentation and bookmaking with schools, libraries and cultural institutions.')],
    ['programs',l('책공방 모임','工房の集まり','Studio programmes'),l('함께 읽고 쓰고 걸으며, 나만의 이야기를 책으로 만드는 다양한 모임을 엽니다.','一緒に読み、書き、歩き、自分の物語を本にする集まりを開きます。','Join gatherings to read, write, walk and make your own book.')]
   ]
 }
 function activityGuide(home=false){
   const locale=languages[lang]
   const prefix=home?'/bookshop/':''
   return `<section class="activityGuide" aria-labelledby="activity-guide-title"><div class="activityGuideHead"><div><span class="folioEyebrow">WHAT WE DO</span><h2 id="activity-guide-title">${l('개띠랑이 하는 일','私たちの活動','What we do')}</h2></div>${home?'<a class="activityAll" href="/bookshop/#gallery/'+locale+'">'+worksLabel()+' ↗</a>':''}</div>
    <nav class="${home?'portfolioLinks':'activityLinks'}" aria-label="${l('세 가지 활동','三つの活動','Three areas of activity')}">${activityAreas().map(([key,title,summary],i)=>`<a class="activityItem" data-activity="${key}" href="${prefix}${key==='programs'?'#board/'+locale:path(key)}"><span class="activityNumber">0${i+1}</span><span><b>${title}</b><small>${summary}</small></span><i aria-hidden="true">↗</i></a>`).join('')}</nav>
    <div class="activitySecondary"><a href="${prefix}#gallery/${locale}/more">${l('작가별 이력','作家別の実績','Creator credits')} ↗</a><a href="${prefix}#gallery/${locale}/programs">${l('지난 모임 기록','開催記録','Past programmes')} ↗</a></div></section>`
 }
 function showroomDirectory(){
   const subtitles=[
    l('직접 펴낸 책과 기관의 의뢰로 함께 만든 책','自社刊行物と施設のためにつくった本','Our publications and commissioned books'),
    l('학교·도서관·문화기관과 함께한 교육 프로젝트','学校・図書館・文化施設との教育プロジェクト','Projects with schools, libraries and cultural institutions'),
    l('읽고 쓰고 만드는 책공방의 만남','読み、書き、つくる工房の集まり','Gatherings for reading, writing and making'),
    l('작가들이 참여한 다른 책과 글, 강연','作家が参加した本・文章・講演','Books, essays and talks by our creators'),
    l('다른 창작자와 함께한 기획과 전시','他のクリエイターとの企画・展示','Projects and exhibitions with fellow creators')
   ]
   return `<section class="showroomDirectory" aria-labelledby="directory-title"><h2 id="directory-title">${l('활동과 제작 기록','活動と制作の記録','Activities & project archive')}</h2>
     <div class="directoryList">${tabs().map(([key,label],i)=>`<a href="${path(key)}" class="directoryLink"><span class="directoryIndex">0${i+1}</span><span class="directoryCaption"><strong>${label}</strong><span>${subtitles[i]}</span></span><span aria-hidden="true">↗</span></a>`).join('')}</div></section>`
 }
 const showroomInvite=()=>`<section class="showroomInvite"><div><span class="folioEyebrow">WORK WITH US</span><h2>${l('함께 만들고 싶은 책이 있나요?','一緒につくりたい本はありますか？','Have a book you’d like to make?')}</h2><p>${l('교육 기획부터 글쓰기, 편집·디자인, 책 제작까지 필요한 협업 범위를 함께 이야기해요.','教育企画、文章、編集・デザイン、製本まで、ご相談ください。','Let’s discuss the scope of your project, from educational planning and writing to editorial design and book production.')}</p></div>${buttons('contact',l('협업 문의','連携のご相談','Discuss a collaboration')+' ↗','textLink')}</section>`
 const showroomPortal=()=>`<nav class="showroomPortal" aria-label="${l('온라인 책방 둘러보기','オンライン書店を巡る','Explore the online bookshop')}"><span>${l('개띠랑 온라인 책방','Gaeddirang オンライン書店','Gaeddirang online bookshop')}</span><a href="#shelf/${languages[lang]}">${l('책장','本棚','Books')}</a><a href="#board/${languages[lang]}">${l('모임 안내','集まりの案内','Programmes')}</a><a href="/#home/${languages[lang]}">${l('홈','ホーム','Home')} →</a></nav>`

 const archiveImage=id=>'/assets/program-archive/'+id+'.webp'
 function studioArchive(){
   const feed=l('당시 홍보물','当時の告知','Original announcement')
   const walk=completedPrograms()[0]
   const rows=[
    ['walk-and-write-3-review',-1,'walk3','224502728459',12,l('회양목 열매가 벌어지면 작은 부엉이를 닮습니다. 이다솜과 겨울 호숫가를 걸으며 열매와 겨울눈을 살펴보고, 길에서 만난 자연의 조각을 작은 책에 담았습니다.','ツゲの実が開くと、小さなフクロウのよう。イ・ダソムと冬の湖畔を歩き、木の実や冬芽を観察して、小さな本にまとめました。','An open boxwood pod looks like a tiny owl. On a winter walk with Dasom Lee, the group studied seed pods and winter buds, then made little books from the things they found.'),'224532564730',[
      ['lake',l('겨울 호숫가의 산책길','冬の湖畔の道','Winter lakeside path')],
      ['fruit',l('손바닥 위의 회양목 열매','手のひらのツゲの実','Boxwood pods in a palm')]]],
    ['make-my-book-1',5,'books','224450593424',10,l('아홉프레스 박지현 작가와 여섯 주 동안 원고를 다듬고 본문과 표지를 만들었습니다. 12월 4일, 책공방에 모여 인쇄를 마친 책을 처음 펼쳐 봤습니다.','アホププレスのパク・ジヒョンと6週間かけて原稿を整え、本文と表紙をデザイン。12月4日、工房で印刷を終えた本を開きました。','Over six weeks with Park Jihyun of Ahhope Press, writers worked on manuscripts, page layouts and covers. On December 4 they gathered at the studio to open their printed books.'),'224519022780'],
    ['read-dec',0,'read','224502728459',12,l('각자 가져온 책을 45분 동안 읽고 마음에 남은 대목을 나누는 모임입니다.','持ち寄った本を45分間読み、心に残った一節を分かち合う読書会。','Readers brought a book, read for 45 minutes and shared a passage that stayed with them.')],
    ['walk-2',1,'walk2','224466396206',11,l('이다솜과 동탄호수공원을 걸으며 눈에 들어온 풍경과 떠오른 생각을 글로 남기는 시간입니다.','イ・ダソムと東灘湖公園を歩き、目に留まった景色や思いを文章にします。','A walk through Dongtan Lake Park with Dasom Lee, writing down the sights and thoughts that surfaced.')],
    ['heart-1',2,'heart','224466396206',11,l('감정 카드와 질문을 따라 지난 하루를 돌아보고, 그때의 마음을 자신의 말로 적습니다.','感情カードと問いを手がかりに一日を振り返り、気持ちを自分の言葉で綴ります。','Emotion cards and questions help writers revisit a day and describe how it felt in their own words.')],
    ['drama-2',3,'drama','224466396206',11,l('일상의 한 장면을 짧은 극본으로 쓰고, 인물과 대사를 바탕으로 AI를 활용해 영상을 만드는 과정입니다.','日常の一場面を短い脚本にし、登場人物と台詞をもとにAIを活用して映像を作ります。','Writers turn an everyday scene into a short script, then use AI to bring their characters and dialogue to the screen.')],
    ['after-work',8,'after','224402708939',9,l('두루가 고른 문장과 질문을 따라 퇴근 후 90분 동안 일하며 미뤄 둔 이야기를 씁니다.','ドゥルが選んだ文章と問いを手がかりに、仕事帰りの90分間、自分の物語を綴ります。','A 90-minute writing session after work, guided by passages and questions selected by Duru.')],
    ['accordion',9,'feel','224401746381',9,l('감정 단어를 고르고 그날의 마음을 적어, 손으로 접은 작은 책에 담습니다.','感情を表す言葉を選び、その日の気持ちを書いて、手で折った小さな本に収めます。','Choose a word for a feeling, write about it and fold the pages into a small book.')],
    ['ai-writing',7,'ai','224401746381',9,l('기쁨과 화, 슬픔과 즐거움에 대해 직접 쓴 글을 AI와 함께 다듬는 모임입니다.','喜怒哀楽について自分で書いた文章を、AIとともに推敲します。','Writers draft their own stories of joy, anger, sorrow and delight, then use AI to help revise them.')],
   ]
   return rows.map(([id,i,art,source,m,body,review,photos=[]])=>{
    const title=i<0?l(walk.title,'散歩と文章・第3期','Walk and write · Group 3'):txt(catalog.past[i])
    const date=art==='books'?l('2026년 10–12월','2026年10〜12月','Oct–Dec 2026'):l('2026년 '+m+'월','2026年'+m+'月',({9:'Sep',11:'Nov',12:'Dec'})[m]+' 2026')
    const url=n=>'https://blog.naver.com/gaeddirang085/'+n
    return {...(i<0?walk:{}),id,key:'programs',title,ko:false,originalTitle:i<0?walk.title:catalog.past[i][0],year:2026,art:archiveImage(art),review,date,body,
     partner:i<0?walk.partner:l('개띠랑 프로그램 기록','Gaeddirangのプログラム記録','Gaeddirang programme archive'),
     photos:[[archiveImage(art),title+' · '+feed,feed]],records:photos.map(([k,t])=>[archiveImage(k),t,t]),
     links:[...(review?[[url(review),l('모임 후기 읽기','開催レポート','Read the report')]]:[]),[url(source),l('당시 공지 원문','当時のお知らせ','Original post')]],
    }
   })
 }
 // Only use reports already published in the programme archive.
 const seriesReports={
   'walk-and-write-3-review':'walk-and-write-4',
   'make-my-book-1':'make-my-book-second-2027'
 }
 function reportDay(id,day){
   const e=catalog.events.find(e=>e.slug===seriesReports[id])
   return e?.sessions.some(s=>s.date===day)?day:''
 }
 function returnToMeeting(id,day){
   const e=catalog.events.find(e=>e.slug===seriesReports[id])
   if(!e)return ''
   const suffix=reportDay(id,day)?'/'+day:''
   return `<a class="reportSchedule" href="/#home/${languages[lang]}/${e.slug}${suffix}"><span>${txt(e.title)}</span><span>${l('일정 보기','日程を見る','See dates')} →</span></a>`
 }
 function reportCard(x,compact=false,day=''){
   const walk=x.id==='walk-and-write-3-review'
   const title=x.title
   const story=walk?l('회양목 열매가 벌어지면 작은 부엉이를 닮습니다. 겨울 호숫가에서 주운 자연의 조각을 작은 책에 담았어요.','ツゲの実が開くと、小さなフクロウのよう。冬の湖畔で見つけた自然のかけらを、小さな本にまとめました。','An open boxwood pod looks like a tiny owl. On a winter walk by the lake, we gathered little finds and made them into books.'):
     l('여섯 주 동안 원고를 다듬고 표지와 본문을 만들었어요. 12월 4일, 책공방에 모여 인쇄를 마친 책을 처음 펼쳤습니다.','原稿を推敲し、表紙と本文をデザインした6週間。12月4日、工房で刷り上がった本を初めて開きました。','After six weeks of editing and designing pages and covers, the group met at the studio on 4 December to open their freshly printed books.')
   const images=walk?x.records.map(([url,alt])=>`<img src="${url}" alt="${alt}" loading="lazy">`).join(''):`<img src="${x.art}" alt="${l('1기 당시 홍보물','第1期の告知','Original Group 1 poster')}" loading="lazy">`
   return `<a class="studioStory ${walk?'walkStory':'bookStory'}" href="/bookshop/${path('programs',x.id)}${reportDay(x.id,day)?'/'+day:''}">
     <span class="storyArt">${images}</span>
     <span class="storyText"><small>${x.date} · ${l('모임 후기','開催レポート','Workshop report')}</small><strong>${title} <i aria-hidden="true">→</i></strong>
     ${compact?'':'<span>'+story+'</span>'}</span></a>`
 }
 function studioStories(){
   const stories=studioArchive().filter(x=>x.review&&seriesReports[x.id])
   return `<section class="studioStories"><div class="sectionhead">
     <h2>${icontext('pencil',l('지난 모임에서','工房の記録','Workshop stories'))}</h2>
     <a class="benchLink" href="/bookshop/${path('programs')}">${l('전체 기록','記録一覧','Archive')} →</a>
    </div>${stories.map(x=>reportCard(x)).join('')}</section>`
 }
 function relatedReport(slug,day){
   const id=Object.keys(seriesReports).find(id=>seriesReports[id]===slug)
   if(!id)return ''
   return reportCard(studioArchive().find(x=>x.id===id),true,day)
 }
 const pastNote=()=>l('종료된 모임입니다. 홍보물의 날짜·금액·신청 안내는 당시 기준입니다.','終了したプログラムです。画像内の日程・料金・申込情報は当時のものです。','These programmes have ended. Dates, fees and registration details on the posters are historical.')
 function studioWall(items){
   const tile=x=>`<a class="archiveTile" data-work="${x.id}" href="${path('programs',x.id)}"><img src="${x.art}" alt="" width="800" height="1000" loading="lazy"><small>${x.date} · ${x.review?l('후기와 사진','開催記録と写真','Report & photos'):l('당시 홍보물','当時の告知','Original poster')}</small><strong${x.ko?' lang="ko"':''}>${x.title}</strong></a>`
   return `<div class="studioWall"><div class="archiveNote"><span>${pastNote()}</span><a href="#board/${languages[lang]}">${l('현재 일정 보기','今の予定を見る','Current schedule')} →</a></div>
    <h2>${l('모임 후기','開催レポート','Studio stories')}</h2>
    <div class="recentReports">${items.filter(x=>x.review).map(x=>`<a class="reportLink" data-work="${x.id}" href="${path('programs',x.id)}"><img src="${x.art}" alt=""><small>${x.date} · ${x.records.length?l('후기와 사진','開催記録と写真','Report & photos'):l('모임 후기','開催記録','Report')}</small><strong${x.ko?' lang="ko"':''}>${x.title} ↗</strong><p>${x.body}</p></a>`).join('')}</div>
    <h2>${l('책공방 홍보물','プログラムの告知','Programme posters')}</h2><div class="archiveGrid">${items.filter(x=>!x.review).map(tile).join('')}</div>
    <h2>${l('그 밖의 모임','その他の集まり','Other gatherings')}</h2>
    <ul class="portfolioPast">${[4,6].map(i=>`<li>${txt(catalog.past[i])}</li>`).join('')}<li><a href="${path('joint','forest')}">${txt(catalog.past[10])} →</a></li></ul></div>`
 }

 function readingRoom(){
   return `<section class="readerStart">
     <div><h3>${l('“나도 개띠인데!”','「私もいぬ年です！」','“I was born in the Year of the Dog, too!”')}</h3>
     <p>${l('‘개띠와 함께’라는 뜻의 개띠랑은 빵을 찾아 떠난 여행과 말로 다 못 한 마음을 책으로 만듭니다. 개띠랑이 펴낸 열한 권 중 어떤 책에 내 이야기가 있을까요?','「いぬ年の人と一緒に」という意味のGaeddirang。パンを探す旅や、言葉にしにくい気持ちを本にしています。Gaeddirangの本11冊の中に、あなたの物語もあるでしょうか。','Gaeddirang means “with someone born in the Year of the Dog.” We make books about journeys in search of bread and feelings that are hard to put into words. Which of our eleven books has a little of your story in it?')}</p></div>
     <img src="/assets/images/gaeddirang-book-presenter.webp" alt="">
   </section>`
 }
 function collection(items){
   const tab=group(category)
   const art=items.filter(x=>x.art)
   const textOnly=items.filter(x=>!x.art)
   const section=(name,list)=>`<section class="bookSet"><h2>${name}</h2>${groupBlock(list.filter(x=>x.art),'workGrid')}${groupBlock(list.filter(x=>!x.art),'workLines')}</section>`
   if(tab==='design'){
     const books=items.filter(x=>x.book!=null&&catalog.books[x.book].kind==='book')
     const cards=items.filter(x=>x.book!=null&&catalog.books[x.book].kind==='card')
     return readingRoom()+
      section(l('개띠랑이 펴낸 책','自社刊行物','Our books'),books)+
      section(l('기관 협력 출판·편집디자인','連携出版・編集デザイン','Commissioned books & editorial design'),institutions().concat(commissionedBooks()))+
      section(l('기록 카드','記録カード','Card decks'),cards)
   }
   if(tab==='schools')return `<p class="shelfLead">${l('학교·도서관·문화기관에서 진행한 글쓰기, 감정기록, 책 만들기의 실제 작업을 모았습니다.','学校・図書館・文化機関で行った執筆、感情記録、本づくりの実績です。','Writing, emotional reflection and bookmaking with schools, libraries and cultural institutions.')}</p>`+
     section(l('글이 책이 된 교육 프로젝트','本になった教育プロジェクト','Educational book projects'),institutions())+
     section(l('작가의 기관 강연·워크숍','作家の講演・ワークショップ','Guest talks and workshops'),educationLectures())+workshopCases()
   if(tab==='programs')return studioWall(items)
   if(tab==='more')return creators().map((name,n)=>section(name,items.filter(x=>x.person===n).concat(educationLectures().filter(x=>x.person===n)))).join('')
   return groupBlock(art,'workGrid')+groupBlock(textOnly,'workLines')
 }
 function companion(x){
   if(x.book==null)return ''
   const slug=catalog.books[x.book].slug
   const links=[
     ['gaeddirang_baekbbang1','gaeddirang_baekbbang2'],
     ['gaeddirang_baekbbang2','gaeddirang_bread_q_card'],
     ['dasom_all_emotions_atlas','dasom_32_emotion_cards'],
     ['dasom_uncomfortable_is_uncomfortable','dasom_35_uncomfortable_emotion_cards'],
     [seriesSlug,'duru_check_card1'],
     ['duru_toward_outside_of_depression','duru_check_card2']
   ]
   const pair=links.find(([a])=>a===slug)||links.find(([,b])=>b===slug)
   if(!pair)return ''
   const next=pair.find(id=>id!==slug)
   const target=catalog.books.find(b=>b.slug===next)
   if(!target)return ''
   const url=path(target.kind==='card'?'press':'design',next===seriesSlug?'editions':next)
   return `<a class="companion" href="${url}"><small>${l('이어 보기','あわせて見る','Explore next')}</small><strong lang="ko">${target.title}</strong><span aria-hidden="true">→</span></a>`
 }
 function detail(x,day){
   const bookInfo=x.book==null?'':`<div class="workActions">
     ${buttons('book'+x.book,l('책장에서 보기','本棚で見る','View on shelf'),'textLink')}
     ${buyLink(catalog.books[x.book])}
   </div>`
   if(x.id==='editions')return editions(bookInfo+companion(x))
   const makers=x.people?`<div class="caseTeam"><h4>${l('함께 만든 사람들','一緒に作った人たち','Who made it')}</h4>${creditRows(x.people,'makers')}</div>`:''
   return `<article class="caseEntry${x.photos?'':' typeOnly'}" data-project="${x.id}">
     <div class="caseTitle"><div class="casePartner">${labelFor(x)}</div>
       <h2${x.ko?' lang="ko"':''}>${x.title}</h2>${x.key==='programs'?`${lang&&x.originalTitle?'<p class="programmeOriginal" lang="ko">'+x.originalTitle+'</p>':''}<p class="archiveWarning">${pastNote()}</p>${returnToMeeting(x.id,day)}`:''}</div>
     ${x.photos?caseExhibition(x):''}
     <div class="caseText">
      <p>${x.body}</p>
      ${x.by?`<p class="workBy">${x.by}</p>`:''}
      ${x.status?`<p class="pubStatus">${x.status}</p>`:''}
      ${identifiers[x.id]?`<small class="reg">ISBN ${identifiers[x.id]}</small>`:''}
      ${x.links?`<div class="sources">${x.links.map(([url,name])=>koreanLink(url,name)).join('')}</div>`:''}
      ${x.volumes?volumes(x.volumes):''}
      ${x.extra||''}${x.photos?makers:''}${bookInfo}${companion(x)}
     </div>
     ${!x.photos?makers:''}
     ${x.records?.length?`<section class="recordShelf"><h3>${l('모임에서 남긴 장면','活動の記録','From the workshop')}</h3>${casePhotos(x.records)}</section>`:caseRecords(x)}
   </article>${x.id==='forest'?seasons():''}`
 }
 function select(key,id){
   category=['joint','press',...tabs().map(t=>t[0])].includes(key)?key:'all'
   if(!id||category==='all')return ''
   return itemsFor(category).some(x=>x.id===id&&x.key===category)?id:''
 }
 const current=()=>category
 function projectPager(project,filter){
   const groups=shelves()
   const selected=groups.find(g=>g.id===filter&&g.items.some(x=>x.id===project))||groups[0]
   const list=selected.items
   const i=list.findIndex(x=>x.id===project)
   if(i<0)return ''
   const step=(offset,label)=>{
     const item=list[(i+offset+list.length)%list.length]
     return `<a href="${path(item.key,item.id)}" data-step="${item.id}" aria-label="${label} · ${item.title}" title="${item.title}"><span aria-hidden="true">${offset<0?'←':'→'}</span></a>`
   }
   return `<nav class="projectPager" aria-label="${l('함께 만든 책 둘러보기','制作した本を巡る','Browse selected works')}">
     <a class="toProjects" href="${path('all')}"><svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M0 0h7v7H0zM9 0h7v7H9zM0 9h7v7H0zM9 9h7v7H9z"/></svg>${selected.id==='all'?l('전체 작업','制作一覧','All projects'):l('목록으로','一覧へ','Back to list')}</a>
     ${step(-1,l('이전 작업','前の作品','Previous project'))}
     <span class="projectCount"><b>${i+1}</b> / ${list.length}</span>
     ${step(1,l('다음 작업','次の作品','Next project'))}
   </nav>`
 }
 function render(project,fromShowroom=false,filter="all",day=""){
   const pager=project&&fromShowroom?projectPager(project,filter):''

   const items=itemsFor(category)
   const overview=category==='all'
   const tab=overview?'all':group(category)
   const work=items.find(x=>x.id===project)
   const inquiry=buttons('contact',l('제작 문의','制作のご相談','Work with us')+' →','textLink')
   const title=l('개띠랑의 책과 활동','Gaeddirang の本と活動','Gaeddirang’s books & activities')
   const lead=l('책을 읽고 쓰고 만드는 작은 문화공간','本を読み、書き、つくる小さな文化の場','A small cultural space to read, write and make books')
   const heading=work?`<div class="workBreadcrumb"><a href="${path('all')}">${title}</a><span aria-hidden="true">/</span><a class="workReturn" href="${path(tab)}">${tabName(tab)}</a></div>`:
     `<div class="galleryMasthead"><span class="folioEyebrow">GAEDDIRANG <span> / </span> BOOKS & ACTIVITIES</span><h1><a href="${path('all')}">${title}</a></h1><p class="portfolioIntro">${lead}</p></div>`
   const nav=`<nav class="folioNav" aria-label="${worksLabel()}"><a class="folioOverview" href="${path('all')}"${overview?' aria-current="page"':''}>${l('전체 소개','全体紹介','Overview')}</a>${tabs().map(([key,label])=>
     `<a href="${path(key)}" data-works="${key}"${key===tab?' aria-current="page"':''}>${label}</a>`).join('')}</nav>`
   return `<div class="galleryView">
     ${pager||showroomPortal()+`<div class="galleryHead">${heading}${inquiry}</div>`}
     ${work?'':nav}
     <div class="collections" data-collection="${tab}">${work?detail(work,day):overview?activityGuide()+showroom(filter)+showroomDirectory()+showroomInvite():`<h2 class="collectionTitle">${tabName(tab)}</h2>`+collection(items)+showroomInvite()}</div>
     ${pager?`<div class="projectEnd">${inquiry}${pager}${showroomPortal()}</div>`:''}
   </div>`
 }

 const binding=(art,alt="",flat=false)=>displayArt({art,key:"design"},"lazy",flat).replaceAll("<span","<i").replaceAll("</span>","</i>").replace('class="book34','role="img" aria-label="'+alt+'" class="book34')
 return {studioStories,relatedReport,reportDay,showroom,binding,frontCover:(art,alt)=>binding(art,alt,true),render,entrance,byAuthor,credit,enlarge,select,current,activityGuide,worksLabel}
})()
