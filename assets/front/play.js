(function(){
'use strict';
const M=window.GaeddirangPlayModel;
const app=document.querySelector('#play');
let language='ko',screen='home',lang=0,quiz=null,memory=null;
const l=(ko,ja,en)=>[ko,ja,en][lang];
const text=v=>M.langs(v,lang);
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stamp='/assets/images/brand/gd-universe-logomark.png';
const title=()=>l('개띠랑 놀이터','Gaeddirang の遊び場','Gaeddirang Playroom');
const quizName=()=>l('오늘의 책방 탐정','今日の本屋探偵','Today’s bookshop detective');
const matchName=()=>l('책 표지 짝 맞추기','本の表紙ペアゲーム','Cover matching');
const dateLabel=()=>M.dayString().replaceAll('-','.');
const labelFor=key=>text(M.books[key].title);
const bookURL=key=>M.sourceURL(key,language);
const galleryURL=()=>'/bookshop/#gallery/'+language;
const boardURL=()=>'/bookshop/#board/'+language;
const homeURL=()=>'/#home/'+language;
const cover=(key,cls='',alt=true)=>'<img class="'+cls+'" src="'+E(M.books[key].cover)+'" alt="'+(alt?E(labelFor(key)):'')+'" width="100" height="140" decoding="async">';
const source=(key,detail=true)=>'<a href="'+E(bookURL(key))+'">'+E(detail?labelFor(key):l('관련 책과 활동 보기','関連の本・活動を見る','See the related book or activity'))+' <span aria-hidden="true">↗</span></a>';
const navto=(mode)=>'#'+language+(mode==='home'?'':'/'+mode);
const button=(action,label,cls='play-btn')=>'<button type="button" data-action="'+action+'" class="'+cls+'">'+label+'</button>';
const langMenu=()=>'<div class="lang" role="group" aria-label="'+l('언어','言語','Language')+'">'+M.langList.map((c,i)=>'<button type="button" lang="'+c+'" data-action="language" data-lang="'+c+'" aria-label="'+['한국어','日本語','English'][i]+'" aria-pressed="'+(i===lang)+'">'+['한','日','EN'][i]+'</button>').join('')+'</div>';
function header(){return '<header class="sitehead"><a href="'+homeURL()+'" aria-label="'+l('개띠랑 홈페이지','Gaeddirang ホーム','Gaeddirang homepage')+'"><img src="/assets/images/brand/gd-universe-logo.png" alt="개띠랑" width="150" height="42"></a><nav aria-label="'+l('홈페이지 메뉴','サイトメニュー','Website navigation')+'"><a href="'+homeURL()+'">'+l('홈','ホーム','Home')+'</a><a href="'+galleryURL()+'">'+l('책과 활동','本と活動','Books & activities')+'</a><a href="'+boardURL()+'">'+l('모임 보기','集まり','Meetings')+'</a><a href="'+navto('home')+'" aria-current="page">'+l('놀이터','遊び場','Playroom')+'</a></nav>'+langMenu()+'</header>'}
function footer(){return '<footer class="footer"><span>GAEDDIRANG BOOK STUDIO · '+l('개띠랑책공방','Gaeddirang 本の工房','Gaeddirang Book Studio')+'</span><a href="'+homeURL()+'">'+l('홈페이지로 돌아가기','ホームへ戻る','Back to the homepage')+' ↗</a></footer>'}
function hero(){return '<section class="hero"><div><p class="kicker">GAEDDIRANG PLAYROOM</p><h1>'+title()+'</h1><p>'+l('책방에 놓인 이야기를 가지고 놀아요. 매일 조금씩 다른 즐거움, 발견한 책은 자세히 만나 보세요.','本屋に並ぶ物語で遊びましょう。毎日少しずつ違う楽しさ、見つけた本も読んでみてね。','Play with the stories on our shelves. Discover something a little different every day, then take a closer look at the books.')+'</p></div><div class="hero-art" aria-hidden="true"><img src="/assets/front/friends/puppy.webp" width="255" height="247" alt=""><div class="stamps"><span>PLAY!</span><span>BOOK!</span></div></div></section>'}
function lobby(){return hero()+'<div class="section-label"><h2>'+l('오늘의 놀이','今日の遊び','Today’s games')+'</h2><p class="date">'+l('오늘','今日','Today')+' '+dateLabel()+' · KST</p></div><div class="lobby">'+
 '<article class="game-card"><div class="artbox quiz-art" aria-hidden="true"><div class="clue">'+cover('bread1','',false)+'</div><div class="question-mark">?</div><div class="clue">'+cover('forestAutumn','',false)+'</div></div><span class="eyebrow">'+l('매일 4문제 · 탐정 퀴즈','毎日4問 ・ 探偵クイズ','4 QUESTIONS DAILY · QUIZ')+'</span><h3>'+quizName()+'</h3><p>'+l('개띠랑의 책과 활동에서 숨은 단서를 찾아요. 정답을 고르며 새로운 이야기를 알아가는 오늘의 퀴즈.','Gaeddirangの本と活動の中からヒントを探そう。答えを選びながら新しい物語に出会うクイズです。','Find clues in Gaeddirang’s books and activities. Choose answers and discover new stories in today’s quiz.')+'</p>'+button('quiz',l('탐정 시작하기','探偵を始める','Start the quiz')+' <span aria-hidden="true">→</span>')+'</article>'+
 '<article class="game-card"><div class="artbox match-art" aria-hidden="true"><div class="mini-card"><img src="'+stamp+'" alt=""></div><div class="mini-card">'+cover('emotions','',false)+'</div><div class="mini-card">'+cover('emotions','',false)+'</div></div><span class="eyebrow">'+l('6쌍 · 기억력 게임','6ペア ・ 記憶ゲーム','6 PAIRS · MEMORY GAME')+'</span><h3>'+matchName()+'</h3><p>'+l('카드를 두 장씩 뒤집어 똑같은 책 표지를 찾아요. 게임을 다시 할 때마다 다른 책을 만날 수 있어요.','カードを2枚ずつめくって同じ表紙を探そう。もう一度遊ぶたびに違う本と出会えます。','Turn over two cards at a time and look for matching covers. Meet a different selection of books whenever you play again.')+'</p>'+button('match',l('짝 맞추기 시작','ペアゲームを始める','Start matching')+' <span aria-hidden="true">→</span>')+'</article></div><p class="privacy">'+l('가입 없이 가볍게 즐겨요. 답변과 점수는 저장하거나 전송하지 않아요.','登録不要で気軽にどうぞ。答えやスコアは保存・送信しません。','No sign-in. Answers and scores are not saved or sent anywhere.')+'</p>'}
function gamebar(){return '<div class="gamebar">'+button('home','<span aria-hidden="true">←</span> '+l('놀이터로','遊び場へ','Playroom'),'back')+'<div class="smallnav" role="group" aria-label="'+l('다른 놀이 선택','遊びを選ぶ','Choose a game')+'"><button type="button" data-action="quiz" aria-pressed="'+(screen==='quiz')+'">'+quizName()+'</button><button type="button" data-action="match" aria-pressed="'+(screen==='match')+'">'+matchName()+'</button></div></div>'}
function newQuiz(){return {questions:M.daily(),date:M.dayString(),index:0,answers:[],score:0,finished:false}}
function quizIntro(){return '<div class="aside-box"><img src="'+stamp+'" alt=""><h3>'+l('탐정 퀴즈 규칙','クイズのルール','Detective rules')+'</h3><p>'+l('문제를 읽고 정답을 고르세요. 틀려도 괜찮아요! 정답과 설명을 보고 개띠랑의 책과 활동을 더 알아갈 수 있어요.','問題を読んで答えを選びます。間違えても大丈夫！答えと解説から本と活動を知ることができます。','Read and choose an answer. It’s okay to get one wrong! Each answer tells you something new about our books and activities.')+'</p></div><div class="aside-box"><h3>'+l('내일도 놀러 오세요','明日も遊びに来てね','Come back tomorrow')+'</h3><p>'+l('한국 시간 기준 날짜가 바뀌면 새로운 네 문제가 등장해요.','韓国時間で日付が変わると新しい4問が登場します。','At the start of a new day in Korea, four different questions appear.')+'</p></div>'}
function quizResult(){
 const won=quiz.score===quiz.questions.length;
 return '<div class="result" id="quiz-result" tabindex="-1"><h3>'+l(won?'명탐정이 나타났다!':'오늘의 탐정 임무 완료!',won?'名探偵の登場！':'今日の探偵任務完了！',won?'A star detective!':'Today’s detective mission complete!')+'</h3><div class="points">'+quiz.score+' / '+quiz.questions.length+'</div><p>'+l('오늘 발견한 책과 활동을 더 자세히 만나 보세요. 내일 새로운 문제로 또 만나요!','今日見つけた本と活動をもっと見てみよう。明日また新しい問題で会いましょう！','Take a closer look at the books and activities you discovered today. See you tomorrow with new questions!')+'</p><div class="result-actions">'+button('quiz-reset',l('다시 하기','もう一度','Play again'))+'<a class="play-btn" href="'+galleryURL()+'">'+l('책과 활동 둘러보기','本と活動を見る','Explore books & activities')+'</a></div><ul class="sources">'+quiz.questions.map(q=>'<li>'+source(q.source)+'</li>').join('')+'</ul></div>'
}
function quizView(){
 if(!quiz||quiz.date!==M.dayString())quiz=newQuiz();
 const q=quiz.questions[quiz.index], answered=quiz.answers[quiz.index], shown=answered!==undefined;
 const scoreLine='<div class="score-row"><span>'+l('문제','問題','Question')+' '+(quiz.index+1)+' / '+quiz.questions.length+'</span><strong>'+l('정답','正解','Correct')+' '+quiz.score+'</strong></div>';
 const options=()=>q.options.map((op,i)=>{const correct=shown&&op.correct,wrong=shown&&answered===i&&!op.correct;
 return '<button type="button" class="option'+(correct?' correct':'')+(wrong?' incorrect':'')+'" data-action="answer" data-index="'+i+'"'+(shown?' aria-disabled="true"':'')+'><span class="num" aria-hidden="true">'+(i+1)+'</span><span>'+E(text(op.value))+'</span>'+(correct?'<span class="answer-mark">'+l('정답 ✓','正解 ✓','Correct ✓')+'</span>':wrong?'<span class="answer-mark">'+l('선택 ✕','選択 ✕','Your choice ✕')+'</span>':'')+'</button>'}).join('');
 const feedback=()=>{const right=q.options[answered].correct;return '<div class="feedback'+(right?'':' incorrect')+'" id="answer-feedback" tabindex="-1" role="status"><h3>'+l(right?'정답이에요!':'다른 단서도 발견했어요!',right?'正解です！':'別のヒントを見つけたね！',right?'That’s right!':'A new clue discovered!')+'</h3><p>'+E(text(q.why))+'</p>'+source(q.source)+'<div class="next">'+button('next',quiz.index===quiz.questions.length-1?l('결과 보기','結果を見る','See results')+' →':l('다음 문제','次の問題','Next question')+' →')+'</div></div>'};
 return gamebar()+'<section class="game-shell"><div class="game-heading"><h1 id="game-title" tabindex="-1">'+quizName()+'</h1><p>'+dateLabel()+' · KST</p></div>'+(quiz.finished?quizResult():'<div class="game-grid"><div class="game-main">'+scoreLine+'<div class="progress" aria-hidden="true">'+quiz.questions.map((_,i)=>'<span class="'+(i<quiz.index||shown&&i===quiz.index?'done':i===quiz.index?'current':'')+'"></span>').join('')+'</div><h3 class="question" id="question" tabindex="-1">'+E(text(q.prompt))+'</h3><div class="options" role="group" aria-labelledby="question">'+options()+'</div>'+(shown?feedback():'')+'</div><aside class="game-aside">'+quizIntro()+'</aside></div>')+'</section>'
}
const moveText=()=>l('뒤집기 '+memory.moves+'번',memory.moves+'回挑戦',memory.moves+' tries');
const foundText=()=>l(memory.found.length+' / 6쌍 발견',memory.found.length+' / 6ペア',memory.found.length+' / 6 pairs');
function memoryStatus(){
 if(memory.status==='first')return l('한 장 더 골라 보세요.','もう1枚選びましょう。','Choose one more card.');
 if(memory.status==='mismatch')return l('다른 표지예요. 위치를 기억했다가 다시 덮어 주세요!','違う表紙です。位置を覚えて、もう一度伏せましょう！','Different covers. Remember their positions, then turn them back over!');
 if(memory.status==='match')return l('한 쌍을 발견했어요! ','1ペア見つけました！ ','You found a pair! ')+labelFor(memory.found.at(-1));
 if(memory.status==='win')return l('여섯 쌍을 모두 찾았어요!','6ペアすべて見つけました！','You found every pair!');
 return l('카드 한 장을 골라 뒤집어 주세요.','カードを1枚めくってね。','Choose a card to turn over.');
}
function card(k,i){
 const matched=memory.matched.includes(i),visible=matched||memory.first===i||memory.second===i;
 const locked=matched||memory.status==='mismatch'||memory.status==='win'||memory.first===i;
 const name=visible?l((i+1)+'번 카드 · ',(i+1)+'番カード・','Card '+(i+1)+': ')+labelFor(k)+(matched?l(' · 발견 완료','・ペア完成',' · matched'):''):l((i+1)+'번 카드 뒤집기',(i+1)+'番カードをめくる','Turn over card '+(i+1));
 const content=visible?cover(k,'cover',false):'<span class="cardback"><span aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span><img src="'+stamp+'" width="64" height="64" alt=""></span>';
 return '<button type="button" class="'+(visible?'revealed ':'')+(matched?'matched':'')+'" data-action="card" data-index="'+i+'" aria-label="'+E(name)+'"'+(locked?' aria-disabled="true"':'')+'>'+content+'</button>'
}
function memoryView(){
 if(!memory)memory=M.newMemory();
 const win=memory.status==='win';
 return gamebar()+'<section class="game-shell"><div class="game-heading"><h1 id="game-title" tabindex="-1">'+matchName()+'</h1><p>'+l('12장 · 6쌍','12枚・6ペア','12 cards · 6 pairs')+'</p></div><div class="memory-layout"><div class="game-main"><div class="score-row"><span>'+moveText()+'</span><strong>'+foundText()+'</strong></div><div class="deck" role="group" aria-label="'+l('책 표지 카드 12장','12枚の本の表紙カード','12 book cover cards')+'">'+memory.deck.map(card).join('')+'</div><div class="memory-status" role="status" id="memory-status" tabindex="-1">'+E(memoryStatus())+'</div>'+(memory.status==='mismatch'?button('clear-pair',l('두 장 다시 덮기','2枚を伏せる','Turn both cards back'),'play-btn memory-undo'):'')+
 (win?'<div class="result" id="memory-result" tabindex="-1"><h3>'+l('책방의 기억왕!','本屋の記憶王！','Bookshop memory master!')+'</h3><div class="points">'+memory.moves+'</div><p>'+l('번의 뒤집기로 모두 발견했어요. 방금 만난 책들을 더 살펴볼까요?','回の挑戦ですべて発見！見つけた本をもっと見てみる？','tries to find all six pairs! Ready to explore the books you have just discovered?')+'</p><div class="result-actions">'+button('match-reset',l('다른 책으로 다시 하기','違う本で再挑戦','Play with other books'))+'<a class="play-btn" href="'+galleryURL()+'">'+l('책과 활동 보기','本と活動を見る','Explore books & activities')+'</a></div></div>':'')+'</div><aside class="game-aside"><div class="aside-box"><h3>'+l('짝 맞추기 규칙','ゲームのルール','Matching rules')+'</h3><p>'+l('똑같은 표지 두 장을 찾으면 카드가 열린 채로 남아요. 여섯 쌍을 모두 찾으면 성공!','同じ表紙を2枚見つけると開いたままになります。6ペアすべて見つければ成功！','Matching covers stay face-up. Find all six pairs to finish the game!')+'</p></div><div class="aside-box"><h3>'+l('내가 발견한 책','見つけた本','Books you discovered')+' ('+memory.found.length+'/6)</h3>'+(memory.found.length?'<ul class="discovered">'+memory.found.map(k=>'<li><a href="'+bookURL(k)+'">'+cover(k,'',false)+'<span>'+E(labelFor(k))+' ↗</span></a></li>').join('')+'</ul>':'<p>'+l('짝을 맞추면 여기에 책이 모여요.','ペアが揃うとここに本が並びます。','Matched books will appear here.')+'</p>')+'</div>'+button('match-reset',l('다른 책으로 다시 하기','違う本で再挑戦','Start with different books'),'reset-btn')+'</aside></div></section>'
}
function render(focus){
 document.documentElement.lang=language;document.title=title()+' | '+(screen==='quiz'?quizName():screen==='match'?matchName():'Gaeddirang');
 document.querySelector('.skip').textContent=l('놀이로 바로 가기','遊びへ移動','Skip to the game');
 app.innerHTML=header()+'<main id="play-main" class="shell">'+(screen==='quiz'?quizView():screen==='match'?memoryView():lobby())+'</main>'+footer();
 if(focus){const el=document.querySelector(focus);if(el)el.focus({preventScroll:!['#game-title','#question','#quiz-result','#memory-result'].includes(focus)});}
}
function setRoute(mode,locale=language){const next='#'+locale+(mode==='home'?'':'/'+mode); if(location.hash===next)return;location.hash=next}
function route(){
 const [loc,mode]=location.hash.slice(1).split('/');
 const next=M.langList.includes(loc)?loc:'ko';const nextScreen=['quiz','match'].includes(mode)?mode:'home';
 const moved=screen!==nextScreen, changedLang=language!==next;
 language=next;lang=M.langList.indexOf(next);screen=nextScreen;
 render(moved&&screen!=='home'?'#game-title':moved?'[data-action="quiz"]':changedLang?'[data-action="language"][data-lang="'+language+'"]':null);
}
app.addEventListener('click',ev=>{
 const btn=ev.target.closest('button[data-action]');if(!btn||btn.getAttribute('aria-disabled')==='true')return;
 const a=btn.dataset.action;
 if(a==='language'){setRoute(screen,btn.dataset.lang);return}
 if(['home','quiz','match'].includes(a)){setRoute(a);return}
 if(a==='quiz-reset'){quiz=newQuiz();render('#question');return}
 if(a==='answer'&&screen==='quiz'&&!quiz.finished&&quiz.answers[quiz.index]===undefined){
  const n=Number(btn.dataset.index);if(!quiz.questions[quiz.index].options[n])return;
  quiz.answers[quiz.index]=n;if(quiz.questions[quiz.index].options[n].correct)quiz.score++;
  render('#answer-feedback');return;
 }
 if(a==='next'&&screen==='quiz'&&quiz.answers[quiz.index]!==undefined){
  if(quiz.index===quiz.questions.length-1){quiz.finished=true;render('#quiz-result')}else{quiz.index++;render('#question')}return;
 }
 if(a==='match-reset'){memory=M.newMemory();render('[data-action="card"][data-index="0"]');return}
 if(a==='clear-pair'&&screen==='match'){const previous=memory.second;memory=M.clearPair(memory);render('[data-action="card"][data-index="'+previous+'"]');return}
 if(a==='card'&&screen==='match'){
  const n=Number(btn.dataset.index);const next=M.selectCard(memory,n);if(next===memory)return;
  memory=next;render(next.status==='win'?'#memory-result':next.status==='mismatch'?'[data-action="clear-pair"]':'[data-action="card"][data-index="'+n+'"]');
 }
});
window.addEventListener('hashchange',route);
route();
})();
