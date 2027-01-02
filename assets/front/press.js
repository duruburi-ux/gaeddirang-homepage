const languageMenu=()=>`<div class="lang" role="group" aria-label="${l('언어 선택','言語を選ぶ','Choose language')}">${['한국어','日本語','EN'].map((v,i)=>`<button data-act="lang${i}" lang="${['ko','ja','en'][i]}" aria-label="${i===2?'English':v}" aria-pressed="${i===lang}">${v}</button>`).join('')}</div>`
function render(){
 if(window.shopTour)return shopTour.render()
 document.body.classList.toggle('fair',isFair)
 html.lang=['ko','ja','en'][lang]
 document.title=isFair?l('개띠랑의 책장 | 도서전','Gaeddirang の本棚','Gaeddirang Books | Book fair'):l('개띠랑 | 동탄 책공방','Gaeddirang 本の工房','Gaeddirang Books | Dongtan')
 const locale=languages[lang]
 const bookCount=catalog.books.filter(b=>b.kind==='book').length
 const tourPath='/bookshop/#shelf/'+locale
 const workPath='/bookshop/#gallery/'+locale
 const nav=isFair?[
    buttons('books',l('책과 카드','本とカード','Books & cards')),
    buttons('people',l('만든 사람들','作り手','Creators')),
    buttons('contact',l('출판·판권 문의','お問い合わせ','Contact')),
    buttons('local',icontext('pin',l('동탄 책공방','東灘の工房','Bookshop')),'to-local')
  ].join(''):[
   buttons('events',l('모임 안내','集まり','Programmes')),
   `<a href="${workPath}">${workGallery.worksLabel()}</a>`,
   buttons('books',l('책과 카드','本とカード','Books & cards')),
   `<a href="${tourPath}">${l('책방 둘러보기','本の工房を巡る','Explore')}</a>`,
   `<a class="playNav" href="/play/#${locale}">${l('책방 놀이터','本の遊び場','Playroom')}</a>`
 ].join('')
 const direct=l('오시는 길','アクセス','Directions'), join=l('모임과 일정','集まりの日程','Programmes')
 const artistsTitle=l('세 작가의 캐릭터를 누르면 작가별 책장이 열려요.','三人をタップすると、それぞれの本棚が開きます。','Choose a creator to open their bookshelf.')
 const shopName=isFair?fairName():l('개띠랑 <em>책공방</em>','Gaeddirang <em>本の工房</em>','Gaeddirang <em>Books</em>')
 const headline=isFair?fairPitch():l('빵을 찾아 떠난 여행은 만화로, 마음은 책과 카드로.<br>동탄에서 함께 읽고 쓰며 책을 만듭니다.','パン屋を巡る旅は漫画に、気持ちは本やカードに。<span class="placeName">トンタンの工房</span>で一緒に読み、書き、本を作ります。','We turn bakery trips into comics and feelings into books and cards. Join us in Dongtan to read, write and make books.')
 const location=l('동탄 라크몽 B동 2층 W241호','東灘 ラクモン B棟 2階 W241号','Lac Mong, Dongtan · B, 2F, W241')
 const hours=shopHours(true).split(lang===1?'・':' · ').map(t=>'<span>'+t+'</span>').join('')
 const closed=closureMessage()
 const contact=l('출판·판권 문의','出版・版権のご相談','Publishing & rights')
 const names=[l('개띠랑','Gaeddirang','Gaeddirang'),l('이다솜','ダソム','Dasom'),l('장두루','ドゥル','Duru')]
 front.innerHTML=`
 <header>
   <a class="brand" href="/#home/${locale}" aria-label="${l('개띠랑 홈','ホーム','Gaeddirang home')}"><img src="/assets/images/brand/gd-universe-logo.png" alt="개띠랑"></a>
   <nav aria-label="${l('주 메뉴','メインメニュー','Main navigation')}">${nav}</nav>
   ${languageMenu()}
 </header>
 <main id="main">
  <div class="room">
    ${isFair?awning():''}
    <section class="hanging">
      <div class="sign">
       <div class="bolts"></div>
       ${isFair?fairKicker():''}<div class="rubric">${icon('logo')} ${l('동탄호수공원 옆 독립출판사','湖のそばの小さな出版社','An independent press in Korea')}</div>
       <h1>${shopName}</h1>
       <p>${headline}</p>
       <div class="tools">${isFair?fairTools():''}${isFair?'':buttons('events',icontext('cal',join),'solid')}${isFair?'':buttons('visit',icontext('pin',direct),'clear')}</div>
      </div>
    </section>
    <div class="artists" role="group" aria-label="${artistsTitle}">
      <img class="originals" alt="${l('개띠랑, 이다솜, 장두루의 작업대','机を囲む三人','Gaeddirang, Dasom and Duru at work')}" src="${roomPic}" width="1200" height="800">
      ${catalog.people.map((person,n)=>buttons('author'+n,'<span>'+names[n]+'<i aria-hidden="true">›</i></span>','meet m'+n,txt(person.name)+' · '+l('작가 책장','作家の本棚','Creator shelf'))).join('')}
    </div>
  </div>
  ${isFair?fairTables()+caseEntry()+daerimShelf(workPath):`
  <section class="welcome">
   ${buttons('visit',icontext('pin',location)+'<span class="hours">'+hours+'</span>','place')}
   ${closed?'<span class="closed">'+closed+'</span>':''}
   ${buttons('contact',icontext('mail',contact)+'<i aria-hidden="true">›</i>','rights')}
  </section>
  <div class="tables activityTables">
   ${frontMeetings()}
   <section class="ourbooks">
    <div class="sectionhead"><h2>${icontext('books',l('개띠랑의 책','私たちの本','Our books'))}</h2>${buttons('printed',l('책 '+bookCount+'종 보기','全'+bookCount+'冊','All '+bookCount+' books')+'　→')}</div>
    <div class="realbooks">${catalog.books.slice(0,4).map((book,n)=>buttons('book'+n,workGallery.frontCover(covers[n],book.title)+'<span aria-hidden="true">'+book.title+'</span>','volume')).join('')}</div>
   </section>
   ${workGallery.studioStories()}
  </div>
  ${workGallery.activityGuide(true)}
  ${daerimShelf(workPath)}
  <section class="atBench">
    <div class="sectionhead"><h2>${icontext('books',l('책이 되기까지','本ができるまで','Making books'))}</h2>
    <a class="benchLink" href="${workPath}">${l('책과 활동 보기','本と活動を見る','Explore books & activities')}　→</a></div>
    <a href="${workPath}" class="benchStory">
      <img class="benchPhoto" loading="lazy" src="${workshop}" alt="">
      <div class="benchText"><b>${l('한 사람의 소설부터 한 교실의 문집까지','一人の小説から、クラスの文集まで','From one writer’s stories to a classroom anthology')}</b>
      <p>${l('작가의 원고를 편집하고 표지와 본문을 디자인합니다. 학교와 도서관에서는 어린이와 시민이 직접 쓴 글과 그림을 모아 한 권의 책으로 엮습니다.','原稿を編集し、表紙と本文をデザインします。学校や図書館では、子どもたちや地域の人が書いた文章や絵を一冊の本にまとめます。','We edit manuscripts and design covers and interiors. At schools and libraries, we bring children’s drawings and local writers’ stories together in print.')}</p></div>
      <div class="benchBooks">${workGallery.frontCover('/assets/moongori/cover.png','문고리')}${workGallery.frontCover('hojeo','우당탕탕 호저초 마음탐험대!')}${workGallery.frontCover('forest-spring-cover','숲의 문장들')}</div>
    </a>

  </section>
  ${caseEntry()}
  <a class="playInvite" href="/play/#${locale}">
   <span class="playInviteBadge" aria-hidden="true">PLAY</span>
   <span><b>${l('책방 놀이터','本の遊び場','Bookshop playroom')}</b><small>${l('사라진 한 권을 찾고, 세 가지 놀이로 도장을 모아요.','消えた一冊を探して、3つのゲームでスタンプを集めよう。','Find the missing book and collect three game stamps!')}</small></span>
   <span class="playInviteArrow" aria-hidden="true">→</span>
  </a>
  <div class="bottomrow">
   ${buttons('people','<div><h2>'+icontext('paw',l('책을 만든 세 사람','三人の作り手','Meet the team'))+'</h2><p>'+catalog.people.map(p=>'<span style="white-space:nowrap">'+txt(p.name)+'</span>').join(' · ')+'</p></div><aside>'+faces.map(f=>'<img src="'+f+'" alt="">').join('')+'</aside>','bottomlink people')}
   <a class="one-card-link" href="/cards/${lang?'#'+locale:''}"><img alt="" src="/cards/back.svg" width="23" height="38"><b>${l('카드 한 장','カードを一枚','Pick a card')}</b><span>${l('책공방의 질문 카드 한 장을 만나보세요.','工房の問いのカードを一枚引いてみましょう。','Try a question card from our bookshop.')}</span><i aria-hidden="true">→</i></a>
  </div>
  ${buttons('fair',icontext('books',l('해외 독자를 위한 도서전 책장','ブックフェア向けカタログ','Book fair catalogue'))+'<i>›</i>','openFair')}
  `}
  ${siteFooter()}
 </main>`
}

