const languageMenu=()=>`<div class="lang" role="group" aria-label="${l('언어 선택','言語を選ぶ','Choose language')}">${['한국어','日本語','EN'].map((v,i)=>`<button data-act="lang${i}" lang="${['ko','ja','en'][i]}" aria-label="${i===2?'English':v}" aria-pressed="${i===lang}">${v}</button>`).join('')}</div>`
function render(){
 if(window.shopTour)return shopTour.render()
 document.body.classList.toggle('fair',isFair)
 html.lang=['ko','ja','en'][lang]
 document.title=isFair?l('개띠랑의 책장 | 도서전','Gaeddirang の本棚','Gaeddirang Books | Book fair'):l('개띠랑 | 동탄 책공방','Gaeddirang 本の工房','Gaeddirang Books | Dongtan')
 const locale=languages[lang]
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
 const direct=l('오시는 길','アクセス','Directions'), join=l('모임 보기','集まりと予約','Events')
 const artistsTitle=l('세 작가의 캐릭터를 누르면 작가별 책장이 열려요.','三人をタップすると、それぞれの本棚が開きます。','Choose a creator to open their bookshelf.')
 const shopName=isFair?fairName():l('개띠랑 <em>책공방</em>','Gaeddirang <em>本の工房</em>','Gaeddirang <em>Books</em>')
 const headline=isFair?fairPitch():l('책을 읽고, 쓰고, 만드는 작은 문화공간.<br>출판과 책 만들기 교육, 다양한 모임을 엽니다.','本を読み、書き、つくる小さな文化の場。<br>出版、本づくり教育、さまざまな集まりを開きます。','A small cultural space to read, write and make books. Publishing, bookmaking education and gatherings.')
 const location=l('동탄 라크몽 B동 2층 W241호','東灘 ラクモン B棟 2階 W241号','Lac Mong, Dongtan · B, 2F, W241')
 const hours=shopHours()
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
       <div class="tools">${isFair?fairTools():''}${isFair?'':buttons('events',icontext('cal',orderedEvents('events').length?l('모임 안내·신청','集まりと予約','Programmes & booking'):join),'solid')}${isFair?'':buttons('visit',icontext('pin',direct),'clear')}</div>
      </div>
    </section>
    <div class="artists" role="group" aria-label="${artistsTitle}">
      <img class="originals" alt="${l('개띠랑, 이다솜, 장두루의 작업대','机を囲む三人','Gaeddirang, Dasom and Duru at work')}" src="${roomPic}" width="1200" height="800">
      ${catalog.people.map((person,n)=>buttons('author'+n,'<span>'+names[n]+'<i aria-hidden="true">›</i></span>','meet m'+n,txt(person.name)+' · '+l('작가 책장','作家の本棚','Creator shelf'))).join('')}
    </div>
  </div>
  ${isFair?fairTables()+caseEntry():`
  <section class="welcome">
   ${buttons('visit',icontext('pin',location)+'<span class="hours">'+hours+'</span>','place')}
   ${closed?'<span class="closed">'+closed+'</span>':''}
   ${buttons('contact',icontext('mail',contact)+'<i aria-hidden="true">›</i>','rights')}
  </section>
  ${caseEntry()}
  <a class="playInvite" href="/play/#${locale}">
   <span class="playInviteBadge" aria-hidden="true">PLAY</span>
   <span><b>${l('책방 놀이터','本の遊び場','Bookshop playroom')}</b><small>${l('사라진 한 권을 찾고, 세 가지 놀이로 도장을 모아요.','消えた一冊を探して、3つのゲームでスタンプを集めよう。','Find the missing book and collect three game stamps!')}</small></span>
   <span class="playInviteArrow" aria-hidden="true">→</span>
  </a>
  ${workGallery.activityGuide(true)}
  <div class="tables activityTables">
   ${frontMeetings()}
   <section class="ourbooks">
    <div class="sectionhead"><h2>${icontext('books',l('개띠랑의 책','私たちの本','Our books'))}</h2>${buttons('books',l('전체 '+catalog.books.length+'종 보기','全'+catalog.books.length+'点','All '+catalog.books.length+' titles')+'　→')}</div>
    <div class="realbooks">${catalog.books.slice(0,4).map((book,n)=>buttons('book'+n,'<img src="'+covers[n]+'" alt="'+book.title+'"><span aria-hidden="true">'+book.title+'</span>','volume')).join('')}</div>
   </section>
  </div>
  <section class="atBench">
    <div class="sectionhead"><h2>${icontext('books',l('책이 되기까지','本ができるまで','Making books'))}</h2>
    <a class="benchLink" href="${workPath}">${l('책과 활동 보기','本と活動を見る','Explore books & activities')}　→</a></div>
    <a href="${workPath}" class="benchStory">
      <img class="benchPhoto" loading="lazy" src="${workshop}" alt="">
      <div class="benchText"><b>${l('책을 만들고, 교육하고, 사람을 잇습니다.','本をつくり、学び、人をつなぐ。','Making books, learning and connecting people.')}</b>
      <p>${l('화성·오산 열 학교의 시집, 원주 어린이 문집, 경기상상캠퍼스 숲의 문장들, 대림도서관 계절도감과 영등포 마을이야기. 글쓰기 수업부터 편집·디자인까지 함께합니다.','華城・烏山の十校の詩集、原州の児童文集、京畿想像キャンパスの森の記録、大林図書館の季節の本と永登浦の地域記録。文章講座から編集・デザインまで手がけます。','Poetry from ten schools, classroom anthologies in Wonju, forest writing at Gyeonggi Sangsang Campus, Daerim Library essays and Yeongdeungpo’s local stories. We work from writing education through editing and design.')}</p></div>
      <div class="benchBooks"><img loading="lazy" src="/assets/moongori/cover.png" alt="문고리"><img loading="lazy" src="/assets/books/duru_anxiety_night_walk.jpg" alt="불안과 밤 산책"><img loading="lazy" src="/assets/books/duru_toward_outside_of_depression.jpg" alt="우울의 바깥을 향하며"></div>
    </a>

  </section>
  <div class="bottomrow">
   ${buttons('people','<div><h2>'+icontext('paw',l('책을 만든 세 사람','三人の作り手','Meet the team'))+'</h2><p>'+catalog.people.map(p=>'<span style="white-space:nowrap">'+txt(p.name)+'</span>').join(' · ')+'</p></div><aside>'+faces.map(f=>'<img src="'+f+'" alt="">').join('')+'</aside>','bottomlink people')}
   <a class="one-card-link" href="/cards/${lang?'#'+locale:''}"><img alt="" src="/cards/back.svg" width="23" height="38"><b>${l('카드 한 장','カードを一枚','Pick a card')}</b><span>${l('책공방의 질문 카드 한 장을 만나보세요.','工房の問いのカードを一枚引いてみましょう。','Try a question card from our bookshop.')}</span><i aria-hidden="true">→</i></a>
  </div>
  ${buttons('fair',icontext('books',l('해외 독자를 위한 도서전 책장','ブックフェア向けカタログ','Book fair catalogue'))+'<i>›</i>','openFair')}
  `}
  ${siteFooter()}
 </main>`
}
