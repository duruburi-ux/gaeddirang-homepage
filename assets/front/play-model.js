// Public source material: catalog.js and works.js. Titles and artwork use existing public assets.
// No prompts, choices, scores or other information leave this page.
(function(root){
'use strict';
const langList=['ko','ja','en'];
const langs=(v,i)=>Array.isArray(v)?v[i]:v;
const t=(ko,ja,en)=>[ko,ja,en];
const B={
 bread1:{title:'백빵기행 1',path:'design/gaeddirang_baekbbang1',cover:'/assets/books/gaeddirang_baekbbang1.jpg'},
 bread2:{title:'백빵기행 2',path:'design/gaeddirang_baekbbang2',cover:'/assets/books/gaeddirang_baekbbang2.jpg'},
 emotions:{title:'모든 감정 도감',path:'design/dasom_all_emotions_atlas',cover:'/assets/books/dasom_all_emotions_atlas.jpg'},
 anxiety:{title:'불안과 밤 산책',path:'design/duru_anxiety_night_walk',cover:'/assets/books/duru_anxiety_night_walk.jpg'},
 breadful:{title:'나에게도 빵빵한 하루가 필요해!',path:'design/collective_breadful_day_needed',cover:'/assets/books/collective_breadful_day_needed.jpg'},
 discomfort:{title:'이러나저러나 불편한 거야 불편한 건',path:'design/dasom_uncomfortable_is_uncomfortable',cover:'/assets/books/dasom_uncomfortable_is_uncomfortable.jpg'},
 caught:{title:'우당탕탕 잡았다, 내 감정!',path:'design/dasom_caught_my_emotion',cover:'/assets/books/dasom_caught_my_emotion.jpg'},
 someday:{title:'어느 날 문득 잘 살고 싶어졌다',path:'design/editions',cover:'/assets/books/duru_someday_want_live_well.jpg'},
 outside:{title:'우울의 바깥을 향하며',path:'design/duru_toward_outside_of_depression',cover:'/assets/books/duru_toward_outside_of_depression.jpg'},
 grey:{title:'흰머리가 어때서!',path:'design/collective_gray_hair_so_what',cover:'/assets/books/collective_gray_hair_so_what.jpg'},
 moongori:{title:'문고리',path:'design/moongori',cover:'/assets/moongori/cover.png'},
 forestSpring:{title:t('숲의 문장들 · 봄 문집','숲의 문장들・春の文集','숲의 문장들 · Spring anthology'),path:'joint/forest',cover:'/assets/works/forest-spring-cover.webp'},
 forestAutumn:{title:t('숲의 문장들 · 가을 문집','숲의 문장들・秋の文集','숲의 문장들 · Autumn anthology'),path:'joint/forest',cover:'/assets/works/forest-autumn-cover.webp'},
 daerim5:{title:'감정을 쓰다, 나를 만나다',path:'joint/daerim5',cover:'/assets/works/daerim5-front.webp'},
 daerim6:{title:'나의 계절도감',path:'joint/daerim6'},
 poems:{title:t('열 학교의 시가 두 권의 책으로','十校の詩から生まれた二冊','Ten schools, two poetry books'),path:'schools/poems'},
 hojeo:{title:'우당탕탕 호저초 마음탐험대!',path:'schools/hojeo',cover:'/assets/works/hojeo.webp'},
 walk:{title:'같이 걷고 같이 써요 3기',path:'programs/walk-and-write-3-review'},
 village:{title:'2026 마을이야기',path:'design/village-stories-2026'},
 sleuth:{title:'빵!탐정 개띠랑',path:'collabs/bread-detective'},
};
const T=k=>B[k].title;
const G=t('개띠랑','Gaeddirang','Gaeddirang'),D=t('이다솜','イ・ダソム','Dasom Lee'),R=t('장두루','チャン・ドゥル','Duru'),S=t('신태림','シン・テリム','Shin Taerim');
const Q=(id,source,prompt,choices,why)=>({id,source,prompt,choices,why});
// The first choice is the verified answer prior to a seeded shuffle.
const bank=[
 Q('bread-route','bread1',t('빵집부터 정하고 여행을 떠난 이야기를 담은 만화는?','パン屋さんを先に決めて旅をするコミックはどれ？','Which comic follows trips planned around bakeries?'),[T('bread1'),T('anxiety'),T('caught')],t('『백빵기행 1』은 제주에서 강릉까지 빵을 따라 여행한 기록이에요.','『백빵기행 1』は済州島から江陵まで、パンを求めて旅した記録です。','백빵기행 1 follows bakery trips from Jeju to Gangneung.')),
 Q('emotion-count','emotions',t('『모든 감정 도감』에는 몇 가지 감정이 등장할까요?','『모든 감정 도감』に登場する感情はいくつ？','How many emotions are explored in 모든 감정 도감?'),['32','12','100'],t('이다솜이 글과 그림으로 풀어낸 서른두 가지 감정을 만날 수 있어요.','イ・ダソムが絵と文章で表した32種類の感情が登場します。','Dasom explores 32 emotions through words and pictures.')),
 Q('anxiety-maker','anxiety',t('『불안과 밤 산책』을 쓴 작가는 누구일까요?','『불안과 밤 산책』の作者は誰？','Who wrote 불안과 밤 산책?'),[R,D,G],t('장두루가 잠들기 전 불안과 함께 밤을 보내는 시간을 산문으로 기록했어요.','チャン・ドゥルが不安とともに夜を過ごす時間をエッセイに綴りました。','Duru recorded the hours of sleepless nights and anxiety in personal essays.')),
 Q('breadful-writers','breadful',t('세 작가가 각자의 하루를 기록한 그림 에세이는?','3人の作家それぞれの一日を描いたイラストエッセイは？','Which illustrated essay records an ordinary day for three creators?'),[T('breadful'),T('bread1'),T('moongori')],t('개띠랑은 좋아하는 것, 다솜은 감정, 두루는 마음속 이야기를 담았어요.','Gaeddirangは好きなもの、ダソムは感情、ドゥルは心の内を綴りました。','Gaeddirang recorded favourite things, Dasom emotions and Duru inner thoughts.')),
 Q('bread-connection','bread2',t('『백빵기행 2』에서 빵이 맺어 준 인연을 부르는 말은?','『백빵기행 2』でパンがつないだご縁の呼び名は？','What is the Korean term for friendships formed through bread in 백빵기행 2?'),['빵연','책연','산책연'],t('빵을 좋아하는 마음으로 만난 사람들의 인연을 ‘빵연’이라고 불러요.','パン好きが出会って生まれたご縁を「빵연」と呼びます。','The bread-loving encounters are called 빵연, a playful blend of bread and connection.')),
 Q('discomfort-count','discomfort',t('『이러나저러나 불편한 거야 불편한 건』에서는 몇 가지 감정에 말을 걸까요?','『이러나저러나 불편한 거야 불편한 건』ではいくつの感情を取り上げる？','How many uncomfortable emotions does 이러나저러나 불편한 거야 불편한 건 explore?'),['35','7','20'],t('이다솜은 외면하고 싶었던 불편한 감정 35가지와 함께 지내는 법을 묻습니다.','イ・ダソムが35種類の不快な感情との付き合い方を問いかけます。','Dasom asks how to live with 35 uncomfortable feelings.')),
 Q('caught-story','caught',t('어느 날 사라진 기쁨, 슬픔, 화, 두려움을 찾는 동화는?','消えた喜び、悲しみ、怒り、怖さを探す童話は？','Which children’s story searches for joy, sadness, anger and fear after they disappear?'),[T('caught'),T('bread1'),T('outside')],t('『우당탕탕 잡았다, 내 감정!』은 아이와 어른이 서로의 기분을 물어볼 수 있는 모험 이야기예요.','『우당탕탕 잡았다, 내 감정!』は子どもと大人が気持ちについて話せる冒険です。','우당탕탕 잡았다, 내 감정! is an adventure that helps children and adults talk about their feelings.')),
 Q('someday-maker','someday',t('『어느 날 문득 잘 살고 싶어졌다』의 글을 쓴 사람은?','『어느 날 문득 잘 살고 싶어졌다』を書いた人は？','Who wrote 어느 날 문득 잘 살고 싶어졌다?'),[R,S,D],t('장두루가 하루를 버티려고 쓰기 시작한 글이 삶을 지탱하게 된 이야기를 담았어요.','チャン・ドゥルは日々を乗り切るための執筆が暮らしを支える力になったと綴ります。','Duru writes about how writing to get through each day became a source of strength.')),
 Q('outside-topic','outside',t('우울과 함께 살아가며 다시 세상에 다가간 순간을 기록한 산문집은?','憂うつと暮らしながら再び世界に近づく瞬間を綴ったエッセイ集は？','Which essay collection records small steps back into the world while living with depression?'),[T('outside'),T('bread2'),T('grey')],t('『우울의 바깥을 향하며』는 두루가 조금씩 세상에 다가갔던 날들의 기록이에요.','『우울의 바깥을 향하며』はドゥルが少しずつ世界へ歩み出す日々の記録です。','우울의 바깥을 향하며 records Duru’s small steps back into the world.')),
 Q('grey-fairy','grey',t('어느 날 나타난 ‘흰머리 요정’과 함께 나이 드는 이야기를 담은 책은?','突然現れた「白髪の精」と年を重ねる物語の本はどれ？','Which book tells a humorous story of growing older with a grey-hair fairy?'),[T('grey'),T('moongori'),T('emotions')],t('『흰머리가 어때서!』는 세 작가의 시선으로 흰머리와 함께 나이 드는 일을 풀어냈어요.','『흰머리가 어때서!』は3人の作家が白髪との付き合いをユーモラスに描きます。','흰머리가 어때서! follows three creators’ humorous views of growing older with grey hair.')),
 Q('moongori-music','moongori',t('『문고리』에서 소설과 함께 만날 수 있는 작가의 창작물은?','『문고리』では小説とともに作者のどんな作品を楽しめる？','What does the author include alongside the stories in 문고리?'),[t('북OST','ブックOST','Original book soundtrack'),t('보드게임','ボードゲーム','A board game'),t('요리 레시피','料理レシピ','Recipes')],t('신태림 작가의 여섯 편의 단편과 직접 만든 북OST 여섯 곡을 한 책에서 만날 수 있어요.','シン・テリムの短編6編と本人が制作したブックOST6曲が収録されています。','The book brings together six short stories and six original pieces of music created by Shin Taerim.')),
 Q('forest-seasons','forestSpring',t('숲숲학교에서 문집 『숲의 문장들』을 만든 두 계절은?','森の学校で『숲의 문장들』を制作した二つの季節は？','Which two seasons produced the Forest School anthologies?'),[t('봄과 가을','春と秋','Spring and autumn'),t('여름과 겨울','夏と冬','Summer and winter'),t('봄과 여름','春と夏','Spring and summer')],t('봄과 가을에 숲을 함께 걸으며 쓴 기록을 계절별 공동문집으로 만들었어요.','春と秋に森を歩いて書いた記録を、それぞれ共同文集にしました。','The spring and autumn groups recorded their forest walks in two seasonal anthologies.')),
 Q('forest-outcome','forestAutumn',t('숲숲학교 봄·가을 총 20회 수업에서 계절별 공동문집은 몇 권 만들어졌을까요?','森の学校の春・秋全20回で共同文集は計何冊できた？','Across the 20 spring and autumn Forest School sessions, how many shared anthologies were made?'),['2','5','20'],t('봄과 가을에 공동문집 한 권씩, 모두 두 권을 제작했어요. 참여자 개인 책도 만들었답니다.','春と秋に共同文集を1冊ずつ制作し、参加者それぞれの本も作りました。','One shared anthology was made each season, alongside the participants’ individual books.')),
 Q('daerim6-topic','daerim6',t('대림도서관 기록공작소 6기 문집 『나의 계절도감』의 주제는?','大林図書館・記録工房第6期『나의 계절도감』のテーマは？','What was the theme of 나의 계절도감 from Daerim Library’s sixth workshop group?'),[t('나의 사계절','自分の四季','One’s four seasons'),t('우리 동네 빵집','町のパン屋','Neighbourhood bakeries'),t('영화 속 주인공','映画の主人公','Film protagonists')],t('일곱 작가가 각자의 봄·여름·가을·겨울을 돌아보며 쓴 글과 이미지를 책으로 엮었어요.','7人の書き手がそれぞれの春夏秋冬を振り返り、文章と画像を一冊にまとめました。','Seven writers revisited their own four seasons, gathering the words and images in one volume.')),
 Q('daerim5-result','daerim5',t('시민들이 자신의 마음을 글로 쓰고 출판기념회에서 낭독한 대림도서관 5기 문집은?','市民が自分の気持ちを書いて出版記念会で朗読した大林図書館第5期の文集は？','Which fifth-group Daerim Library book collected residents’ essays and was read aloud at the launch?'),[T('daerim5'),T('daerim6'),T('village')],t('『감정을 쓰다, 나를 만나다』에는 시민들이 쓰고 다듬은 마음의 이야기가 담겨 있어요.','『감정을 쓰다, 나를 만나다』には市民が書き、推敲した気持ちの物語が収められています。','감정을 쓰다, 나를 만나다 gathers the stories residents wrote and revised about their inner lives.')),
 Q('poems-books','poems',t('화성·오산 열 학교의 학생들이 쓴 시는 몇 권의 종이책으로 엮였을까요?','華城・烏山の10校の生徒の詩は何冊の紙の本になった？','How many printed books gathered poems written by students at ten schools in Hwaseong and Osan?'),['2','3','10'],t('초등편 『내 마음의 날씨』와 중등편 『아직 자라는 중입니다』 두 권으로 엮었어요.','小学生編『내 마음의 날씨』と中学生編『아직 자라는 중입니다』の2冊です。','The two books are 내 마음의 날씨 for elementary pupils and 아직 자라는 중입니다 for middle school pupils.')),
 Q('hojeo-makers','hojeo',t('『우당탕탕 호저초 마음탐험대!』의 글과 그림을 만든 사람들은?','『우당탕탕 호저초 마음탐험대!』の文と絵を作ったのは？','Who created the words and pictures in 우당탕탕 호저초 마음탐험대!?'),[t('호저초등학교 어린이들','ホジョ小学校の子どもたち','Hojeo Elementary School pupils'),t('빵집 점주들','パン屋の店主たち','Bakery owners'),t('숲숲학교 진행자들','森の学校の講師たち','Forest School facilitators')],t('호저초등학교 4·5·6학년 어린이들이 각자의 글과 그림을 모아 문집을 만들었어요.','ホジョ小学校4・5・6年生の文と絵を一冊にまとめました。','The book collects words and drawings by Hojeo pupils in grades 4, 5 and 6.')),
 Q('walk-place','walk',t('‘같이 걷고 같이 써요 3기’에서 겨울 산책을 했던 곳은?','「같이 걷고 같이 써요」第3期で冬に散歩した場所は？','Where did the third walk-and-write group take its winter walk?'),[t('동탄호수공원','東灘湖公園','Dongtan Lake Park'),t('제주 올레길','済州オルレ','Jeju Olle Trail'),t('경복궁','景福宮','Gyeongbokgung Palace')],t('동탄호수공원에서 나무와 풀을 관찰하고 발견한 자연의 조각을 작은 책에 담았어요.','東灘湖公園の木々や草を観察し、自然のかけらを小さな本にまとめました。','The group observed trees and grasses at Dongtan Lake Park, then made small books from their discoveries.')),
 Q('village-work','village',t('『2026 마을이야기』에서 개띠랑이 맡은 일은?','『2026 마을이야기』でGaeddirangが担当した仕事は？','What did Gaeddirang do for 2026 마을이야기?'),[t('편집과 책 디자인','編集とブックデザイン','Editing and book design'),t('영화 감독','映画監督','Film direction'),t('건축 설계','建築設計','Architecture')],t('영등포의 마을과 사람들의 이야기를 담은 기록집의 편집과 디자인을 맡았어요.','永登浦のまちと人々の物語を収めた記録集の編集とデザインを担当しました。','Gaeddirang edited and designed the collection of Yeongdeungpo neighbourhood stories.')),
 Q('detective-case','sleuth',t('추리툰 『빵!탐정 개띠랑』 7화의 사건에 등장하는 음식은?','推理漫画『빵!탐정 개띠랑』第7話の事件に登場する食べ物は？','Which two foods appear in episode seven of 빵!탐정 개띠랑?'),[t('똑같이 생긴 빵과 떡','そっくりなパンとお餅','Lookalike bread and rice cake'),t('피자와 파스타','ピザとパスタ','Pizza and pasta'),t('사과와 배','リンゴと梨','Apple and pear')],t('빵을 좋아하는 개띠랑이 똑같이 생긴 빵과 떡을 둘러싼 사건을 쫓습니다.','パン好きのGaeddirangがそっくりなパンとお餅をめぐる事件を追います。','Bread-lover Gaeddirang investigates a mystery surrounding lookalike bread and rice cake.')),
 Q('book-maker','bread1',t('여행 만화 『백빵기행 1』의 글과 그림을 그린 작가는?','旅の漫画『백빵기행 1』の原作とイラストを担当したのは？','Who wrote and illustrated 백빵기행 1?'),[G,D,R],t('개띠랑이 빵집을 따라 떠난 여행을 직접 만화로 기록했어요.','Gaeddirang本人がパン屋を巡る旅を漫画にしました。','Gaeddirang wrote and illustrated the bakery travel comic.')),
 Q('emotion-maker','emotions',t('『모든 감정 도감』의 글과 그림을 만든 작가는?','『모든 감정 도감』の文と絵を担当したのは？','Who wrote and illustrated 모든 감정 도감?'),[D,G,R],t('이다솜 작가가 다양한 감정을 글과 그림으로 표현했어요.','イ・ダソムがさまざまな感情を文と絵で表現しました。','Dasom Lee explored emotions through her writing and illustrations.')),
 Q('moongori-genre','moongori',t('『문고리』는 어떤 형식의 책일까요?','『문고리』はどんな形式の本？','What kind of book is 문고리?'),[t('단편소설집','短編小説集','Short-story collection'),t('여행 만화','旅の漫画','Travel comics'),t('식물 도감','植物図鑑','Plant guide')],t('신태림 작가가 쓴 여섯 편의 단편소설을 담은 책이에요.','シン・テリムが書いた6編の短編小説を収めた本です。','It is a book of six short stories by Shin Taerim.')),
 Q('daerim6-pages','daerim6',t('대림도서관에서 여덟 번 만나 다듬은 『나의 계절도감』은 몇 쪽의 에세이집일까요?','大林図書館で8回集まり推敲した『나의 계절도감』は何ページのエッセイ集？','How many pages are in 나의 계절도감, revised over eight meetings at Daerim Library?'),['192','24','80'],t('일곱 작가의 글과 이미지를 192쪽에 담았어요.','7人の書き手の文章と画像を192ページにまとめました。','The 192-page collection brings together words and images by seven writers.')),
];
const memoryKeys=Object.keys(B).filter(k=>B[k].cover);
function dayKey(now=new Date()){
 return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).filter(x=>x.type!=='literal').reduce((acc,x)=>({...acc,[x.type]:x.value}),{});
}
function dayString(now=new Date()){const d=dayKey(now);return d.year+'-'+d.month+'-'+d.day}
function dayNumber(now){return Math.floor(Date.parse(dayString(now)+'T00:00:00Z')/86400000)}
function seeded(seed){let a=seed>>>0; return ()=>{a=(a+0x6d2b79f5)>>>0;let n=Math.imul(a^(a>>>15),1|a);n^=n+Math.imul(n^(n>>>7),61|n);return ((n^(n>>>14))>>>0)/4294967296}}
function shuffle(list,rand=Math.random){const result=list.slice();for(let i=result.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[result[i],result[j]]=[result[j],result[i]]}return result}
function daily(now=new Date()){
 const d=dayNumber(now), offset=((d%6)+6)%6*4;
 return shuffle(bank.slice(offset,offset+4),seeded(d)).map(q=>({...q,options:shuffle(q.choices.map((value,n)=>({value,correct:n===0})),seeded(d+bank.indexOf(q)*157))}));
}
function createDeck(rand=Math.random){
 const keys=shuffle(memoryKeys,rand).slice(0,6);
 return shuffle(keys.flatMap(key=>[key,key]),rand);
}
function newMemory(rand=Math.random){return {deck:createDeck(rand),matched:[],first:null,second:null,moves:0,found:[],status:'ready'}}
function selectCard(state,index){
 if(!Number.isInteger(index)||index<0||index>=state.deck.length||state.status==='mismatch'||state.status==='win'||state.first===index||state.matched.includes(index))return state;
 if(state.first===null)return {...state,first:index,second:null,status:'first'};
 const old=state.first, moves=state.moves+1;
 if(state.deck[old]!==state.deck[index])return {...state,second:index,moves,status:'mismatch'};
 const matched=state.matched.concat(old,index);
 return {...state,first:null,second:null,moves,matched,found:state.found.concat(state.deck[index]),status:matched.length===state.deck.length?'win':'match'};
}
function clearPair(state){return state.status==='mismatch'?{...state,first:null,second:null,status:'ready'}:state}
function sourceURL(key,lang='ko'){if(!B[key])return '/bookshop/#gallery/'+lang;return '/bookshop/#gallery/'+lang+'/'+B[key].path}
root.GaeddirangPlayModel={langList,t,langs,books:B,bank,daily,dayString,seeded,shuffle,newMemory,selectCard,clearPair,sourceURL};
})(globalThis);