function daerimShelf(workPath){return `  <section class="atBench libraryBooks">
    <div class="sectionhead"><h2>${icontext('books',l('함께 만든 책','一緒につくった本','Books made together'))}</h2>
    <a class="benchLink" href="${workPath}">${l('전체 보기','すべて見る','View all')} →</a></div>
    <div class="librarySpread">
      <div class="libraryIntro">
       <b>${l('대림도서관 기록공작소','大林図書館の記録工房','Daerim Library writing workshops')}</b>
       <p>${l('5기에는 마음을, 6기에는 계절을 기록했습니다. 두루와 함께 쓰고 다듬은 시민 작가들의 글을 개띠랑이 두 권의 책으로 엮었습니다.','心の動きを綴った一年、その翌年は四季の記憶を。市民の皆さんがドゥルと書き、推敲した文章を、Gaeddirangが二冊にまとめました。','One year, local writers explored their feelings. The next, they wrote about the seasons. Duru led the workshops and Gaeddirang edited and designed both collections.')}</p>
       <a href="${workPath}/design">${l('출판·편집디자인 보기','出版・編集デザインを見る','Explore publishing & design')} →</a>
      </div>
      ${[[6,'나의 계절도감','daerim6-cover.png'],[5,'감정을 쓰다, 나를 만나다','daerim5-front.webp']].map(([n,title,image])=>`<a class="libraryBook" href="${workPath}/joint/daerim${n}">
       <img loading="lazy" src="/assets/works/${image}" alt="">
       <small>${l('기록공작소 '+n+'기','記録工房 第'+n+'期','Workshop '+n)} · ${2020+n}</small>
       <strong lang="ko">${title}</strong></a>`).join('')}
    </div>
  </section>
`}
