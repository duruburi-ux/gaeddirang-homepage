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
   buttons('books',l('책과 카드','本とカード','Books')),
   buttons('events',l('모임 일정','集まり','Events')),
   `<a href="${tourPath}">${l('책방 탐험','書店探検','Explore')}</a>`,
   `<a href="${workPath}">${l('작업 전시','制作実績','Our work')}</a>`,
   buttons('write',l('두루쓰기','執筆室','Writing'))
 ].join('')
 const direct=l('오시는 길','アクセス','Directions'), join=l('모임 보기','集まりと予約','Events')
 const artistsTitle=l('세 작가의 캐릭터를 누르면 작가별 책장이 열려요.','三人をタップすると、それぞれの本棚が開きます。','Choose a creator to open their bookshelf.')
 const shopName=isFair?fairName():l('개띠랑 <em>책공방</em>','Gaeddirang <em>本の工房</em>','Gaeddirang <em>Books</em>')
 const headline=isFair?fairPitch():l('빵집을 따라 떠난 여행과<br>말로 다 못 한 마음을 책으로 만들어요.','パンの旅や言葉にしにくい気持ちを、<br>絵と文章で本にしています。','We make books about bakery trips and feelings that are hard to put into words.')
 const location=l('동탄 라크몽 B동 2층 W241호','東灘 ラクモン B棟 2階 W241号','Lac Mong, Dongtan · B, 2F, W241')
 const hours=l('화–일 13:00–20:00','火〜日 13:00–20:00','Tue–Sun 13:00–20:00')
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
       <div class="tools">${isFair?fairTools():''}${isFair?'':buttons('events',icontext('cal',orderedEvents('events').length?l('모임 신청','集まりと予約','Book a group'):join),'solid')}${isFair?'':buttons('visit',icontext('pin',direct),'clear')}</div>
      </div>
    </section>
    <div class="artists" role="group" aria-label="${artistsTitle}">
      <img class="originals" alt="${l('개띠랑, 이다솜, 장두루의 작업대','机を囲む三人','Gaeddirang, Dasom and Duru at work')}" src="${roomPic}" width="1200" height="800">
      ${catalog.people.map((person,n)=>buttons('author'+n,'<span>'+names[n]+'<i aria-hidden="true">›</i></span>','meet m'+n,txt(person.name)+' · '+l('작가 책장','作家の本棚','Creator shelf'))).join('')}
    </div>
  </div>
  ${isFair?fairTables():`
  <section class="welcome">
   ${buttons('visit',icontext('pin',location)+'<span class="hours">'+hours+'</span>','place')}
   ${closed?'<span class="closed">'+closed+'</span>':''}
   ${buttons('contact',icontext('mail',contact)+'<i aria-hidden="true">›</i>','rights')}
  </section>
  <a class="one-card-link" href="/cards/${lang?'#'+locale:''}"><img alt="" src="/cards/back.svg" width="23" height="38"><b>${l('카드 한 장','カードを一枚','Pick a card')}</b><span>${l('두루쓰기 질문을 뽑아 보세요.','一枚選んで、問いを読みましょう。','Choose a Duru Writing prompt.')}</span><i aria-hidden="true">→</i></a>
  <div class="tables">
   <section class="ourbooks">
    <div class="sectionhead"><h2>${icontext('books',l('개띠랑의 책','私たちの本','Our books'))}</h2>${buttons('books',l('전체 '+catalog.books.length+'종 보기','全'+catalog.books.length+'点','All '+catalog.books.length+' titles')+'　→')}</div>
    <div class="realbooks">${catalog.books.slice(0,4).map((book,n)=>buttons('book'+n,'<img src="'+covers[n]+'" alt="'+book.title+'"><span aria-hidden="true">'+book.title+'</span>','volume')).join('')}</div>
   </section>
   ${frontMeetings()}
  </div>
  <section class="atBench">
    <div class="sectionhead"><h2>${icontext('books',l('책이 되기까지','本ができるまで','Making books'))}</h2>
    <a class="benchLink" href="${workPath}">${l('작업 전시 보기','制作実績','View our work')}　→</a></div>
    <a href="${workPath}" class="benchStory">
      <img class="benchPhoto" loading="lazy" src="${workshop}" alt="">
      <div class="benchText"><b>${l('책을 만들고, 교육하고, 사람을 잇습니다.','本をつくり、学び、人をつなぐ。','Making books, learning and connecting people.')}</b>
      <p>${l('화성·오산 열 학교의 시집, 원주 어린이 문집, 경기상상캠퍼스 숲의 문장들, 대림도서관 계절도감과 영등포 마을이야기. 글쓰기 수업부터 편집·디자인까지 함께합니다.','華城・烏山の十校の詩集、原州の児童文集、京畿想像キャンパスの森の記録、大林図書館の季節の本と永登浦の地域記録。文章講座から編集・デザインまで手がけます。','Poetry from ten schools, classroom anthologies in Wonju, forest writing at Gyeonggi Sangsang Campus, Daerim Library essays and Yeongdeungpo’s local stories. We work from writing education through editing and design.')}</p></div>
      <div class="benchBooks"><img loading="lazy" src="/assets/moongori/cover.png" alt="문고리"><img loading="lazy" src="/assets/books/duru_anxiety_night_walk.jpg" alt="불안과 밤 산책"><img loading="lazy" src="/assets/books/duru_toward_outside_of_depression.jpg" alt="우울의 바깥을 향하며"></div>
    </a>
    <nav class="portfolioLinks" aria-label="${l('작업 분야','制作分野','Areas of work')}">
      ${[
        ['design',l('출판·편집디자인','出版・編集デザイン','Publishing & design'),l('책을 엮고 만드는 일','本を編み、つくる','Books we make')],
        ['schools',l('기관 교육·강연','教育・講演','Institutional education'),l('학교·도서관·문화기관','学校・図書館・文化機関','Schools, libraries & institutions')],
        ['programs',l('책공방 운영 프로그램','工房のプログラム','Studio programs'),l('읽고 쓰고 걷는 모임','読む、書く、歩く','Reading, writing & walking')],
        ['more',l('작가별 이력','作家別の実績','Creator credits'),l('저서·기고·강연','著作・寄稿・講演','Books, features & talks')]
      ].map(([key,title,desc])=>`<a href="${workPath}/${key}"><b>${title}</b><span>${desc}</span><i aria-hidden="true">→</i></a>`).join('')}
    </nav>
  </section>
  <div class="bottomrow">
   ${buttons('people','<div><h2>'+icontext('paw',l('책을 만든 세 사람','三人の作り手','Meet the team'))+'</h2><p>'+catalog.people.map(p=>'<span style="white-space:nowrap">'+txt(p.name)+'</span>').join(' · ')+'</p></div><aside>'+faces.map(f=>'<img src="'+f+'" alt="">').join('')+'</aside>','bottomlink people')}
   ${buttons('write','<div><h2>'+icontext('pencil',label('write'))+'</h2><p>'+l('아무도 읽지 않아도 남겨 두고 싶은 이야기가 있나요?','誰にも読まれなくても、書き残したい話はありますか？','What story would you keep, even if nobody read it?')+'</p></div><img alt="" src="'+writing+'">','bottomlink writing')}
  </div>
  ${buttons('fair',icontext('books',l('해외 독자를 위한 도서전 책장','ブックフェア向けカタログ','Book fair catalogue'))+'<i>›</i>','openFair')}
  `}
  ${siteFooter()}
 </main>`
}
