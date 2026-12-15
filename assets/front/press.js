const languageMenu=()=>`<div class="lang" role="group" aria-label="${l('언어 선택','言語を選ぶ','Choose language')}">${['한국어','日本語','EN'].map((v,i)=>`<button data-act="lang${i}" lang="${['ko','ja','en'][i]}" aria-label="${i===2?'English':v}" aria-pressed="${i===lang}">${v}</button>`).join('')}</div>`
function render(){
 if(window.shopTour)return shopTour.render()
 document.body.classList.toggle('fair',isFair)
 html.lang=['ko','ja','en'][lang]
 document.title=isFair?l('개띠랑의 책장 | 도서전','Gaeddirang の本棚','Gaeddirang Books | Book fair'):l('개띠랑 | 동탄 책공방','Gaeddirang 本の工房','Gaeddirang Books | Dongtan')
 const navNames=[l('책과 카드','本とカード','Books'),l('개띠랑 소개','私たち','About'),l('모임','集まり','Events'),l('두루쓰기','執筆室','Writing'),l('방문·문의','アクセス','Visit & contact')]
 const nav=isFair?[
    buttons('books',l('책과 카드','本とカード','Books & cards')),
    buttons('people',l('만든 사람들','作り手','Creators')),
    buttons('contact',l('출판·판권 문의','お問い合わせ','Contact')),
    buttons('local',icontext('pin',l('동탄 책공방','東灘の工房','Bookshop')),'to-local')
  ].join(''):['books','people','events','write','visit'].map((id,i)=>buttons(id,navNames[i])).join('')
 const direct=l('오시는 길','アクセス','Directions'), join=l('모임 신청','集まりと予約','Events')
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
   <button class="brand" data-act="${isFair?'local':'fair'}" aria-label="${isFair?l('동탄 책공방','東灘の工房','Bookshop'):l('도서전 책장','ブックフェアの本棚','Book fair shelf')}"><img src="/assets/images/brand/gd-universe-logo.png" alt="개띠랑"><span>${isFair?'Gaeddirang':l('도서전','フェア','Fair')} ${isFair?'':'›'}</span></button>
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
  ${isFair?fairTables():`
  <section class="welcome">
   ${buttons('visit',icontext('pin',location)+'<span class="hours">'+hours+'</span>','place')}
   ${closed?'<span class="closed">'+closed+'</span>':''}
   ${buttons('contact',icontext('mail',contact)+'<i aria-hidden="true">›</i>','rights')}
  </section>
  <div class="tourEntries"><a class="intoTour" href="/bookshop/#board/${languages[lang]}">
   ${icon('paw')}<b>${l('온라인 책방','オンライン書店','Bookshop tour')}</b>
   <span>${l('열두 띠 친구와 모임 게시판, 연습 노트를 찾아보세요.','十二支の仲間と掲示板や練習帳を探そう。','Explore the meeting board and scratchpad with a zodiac friend.')}</span>
   <strong>${l('들어가기','入る','Enter')}　›</strong></a>
  ${workGallery.entrance()}</div>
  <div class="tables">
   <section class="ourbooks">
    <div class="sectionhead"><h2>${icontext('books',l('개띠랑의 책','私たちの本','Our books'))}</h2>${buttons('books',l('책장 열기','本棚へ','Browse all')+'　→')}</div>
    <div class="realbooks">${catalog.books.slice(0,4).map((book,n)=>buttons('book'+n,'<img src="'+covers[n]+'" alt="'+book.title+'"><span aria-hidden="true">'+book.title+'</span>','volume')).join('')}</div>
   </section>
   ${frontMeetings()}
  </div>
  <div class="bottomrow">
   ${buttons('people','<div><h2>'+icontext('paw',l('개띠랑 세 사람','三人の作り手','Meet the team'))+'</h2><p>'+catalog.people.map(p=>'<span style="white-space:nowrap">'+txt(p.name)+'</span>').join(' · ')+'</p></div><aside>'+faces.map(f=>'<img src="'+f+'" alt="">').join('')+'</aside>','bottomlink people')}
   ${buttons('write','<div><h2>'+icontext('pencil',label('write'))+'</h2><p>'+l('아무도 읽지 않아도 남겨 두고 싶은 이야기가 있나요?','誰にも読まれなくても、書き残したい話はありますか？','What story would you keep, even if nobody read it?')+'</p></div><img alt="" src="'+writing+'">','bottomlink writing')}
  </div>
  ${buttons('fair',icontext('books',l('도서전 책장','ブックフェアの本棚','Book fair shelf'))+'<i>›</i>','openFair')}
  `}
  ${siteFooter()}
 </main>`
}
