'use strict';
// The twelve public Duru Writing group prompts. No questions from the printed products.
const prompts = [
 ['아무도 읽지 않아도 남겨 두고 싶은 이야기가 있나요?', '誰にも読まれなくても、書き残しておきたい話はありますか？', 'What story would you want to keep, even if nobody else ever read it?'],
 ['요즘 이유 없이 자꾸 생각나는 장면이 있나요?', '最近、ふと思い浮かぶ場面はありますか？', 'What scene keeps coming back to you lately?'],
 ['지금 내게 정말 중요한 건 무엇인가요?', '今、自分にとって本当に大切なものは何ですか？', 'What really matters to you right now?'],
 ['나는 언제 가장 나답다고 느끼나요?', 'いちばん自分らしいと感じるのは、どんなときですか？', 'When do you feel most like yourself?'],
 ['입으로 꺼냈을 때 글로도 남기고 싶었던 말이 있나요?', '口にしたとき、書き残しておきたいと思った言葉はありますか？', 'Have you ever said something you wanted to write down and keep?'],
 ['오늘을 다시 떠올리게 할 소리나 냄새가 있나요?', '今日のことを思い出させてくれる音や匂いはありますか？', 'What sound or smell might bring you back to today?'],
 ['나는 왜 쓰고 싶을까요?', '私はどうして書きたいのでしょう？', 'Why do you want to write?'],
 ['아직 이름을 붙이지 못한 마음이 있나요?', 'まだ名前をつけられない気持ちはありますか？', 'Is there a feeling you haven’t found a name for yet?'],
 ['오래 생각만 하고 아직 말하지 못한 일이 있나요?', 'ずっと考えていて、まだ話せずにいることはありますか？', 'What have you thought about for a long time but never said aloud?'],
 ['하루 중 되감아서 한 번만 더 보고 싶은 순간은요?', '今日を巻き戻して、もう一度だけ見たい瞬間はありますか？', 'If you could rewind today, which moment would you watch again?'],
 ['왜 살고 있느냐는 질문에, 오늘은 뭐라고 답하고 싶나요?', 'なぜ生きているのかと聞かれたら、今日はどう答えたいですか？', 'If someone asked what you live for, how would you answer today?'],
 ['예전에는 중요했지만, 이제는 놓아도 되는 것이 있나요?', 'かつては大切でも、今は手放していいと思えるものはありますか？', 'What used to matter to you that you could let go of now?']
];
const $ = selector => document.querySelector(selector);
const lang = ['ko','ja','en'].indexOf(location.hash.slice(1));
const t = (ko, ja, en) => [ko, ja, en][lang] || ko;
const deck = $('.deck'), reveal = $('#reveal'), question = $('#question');
const again = $('#again'), shuffle = $('#shuffle'), statusText = $('#announce');
const pick = t('마음이 가는 카드를 한 장 골라 보세요.', '気になるカードを一枚選んでください。', 'Choose the card that draws you in.');
const size = 6;
let hand = [], last = -1, cue;
if (lang > 0) {
  document.documentElement.lang = ['ko','ja','en'][lang];
  $('#home').href = '/#home/' + document.documentElement.lang;
  $('#home img').alt = t('', 'Gaeddirang ホーム', 'Gaeddirang home');
  $('#title').textContent = t('', 'カードを一枚', 'Pick a card');
  $('#series').textContent = t('', '두루쓰기・問いのカード', 'Duru Writing');
  document.title = $('#title').textContent + ' · Gaeddirang';
  $('#note').textContent = t('', '두루쓰기の集まり用の問いです。市販のカードとは内容が異なります。', 'Prompts from the Duru Writing group. The printed decks have different content.');
  again.textContent = t('', '別のカード', 'Choose another');
  $('#shuffle span').textContent = t('', '混ぜ直す', 'Shuffle');
}
function animate(el, frames, duration) {
  if (el.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.animate(frames, {duration,easing:'ease-out'});
  }
}
function showBacks(mix, initial=false) {
  if (mix) {
    const ids = prompts.map((_,i) => i);
    for (let i = ids.length-1; i>0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [ids[i],ids[j]] = [ids[j],ids[i]];
    }
    // Avoid showing the same question in the same position after a shuffle.
    for(let i=0; i<size; i++) if(ids[i]===hand[i]) [ids[i],ids[i+size]]=[ids[i+size],ids[i]];
    hand = ids.slice(0,size);
  }
  $('#guide').textContent = pick;
  question.textContent = '';
  reveal.hidden = again.hidden = true;
  deck.hidden = shuffle.hidden = false;
  if (!initial) {
    const next = mix ? 0 : (last+1)%size;
    deck.children[next].focus({preventScroll:true});
    clearTimeout(cue);
    statusText.textContent = '';
    cue = setTimeout(() => { statusText.textContent = mix ? t('카드를 다시 섞었어요.','カードを混ぜ直しました。','Cards shuffled.') : pick; }, 35);
  }
  if (mix) animate(deck,[{opacity:.45,transform:'scaleX(.63)'},{opacity:1,transform:'scaleX(1)'}],240);
}
function flip(i) {
  if (deck.hidden) return;
  last = i;
  const id = hand[i], prompt = t(...prompts[id]);
  $('#guide').textContent = t('어떤 이야기가 떠오르나요?', 'どんな話が浮かびましたか？', 'What comes to mind?');
  $('.number').textContent = String(id+1).padStart(2,'0');
  question.textContent = prompt;
  deck.hidden = true;
  reveal.hidden = again.hidden = false;
  again.focus({preventScroll:true});
  clearTimeout(cue);
  statusText.textContent = t('고른 카드. ', '選んだカード。', 'Your card. ') + prompt;
  animate($('.face'),[{transform:'rotateY(-83deg)'},{transform:'rotateY(0)'}],270);
}
for(let i=0; i<size; i++){
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.card = i;
  button.setAttribute('aria-label',t(`${i+1}번째 카드 뒤집기`,`${i+1}枚目をめくる`,`Turn over card ${i+1}`));
  button.addEventListener('click',()=>flip(i));
  deck.append(button);
}
again.addEventListener('click',()=>showBacks(false));
shuffle.addEventListener('click',()=>showBacks(true));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && !reveal.hidden) showBacks(false);
});
showBacks(true,true);
