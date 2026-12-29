const caseIds=['bread','bread-brand','bread-local','bread-library']
const caseName=()=>l('빵!탐정 개띠랑','빵!탐정 개띠랑','빵!탐정 개띠랑')
function caseEntry(){
 return `<section class="door35"><img loading="lazy" width="140" height="175" src="/assets/front/detective/case0.webp" alt=""><div><small>01　 /　 ${l('빵집 미스터리','パン屋のミステリー','BAKERY MYSTERY')}</small><h2>${caseName()}</h2><p>${l('개점 전, 빵집 앞에 수상한 흔적이 남았다.','開店前のパン屋の前に、何かの跡が。','Before the bakery opens, a trail appears outside.')}</p></div><div>${buttons('bread',l('첫 사건 풀어보기','事件をのぞく','Explore the case')+' →') }${buttons('bread-brand',l('협업 제안 보기','コラボ企画','Partnerships')+' →')}</div></section>`
}
const ideas35=()=>[
[l('빵집·식품 브랜드','ベーカリー・食品','Bakeries & food'),l('같은 빵인데, 왜 한 봉지만 바삭할까?','同じパンなのに、一袋だけサクサク？','Same bread. Why is only one bag still crisp?'),l('빵을 식히는 시간과 포장 방식을 취재합니다. 독자는 두 봉지의 차이를 먼저 추리하고, 다음 장면에서 제빵사의 이야기를 듣습니다.','パンを冷ます時間と包み方を取材。読者が違いの理由を考えた後、職人の話を聞きます。','We ask the baker how the bread cools and how it is wrapped. Readers compare the bags, then hear the baker’s side of the story.'),l('짧은 만화 한 편과 매장용 단서 카드','短編マンガと店頭用ヒントカード','A short comic and an in-store clue card'),l('대표 제품 한 가지와 만드는 과정','看板商品と製造工程','One signature product and how it’s made')],
[l('지역·축제','地域・お祭り','Places & festivals'),l('골목에 남은 빵 냄새는 어디서 왔을까?','路地に漂うパンの香りはどこから？','Where did the scent in the alley come from?'),l('동네 빵집과 시장을 잇는 길에 단서를 놓습니다. 방문객은 가게마다 재료 이야기를 읽고 마지막 장소에서 지도를 완성합니다.','パン屋と市場を結ぶ道にヒントを配置。店ごとに素材の話を読み、最後に地図を完成させます。','A trail connects bakeries and a market. Visitors collect stories about ingredients at each stop and complete a map at the last one.'),l('추리 산책 지도와 장소별 단서','謎解きマップと各地点のヒント','A mystery walk map and clues for each stop'),l('지역과 참여를 논의 중인 장소','地域と候補地','The area and possible stops')],
[l('도서관·학교','図書館・学校','Libraries & schools'),l('붉은 자국을 보고, 어디까지 알 수 있을까?','赤い跡を見て、どこまで分かる？','What can a red trail really tell us?'),l('한 컷을 함께 읽고, 보이는 것과 짐작한 것을 나눠 적습니다. 각자 다른 결말을 그려 한 권의 작은 사건집으로 엮어 봅니다.','一コマを読み、見えたことと想像したことを分けて記録。別々の結末を描き、小さな事件簿にまとめます。','Readers separate observations from guesses, draw their own endings and bind them into a little casebook.'),l('관찰 활동지와 모둠별 사건집','観察シートとグループの事件簿','An observation sheet and a group casebook'),l('참여 연령과 예상 인원','対象年齢と予定人数','Age range and group size')]]
function casePage(id){
 const i=caseIds.indexOf(id),ideas=ideas35(),a=ideas[i-1]
 const links=ideas.map((x,j)=>`<button data-act="${caseIds[j+1]}" aria-pressed="${j===i-1}">${x[0]}</button>`).join('')
 const intro=l('빵과 재료가 살아 움직이는 빵집. 그 안에 탐정 사무소가 숨어 있어요. 개띠랑은 냄새와 부스러기에서 단서를 찾고, 사건 뒤에 숨은 마음까지 들여다봅니다.','パンや材料が動き出すパン屋に、秘密の探偵事務所があります。探偵の개띠랑は香りやパンくずをたどり、事件の裏にある気持ちに耳を傾けます。','Inside a bakery where bread and ingredients come to life is a secret detective agency. Gaeddirang follows crumbs and scents to find out what happened and why.')
 return `<section class="case35">
 ${!i?`<div class="story35"><div><small>CASE　01　 /　 ${l('첫 사건 미리보기','第1話の一場面','Episode preview')}</small><h3>${l('빵집 문을 열기 전,','開店前、','Before opening time,')}<br>${l('골목에서 소리가 났다.','路地で音がした。','a sound in the alley.')}</h3><p>${intro}</p><details class="intro36"><summary>${l("작품 소개","作品紹介","About the comic")}</summary>${intro}</details><div class="turn35">${[0,1,2].map((x)=>`<button data-panel="${x}" aria-pressed="${x===0}">0${x+1}</button>`).join('')}</div><p class="clue35" aria-live="polite"></p></div><figure><img src="/assets/front/detective/case0.webp" alt=""><figcaption>${l('1회 발췌 · 글 신태림 · 그림 개띠랑','第1話より・韓国語　文 シン・テリム · 絵 Gaeddirang','Episode 1 · Korean · Story by Shin Taerim · Art by Gaeddirang')}</figcaption></figure><div class="play36"></div></div>`:
 `<div class="pitch35"><img src="/assets/front/detective/case7.webp" alt="${clues35()[2]}"><div><small>${l('작품 소개','作品紹介','About the comic')}</small><p>${intro}</p>${buttons('bread',l('첫 사건 풀어보기','事件をのぞく','Explore the case')+' →')}</div></div>`}
 <h4>${l('함께 만들 사건','コラボ企画案','Collaboration ideas')}</h4><div class="choose35">${links}</div>
 ${i?`<div class="brief35"><small>${l('협업 예시','企画例','Concept')}　 /　0${i}</small><h3>${a[1]}</h3><p>${a[2]}</p><b>${l('제작안','制作案','Proposed format')}　${a[3]}</b></div>
 <p>${l('문의하실 때 알려 주세요.','お問い合わせの際にお知らせください。','Please include')} ${a[4]} · ${l('희망 시기 · 사용 매체','希望時期・掲載媒体','timing and intended channels')}</p>
 ${note36(a)}
 ${copyline(l('협업 문의','ご相談','Contact'),contactEmail)}
 <p>${l('일정과 비용, 그림을 사용할 범위는 협의 후 정합니다.','日程・費用・絵の使用範囲はご相談の上決定します。','Schedule, fees and artwork rights are subject to agreement.')}</p>`:''}</section>`
}
function clues35(){return [l('해 뜨기 전, 골목 끝 빵집에 불이 켜졌어요.','夜明け前、路地の奥のパン屋に明かりが。','Before dawn, the bakery at the end of the alley lights up.'),l('개띠랑이 빵을 먹다 멈췄어요. 무슨 소리였을까요?','パンを食べる手が止まりました。何の音？','Gaeddirang pauses mid-bite. What was that sound?'),l('골목에 남은 붉은 자국. 딸기잼은 아닌데… 다음엔 무엇을 확인할까요?','路地に赤い跡。いちごジャムじゃないみたい。次は何を調べる？','Red drops in the alley. Not strawberry jam… What would you check next?')]}
function panel35(n){
 play36(n)
 const img=page.querySelector('.story35 img')
 const url='/assets/front/detective/case'+[0,4,7][n]+'.webp'
 if(n||img.getAttribute('src'))img.src=url
 img.alt=clues35()[n]
 page.querySelector('.clue35').textContent=[l('해 뜨기 전, 골목 끝을 살펴보세요.','夜明け前の路地をよく見て。','Look down the alley before dawn.'),l('무슨 소리지? 개띠랑이 멈칫했어요.','何の音？ 動きが止まりました。','What was that? Gaeddirang pauses.'),l('문밖에 흔적이 남았어요.','店の外に何かの跡が。','Something left a trail outside.')][n]
 page.querySelectorAll('[data-panel]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-panel]');if(b)panel35(+b.dataset.panel)})

