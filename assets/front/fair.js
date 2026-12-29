Object.assign(pixelSprites,{
 ribbon:`
..xxxxxxxxxx..
..xppppppprx..
..xrwwrrrrbx..
..xrprrrrrbx..
..xrprrrrrbx..
..xrprrrrrbx..
..xrrrrrrrbx..
..xrrrrrrrbx..
..xrrrrrrrbx..
..xrrrbbrrbx..
..xrrbxxbrbx..
..xrbx..xrbx..
..xbx....xbx..
..xx......xx..`,
 outline:`
..xxxxxxxxxx..
..xwwwwwwwcx..
..xwwwwwwwcx..
..xwwwwwwwcx..
..xwwwwwwwcx..
..xwwwwwwwcx..
..xwwwwwwwcx..
..xwwwwwwwcx..
..xwwwwwwwcx..
..xwwwttwwcx..
..xwwtxxwtcx..
..xwtx..xtcx..
..xtx....xtx..
..xx......xx..`
})
const languages=['ko','ja','en']
const kept=new Set()
const contactEmail='gaeddirang085@naver.com'
let isFair=false
const bagTitle=()=>l('내 책갈피','私のしおり','My bookmarks')
const genreOf=i=>txt(catalog.books[i].genre)
function extras(i){
 const book=catalog.books[i]
 const entries=[l('한국어판','韓国語版','Korean edition')]
 if(book.pages)entries.push(l(book.pages+'쪽',book.pages+'ページ',book.pages+' pages'))
 if(book.trim)entries.push(book.trim)
 if(book.date)entries.push(book.date)
 if(book.cards)entries.push(l(book.cards+'장',book.cards+'枚',book.cards+' cards'))
 if(book.isbn)entries.push('<span>ISBN '+book.isbn+'</span>')
 return '<div class="spec">'+entries.join(' · ')+'</div>'
}
function toggleSection(fair){
 if(page.open)page.close()
 isFair=fair
 render()
 saveRoute()
 window.scrollTo(0,0)
 const head=front.querySelector('h1')
 head.tabIndex=-1;head.focus({preventScroll:true})
}
const fairKicker=()=>`<div class="kicker">${icon('star')} DONGTAN · KOREA ${icon('star')}</div>`
const fairName=()=>l('개띠랑의 <em>책장</em>','Gaeddirang <em>の本棚</em>','Gaeddirang <em>Books</em>')
const fairPitch=()=>l('빵집을 따라 떠난 여행과 말로 다 못 한 마음을<br>동탄의 세 사람이 책과 카드로 만듭니다.','韓国の東灘（トンタン）で、パンをめぐる旅や言葉にしにくい気持ちを、三人で本やカードにしています。','Three of us in Dongtan, Korea, make books and cards about bakery trips and feelings we can’t quite name.')
const basketLink=(size='')=>buttons('bag',icontext('ribbon',bagTitle())+'<b class="bagCount" aria-live="polite">'+kept.size+'</b>','bagLink '+size)
const fairTools=()=>basketLink('clear')+buttons('contact',icontext('mail',l('출판·판권 문의','出版・版権の相談','Rights & contact')),'solid')
const awning=()=>'<div class="awning" aria-hidden="true">'+Array(44).fill('<i></i>').join('')+'</div>'
function markButton(i,tiny){
 const active=kept.has(i)
 const msg=active?l('책갈피 빼기','しおりを外す','Remove'):l('책갈피 꽂기','しおりを挟む','Bookmark')
 return `<button type="button" class="mark${tiny?' tabMark':''}" data-act="mark${i}" aria-pressed="${active}" aria-label="${msg} · ${catalog.books[i].title}" title="${msg}">${icon(active?'ribbon':'outline')}${tiny?'':'<span>'+msg+'</span>'}</button>`
}
function togglePick(i){
 if(kept.has(i))kept.delete(i);else kept.add(i)
 const fromPage=page.open
 document.querySelectorAll('[data-act="mark'+i+'"]').forEach(el=>{el.outerHTML=markButton(i,el.classList.contains('tabMark'))})
 document.querySelectorAll('.bagCount').forEach(el=>el.textContent=kept.size)
 if(activeView==='bag')return openView('bag',{replace:true,scroll:$ui('.inside').scrollTop})
 const scope=fromPage?page:front
 scope.querySelector('[data-act="mark'+i+'"]')?.focus({preventScroll:true})
}
function fairTables(){
 const quick=[
   l('여행 만화','旅の漫画','Travel comics'), l('그림 에세이','絵とエッセイ','Illustrated essays'),l('산문집','エッセイ集','Personal essays')
 ]
 const three=catalog.books.slice(0,3).map((book,i)=>`<div class="spot">
   ${buttons('book'+i,`<span class="jacket">${catalog.books[i].kind==='card'?`<img src="${covers[i]}" alt="">`:workGallery.binding(covers[i],catalog.books[i].title)}</span>
   <strong lang="ko">${book.title}</strong><small>${quick[i]}</small>`,'pick')}
   ${markButton(i,true)}
 </div>`).join('')
 const note=l('개띠랑은 좋아하는 것을, 다솜은 감정을, 두루는 마음속 이야기를 썼어요. 세 사람의 하루를 나란히 펼쳐 보세요.','好きなもの、今日の気持ち、胸の内。三人がそれぞれの一日を綴った、絵と日記の本です。','Favourite things, feelings and private thoughts. Open three illustrated diaries and see one day through three pairs of eyes.')
 return `<div class="fairTables">
   <section class="picks">
    <div class="sectionhead"><h2>${icontext('books',l('세 사람, 세 권의 책','三人の本を一冊ずつ','Three creators, three books'))}</h2>${buttons('books',l('전체 16종','全16点','All 16')+' <i>→</i>')}</div>
    <div class="trio">${three}<div class="wood"></div></div>
   </section>
   <section class="collab">
    <div class="sectionhead"><h2>${icontext('heart',l('함께 쓴 책','三人で書いた本','Written together'))}</h2>${buttons('people',l('작가 소개','作り手','Meet us')+' <i>→</i>')}</div>
    <div class="spread">
      ${buttons('book3',`<span class="tilted"><img alt="" src="${covers[3]}"></span>
       <span class="joint"><b lang="ko">${catalog.books[3].title.replace(' 하루','<br>하루')}</b><span>${note}</span><em>${l('책 소개 읽기','本の紹介を読む','About the book')}　›</em></span>`,'fourth')}
      ${markButton(3,true)}
    </div>
   </section>
  </div>
  <div class="postRow">
    <div class="inHand">
      <img src="${fairPhoto}" alt="${l('페어 테이블에 놓인 개띠랑 책과 카드','会場のテーブルに並ぶ本とカード','Books and cards on our fair table')}">
      <div>
        <h2>${icontext('ribbon',l('책갈피를 가져가세요','しおりをお土産に','Take your picks home'))}</h2>
        <p>${l('표지 옆 책갈피를 눌러 보세요. 고른 책과 카드, 출판사 연락처를 PDF로 담아 드려요.','表紙の横のしおりをタップすると、選んだ本やカードと出版社の連絡先をPDFで持ち帰れます。','Tap the bookmark beside a cover. Download a PDF with your favourite books and cards and our contact details.')}</p>
        ${basketLink('foot')}
      </div>
    </div>
    <div class="writeUs">
     <h2>${icontext('mail',l('번역·판권·입고 문의','翻訳・版権・お取引','Translation, rights & orders'))}</h2>
     ${copyline(l('출판사 이메일','出版社メール','Publisher email'),contactEmail)}
     <div class="contactActions">${buttons('vcf',l('연락처 저장','連絡先を保存','Save contact'),'saveContact')}${external(publisherIG,'@gaeddirangverse　›','social')}</div>
    </div>
  </div>
  <div class="fairWorks">${workGallery.entrance()}</div><div class="returnRow">${buttons('local',icontext('pin',l('동탄 책공방과 모임 보러 가기','東灘の工房とイベント','Visit our bookshop in Dongtan'))+' →')}</div>`
}
function fairContact(){
 const about=l('번역 출판, 판권, 서점 입고에 관심이 있으시면 책 제목과 함께 메일을 보내 주세요.','翻訳出版や版権、書店でのお取り扱いについては、ご希望の書名を添えてメールでお問い合わせください。','For translation rights or bookshop orders, email us with the Korean title or attach your bookmarks PDF.')
 const last=historyStack.at(-1)?.mode||''
 const id=/^book\d+$/.test(last)?Number(last.slice(4)):null
 return `<div class="notes"><img alt="" src="${dog}"><div><h3>Gaeddirang · 개띠랑</h3><p>${about}</p></div></div>
 ${id!==null?copyline(l('문의할 작품','この作品の原題','Original title'),catalog.books[id].title):''}
 ${copyline(l('출판·판권·도서전','出版・版権・ブックフェア','Publishing, rights & fairs'),contactEmail)}
 ${copyline(l('출판사 인스타그램','出版社のInstagram','Instagram'),'@gaeddirangverse')}
 <div class="subgroup">${buttons('vcf',icontext('mail',l('연락처 저장','連絡先を保存','Save contact')),'key green')}${basketLink('key')}</div>
 ${contactLinks(id,true)}
 ${creatorDirectory()}
 <div class="shopInfo">${go('visit',icontext('pin',label('visit')),'touch')}${go('people',icontext('paw',label('people')),'touch')}</div>`
}
function downloadContact(){
 const data=['BEGIN:VCARD','VERSION:3.0','N:Gaeddirang;;;;','FN:Gaeddirang (개띠랑)','ORG:Gaeddirang','EMAIL;TYPE=INTERNET,WORK:'+contactEmail,'URL:https://gaeddirang.com/','END:VCARD',''].join('\r\n')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([data],{type:'text/vcard;charset=utf-8'}));a.download='Gaeddirang.vcf'
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),15000)
}
function bagView(){
 const chosen=Array.from(kept)
 const explain=chosen.length?l('이 창에서 고른 작품이에요. 새로고침하거나 닫기 전에 PDF로 간직하세요.','選んだ作品はこの画面だけに残ります。再読み込みや画面を閉じる前にPDFを保存してください。','Your picks stay in this tab until you refresh or close it. Download your PDF to keep them.'):l('책이나 카드 표지 옆 책갈피를 눌러 보세요. 고른 작품을 출판사 연락처와 함께 PDF로 간직할 수 있어요.','表紙の横のしおりをタップ。選んだ作品と出版社の連絡先をPDFで保存できます。','Tap the bookmark beside any book or card deck. Take your picks and our contact details home in a PDF.')
 return `<div class="bagIntro">${!chosen.length?'<img src="'+dog+'" alt="">':''}<p>${explain}</p></div>
 <div class="subgroup">${buttons('books',icontext('books',label('books')),'key')}${chosen.length?buttons('take',icontext('ribbon',l('PDF로 받기','PDFを保存','Download PDF')),'key green'):''}</div>
 <output id="pdfStatus" role="status"></output>
 <div class="chosen">${chosen.map(i=>`<div>${buttons('book'+i,`<img alt="" src="${covers[i]}"><span><b lang="ko">${catalog.books[i].title}</b><small>${genreOf(i)}</small></span>`,'choice')}${markButton(i,true)}</div>`).join('')}</div>
 <div class="shopInfo">${buttons('contact',icontext('mail',label('contact')),'touch')}${buttons('vcf',l('연락처 저장','連絡先を保存','Save contact'),'touch')}</div>`
}
async function getTakeaway(btn){
 if(!kept.size)return
 const msg=$ui('#pdfStatus')
 btn.disabled=true;msg.textContent=l('표지를 담고 있습니다…','PDFを作っています…','Preparing your PDF…')
 try{ await downloadList([...kept],btn);msg.textContent=''}
 catch{msg.textContent=l('파일을 만들지 못했어요. 다시 시도해 주세요.','PDFを作成できませんでした。もう一度お試しください。','Could not create your PDF. Please try again.')}
 finally {btn.disabled=false}
}