function puzzle36(){
 return [
 [l('불이 켜진 곳은 어디일까요?','明かりがついているのは？','Where is the light on?'),l('빵집 안','パン屋の中','Inside the bakery'),l('골목의 모든 가게','路地の全店','In every shop'),0,l('아직 어두운 골목에서 빵 모양 간판 아래 창문만 환해요.','暗い路地でパンの看板の下の窓が明るく光っています。','Look at the warm windows below the bread sign in the dark alley.')],
 [l('소리를 들은 순간 손에 든 건?','音がした時、手に持っていたのは？','What is Gaeddirang holding?'),l('돋보기','虫眼鏡','A magnifying glass'),l('한입 베어 문 빵','食べかけのパン','A half-eaten bun'),1,l('빵에 한입 베어 문 자국이 있어요. 그림 오른쪽에는 소리 표시도 보여요.','パンにはかじった跡があり、右側に音の印があります。','The bun has a bite out of it. The sound marks are on the right.')],
 [l('눈으로 확인한 사실은 어느 쪽일까요?','目で確かめられるのはどっち？','Which can you see for yourself?'),l('바닥에 붉은 자국이 있다','地面に赤い跡がある','Red drops on the ground'),l('누군가 잼을 흘렸다','誰かがジャムをこぼした','Someone spilled jam'),0,l('붉은색은 보이지만 무엇이 떨어졌는지는 더 살펴봐야 해요.','赤い色は見えますが、何の跡かはまだ分かりません。','We can see the colour. We still need evidence to identify the drops.')]]
}
function play36(n){
 const q=puzzle36()[n],box=page.querySelector('.play36')
 box.dataset.step=n
 box.innerHTML=`<small>${l('독자용 관찰 놀이','読者のための観察クイズ','Reader activity')}　 /　0${n+1}</small><strong>${q[0]}</strong><div>${q.slice(1,3).map((t,i)=>`<button data-guess="${i}" aria-pressed="false">${t}</button>`).join('')}</div><output aria-live="polite"></output><button hidden data-next>${n===2?l('다시 관찰하기','もう一度','Start over'):l('다음 장면','次の場面','Next scene')} →</button>`
}
function note36(a){
 const labels=[a[4],l('희망 시기','希望時期','Timing'),l('사용할 매체와 장소','使用媒体・場所','Channels and location')]
 return `<details class="note36"><summary>${l('협업 문의 초안 만들기','相談文を作る','Prepare an inquiry')}</summary>
 <p>${l('필요한 항목만 적고 파일로 받아 보세요. 입력 내용은 전송되지 않으며 화면을 바꾸면 사라집니다.','必要な項目だけ入力し、保存してください。送信されません。画面を切り替えると消えます。','Fill in what you know and download a draft. Nothing is sent. Switching views clears the fields.')}</p>
 ${labels.map(t=>`<label>${t}<input autocomplete="off" maxlength="180"></label>`).join('')}
 <button data-save36>${l('문의 초안 받기','下書き保存','Download draft')} ↓ TXT</button></details>`
}
document.addEventListener('click',ev=>{
 const el=ev.target.closest('[data-guess],[data-next],[data-save36]')
 if(!el)return
 if(el.hasAttribute('data-save36')){
 const title=page.querySelector('.choose35 [aria-pressed=true]').innerText
 const data=[contactEmail,'','[빵!탐정 개띠랑] '+title+' · '+l('협업 문의','ご相談','Inquiry'),'',l('안녕하세요. 아래 내용으로 협업을 논의하고 싶습니다.','こんにちは。以下の内容でご相談したいです。','Hello, I would like to discuss the following collaboration.'),'',...Array.from(page.querySelectorAll('.note36 label'),x=>x.textContent+' — '+(x.querySelector('input').value.trim()||l('협의','応相談','To discuss')))]
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['\ufeff'+data.join('\n')],{type:'text/plain;charset=utf-8'}))
 link.download=activeView+'-inquiry.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);return
 }
 const box=el.closest('.play36'),n=+box.dataset.step,q=puzzle36()[n]
 if(el.hasAttribute('data-next')){
 const k=(n+1)%3;panel35(k)
 const target=page.querySelector('[data-panel="'+k+'"]')
 target.focus({preventScroll:true});page.querySelector('.story35').scrollIntoView({block:'start'});return
 }
 box.querySelectorAll('[data-guess]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)))
 const yes=+el.dataset.guess===q[3]
 box.querySelector('output').textContent=(yes?l('찾았어요! ','見つけた！ ','Good eye! '):l('한 번 더 볼까요? ','もう一度見てみよう。','Look again. '))+q[4]
 box.querySelector('[data-next]').hidden=!yes
})
