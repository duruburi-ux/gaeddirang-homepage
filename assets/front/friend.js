'use strict';
(() => {
// The supplied rooms/zodiac.js and rooms/studio.js share a private namespace here.
const zodiacArt=(()=>{
 const order={rat:'쥐',ox:'소',tiger:'호랑이',rabbit:'토끼',dragon:'용',snake:'뱀',horse:'말',goat:'양',monkey:'원숭이',rooster:'닭',puppy:'개',pig:'돼지'};
 const ink='#4a362e',cream='#fff2d4',rose='#de8581',gold='#e8b765';
 const tones={rat:['#9b9fb1','#dbdeeb'],ox:['#be8d61','#f0d6a0'],tiger:['#edaa45','#fce0a1'],dragon:['#70ad86','#d7e9af'],snake:['#8db66d','#e4ebac'],horse:['#a36d4f','#e7bf8f'],goat:['#eadfc9','#faf1de'],monkey:['#ae7953','#eac89d'],rooster:['#ece5c5','#fff0c5'],pig:['#e59faa','#f3cbbb']};
 const variants={mint:['#80ad80','#c8e1ab'],peach:['#df9b85','#ffd4bc'],lavender:['#a78cc4','#e5c9ea'],sky:['#7ea4c6','#c4e6e7']};
 const p=(d,f)=>`<path fill="${f}" d="${d}"/>`;
 const r=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
 const dots=(a,f)=>a.map(z=>r(...z,f)).join('');
 const tailBox=(d,c)=>p(d,ink)+c;
 function render(k,theme){
  const [b,l]=variants[theme]||tones[k];
  const cheeks=dots([[8,23,4,2],[28,23,4,2]],rose);
  const eye=dots([[12,18,3,4],[25,18,3,4]],ink)+dots([[13,18,1,1],[26,18,1,1]],cream);
  const nose=dots([[18,23,4,2],[19,25,2,1]],ink);
  const feet=p('M11 29h18v2h3v5h-3v2h-6v-2h-6v2h-6v-2H8v-5h3z',ink)+p('M13 30h14v2h3v3h-4v1h-2v-2h-8v2h-2v-1h-4v-3h3z',b)+r(16,30,8,4,l);
  const head=p('M11 10h18v2h4v3h3v11h-3v4h-5v2H12v-2H7v-4H4V15h3v-3h4z',ink)+p('M11 12h18v2h3v3h2v8h-2v3h-5v2H13v-2H8v-3H6v-8h2v-3h3z',b);
  const muzzle=p('M12 23h4v-2h8v2h4v5h-4v2h-8v-2h-4z',l);
  const roundEars=p('M3 7h2V4h8v2h3v9H3zm21-1h3V4h8v3h2v8H24z',ink)+p('M5 8h2V6h5v2h2v6H5zm21 0h2V6h5v2h2v6h-9z',b)+dots([[7,8,5,5],[28,8,5,5]],rose);
  if(k==='rat')return tailBox('M27 34h6v-2h2v-4h-2v-2h2v-2h2v2h2v8h-4v3h-8z',p('M30 35h4v-2h2v-6h1v6h-2v2h-2v1h-3z',rose))+feet+roundEars+head+muzzle+cheeks+eye+nose+dots([[5,21,5,1],[30,21,5,1],[5,24,4,1],[31,24,4,1]],ink);
  if(k==='ox')return feet+p('M2 5h2v3h3v2h6v5H5v-2H2zm34 0h2v8h-3v2h-8v-5h6V8h3z',ink)+p('M4 9h2v2h6v2H5V11H4zm32 0h-2v2h-6v2h7v-2h1z',cream)+head+p('M10 14h5v2h3v5h-3v2H9v-2H7v-4h3z','#755245')+eye+p('M10 23h20v3h1v3h-3v2H12v-2H9v-3h1z','#edb5a0')+dots([[13,26,3,2],[24,26,3,2]],ink);
  if(k==='tiger')return feet+roundEars+head+p('M16 12h8v2h-8zm1 3h6v2h-6zM6 17h5v2H6zm0 4h4v2H6zm23-4h5v2h-5zm1 4h4v2h-4z',ink)+p('M8 25h3v-2h6v-2h6v2h6v2h3v3h-5v2H13v-2H8z',l)+eye+nose;
  if(k==='dragon')return p('M2 22h3v2h3v3h5v8H8v-3H4v-3H2zm36 0h-3v2h-3v3h-5v8h5v-3h4v-3h2z',ink)+p('M4 25h2v3h4v3H7v-2H4zm32 0h-2v3h-4v3h3v-2h3z',rose)+feet+p('M6 2h3v2h3v3h3v7H7V8H6zm25 0h3v6h-1v6h-8V7h3V4h3z',ink)+p('M8 4h1v2h3v3h1v4H9V8H8zm23 0h1v4h-1v5h-4V9h1V6h3z',gold)+head+p('M18 11h4v2h2v2h-2v2h-4v-2h-2v-2h2z',gold)+eye+p('M12 22h15v2h3v5h-3v2H13v-2h-2v-5h1z',l)+dots([[14,24,2,2],[25,24,2,2],[18,28,4,1]],ink)+dots([[15,27,2,2],[23,27,2,2]],cream);
  if(k==='snake')return p('M7 32h5v-4h18v-2h-7v-2h-7V10h3V7h12v3h3v4h3v8h-2v2h4v11h-4v3H4v-4h3z',ink)+p('M9 34h5v-4h17v-5h-8v-3h-5V12h3V9h9v3h2v4h3v5h-3v3h5v10h-4v2H7v-1h2z',b)+p('M17 31h13v-2h4v4h-3v2H14v-2h3z',l)+r(23,15,3,4,ink)+r(24,15,1,1,cream)+r(30,20,4,2,l)+p('M35 20h5v2h-2v2h-2v-2h-1z','#ca655e');
  if(k==='horse')return feet+p('M7 4h4v3h3v5h10V7h3V4h4v16H7z',ink)+p('M9 7h1v2h2v6H9zm20 0h-1v2h-2v6h3z',b)+p('M13 9h13v3h4v5h3v10h-3v4h-5v3H13v-3H9v-4H7V15h3v-3h3z',ink)+p('M14 11h11v3h4v5h2v7h-3v4h-4v2H14v-2h-3v-4H9v-9h3v-3h2z',b)+p('M12 12h13v3h-4v3h-4v3h-5z','#745045')+r(13,25,14,5,l)+dots([[14,20,3,3],[24,19,3,4],[16,27,2,1],[23,27,2,1]],ink);
  if(k==='goat')return feet+p('M3 6h6v3h5v7H7v-2H3zm28 0h6v8h-4v2h-7V9h5z',ink)+p('M5 8h3v3h5v3H8v-2H5zm30 0h-3v3h-5v3h5v-2h3z',gold)+p('M8 13h4v-3h5V8h6v2h5v3h4v3h3v11h-3v3h-4v3H12v-3H8v-3H5V16h3z',ink)+p('M9 15h5v-3h4v-2h4v2h4v3h5v3h2v8h-3v3h-4v2H14v-2h-4v-3H7v-8h2z',b)+p('M12 18h3v-3h10v3h3v8h-4v3h-8v-3h-4z',l)+eye+nose+r(19,29,2,4,ink);
  if(k==='monkey')return tailBox('M29 30h5v-9h5v7h-2v8h-8z',p('M31 32h5v-9h1v4h-1v7h-5z',b))+feet+p('M2 14h6v-3h7V8h10v3h7v3h6v12h-5v4H7v-4H2z',ink)+p('M4 16h5v-3h7v-3h8v3h7v3h5v8h-5v4H9v-4H4z',b)+p('M10 17h4v-2h5v2h2v-2h5v2h4v10h-4v2H14v-2h-4z',l)+eye+nose;
  if(k==='rooster')return p('M27 19h4v-6h3v-3h3v4h2v13h-3v4h-9z',ink)+p('M30 22h4v-6h2v-3h1v13h-3v3h-4z','#729882')+feet+p('M10 7h4V4h4v2h3V3h4v3h3v5h-3v6H10z',ink)+p('M12 8h4V6h1v2h5V5h2v3h2v3h-4v3H12z','#c35d50')+p('M11 11h15v4h4v4h6v2h-2v3h-5v6h-4v3H13v-3H8v-3H6v-9h3v-4h2z',ink)+p('M13 13h11v4h4v5h-1v7h-3v2H14v-3h-4v-3H8v-5h3v-4h2z',b)+p('M27 20h7v2h-7z',gold)+r(25,23,4,4,'#cc6150')+dots([[22,17,3,4]],ink)+r(23,17,1,1,cream);
  return feet+p('M4 6h5v3h5v4h12V9h5V6h5v12h-8V16H12v2H4z',ink)+p('M6 9h2v2h4v5H6zm28 0h-2v2h-4v5h6z',rose)+head+eye+p('M14 22h12v2h2v4h-2v2H14v-2h-2v-4h2z',l)+dots([[16,25,2,2],[22,25,2,2]],ink)+cheeks;
 }
 return {order,tones,render};
})();
const studioArt=(()=>{
 const zodiac=zodiacArt;
 const previous={bear:'곰',cat:'고양이',fox:'여우',frog:'개구리',owl:'부엉이'};
 const species={...zodiac.order,...previous};
 const palette={classic:'그대로',mint:'민트',peach:'복숭아',lavender:'라일락',sky:'하늘'};
 const extras={none:'없음',beret:'베레모',glasses:'안경',flower:'꽃',scarf:'스카프'};
 const defaults={kind:'puppy',palette:'classic',accessory:'none',label:''};
 const shades={mint:['#87b579','#cde7ac'],peach:['#e69d85','#ffd5b6'],lavender:['#a990c5','#e8caea'],sky:['#7ea4c6','#c2e3e7']};
 const naturals={cat:['#dca570','#fff0cc'],fox:['#d78043','#fbddb0'],frog:['#85a454','#deeca6'],owl:['#a27757','#fce0a5']};
 const ink='#47332a', cream='#fff1d3';
 const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
 const path=(d,f)=>`<path d="${d}" fill="${f}"/>`;
 const svg=(s,cl='')=>`<svg aria-hidden="true" class="${cl}" viewBox="0 0 40 40" shape-rendering="crispEdges">${s}</svg>`;
 function drawn(k,p){
   const [c,l]=shades[p]??naturals[k];
   const heart=rect(16,32,8,4,'#a8bc80')+rect(18,31,4,6,'#daeb9e');
   const body=path('M12 26h16v2h3v4h1v4h-4v2h-5v-2h-6v2h-5v-2H8v-4h1v-4h3z',ink)+path('M13 27h14v3h3v4h-3v2h-3v-2h-8v2h-3v-2h-3v-4h3z',c)+heart;
   const wide=path('M10 12h20v2h4v3h2v9h-2v3h-5v2H11v-2H6v-3H4v-9h2v-3h4z',ink)+path('M10 14h20v2h3v3h1v6h-2v3h-5v1H13v-1H8v-3H6v-6h1v-3h3z',c);
   const face=rect(12,20,3,4,ink)+rect(25,20,3,4,ink)+rect(13,20,1,1,'#fffaf1')+rect(26,20,1,1,'#fffaf1')+rect(8,24,4,2,'#dc8b75')+rect(28,24,4,2,'#dc8b75');
   const smile=path('M17 25h2v1h2v-1h2v2h-2v1h-2v-1h-2z',ink);
   if(k==='cat')return body+path('M6 4h4v2h3v2h3v5h8V8h3V6h3V4h4v15H6z',ink)+path('M8 7h2v2h4v6H8zm24 0h-2v2h-4v6h6z',c)+rect(9,10,3,5,'#e99187')+rect(28,10,3,5,'#e99187')+wide+rect(16,24,8,5,l)+face+smile+rect(5,22,5,1,ink)+rect(30,22,5,1,ink);
   if(k==='fox')return body+path('M5 4h3v2h3v2h3v3h12V8h3V6h3V4h3v15H5z',ink)+path('M7 7h1v2h3v1h2v6H7zm26 0h-1v2h-3v1h-2v6h6z',c)+rect(8,11,2,4,cream)+rect(30,11,2,4,cream)+wide+path('M8 21h4v2h3v2h10v-2h3v-2h4v5h-2v2h-4v2H14v-2h-4v-2H8z',l)+face+rect(18,24,4,2,ink);
   if(k==='frog')return body+path('M5 11h2V7h3V5h6v2h3v5h2V7h3V5h6v2h3v4h2v8H5z',ink)+path('M7 12h2V8h2V7h4v2h2v6h6V9h2V7h4v1h2v4h2v5H7z',c)+wide+rect(12,17,6,6,l)+rect(22,17,6,6,l)+rect(14,18,3,4,ink)+rect(23,18,3,4,ink)+rect(9,23,4,2,'#f4a489')+rect(27,23,4,2,'#f4a489')+path('M15 24h3v2h4v-2h3v2h-2v2h-6v-2h-2z',ink);
   return body+path('M6 6h3v2h3v2h16V8h3V6h3v11H6z',ink)+path('M8 8h2v2h4v6h12v-6h4V8h2v10H8z',c)+wide+path('M9 18h2v-3h6v2h2v3h2v-3h2v-2h6v3h2v7h-2v2h-7v-2h-4v2h-7v-2H9z',l)+rect(13,19,4,5,ink)+rect(23,19,4,5,ink)+rect(14,19,1,1,cream)+rect(24,19,1,1,cream)+path('M17 23h6v2h-2v3h-2v-3h-2z','#ebad4a')
 }
 function attach(x){
   if(x==='glasses')return path('M7 17h11v1h4v-1h11v7h-2v2h-7v-2h-2v-4h-4v4h-2v2H9v-2H7zm2 2v4h2v1h4v-1h1v-4zm15 0v4h1v1h4v-1h2v-4z','#443349');
   if(x==='beret')return path('M11 9h2V7h4V5h6v1h4v2h4v4h-4v2H11z','#3b2830')+path('M13 9h4V7h8v2h4v2H13z','#ce633e')+rect(18,6,5,1,'#ffba72');
   if(x==='flower')return path('M29 10h3V8h3v2h3v3h-2v3h-3v-2h-4z','#c75072')+rect(32,11,3,3,'#fce182')+rect(35,10,1,1,'#f7a7aa');
   if(x==='scarf')return path('M10 27h20v4h-4v6h-3v-5H10z','#683d43')+rect(11,28,18,2,'#d46066')+rect(24,30,2,5,'#d46066')+rect(13,28,2,2,'#fcb584');
   return '';
 }
 function art(profile,artRoot='art/'){
   const {kind,palette:p='classic',accessory='none'}=profile;
   if(!Object.hasOwn(species,kind))return '';
   const drawnArt=Object.hasOwn(zodiac.tones,kind);
   const base=drawnArt?svg(zodiac.render(kind,p),'pixel-animal'):naturals[kind]?svg(drawn(kind,p),'pixel-animal'):`<img class="sprite legacy palette-${Object.hasOwn(palette,p)?p:'classic'}" src="${artRoot}${kind}.webp" alt="" width="200" height="250">`;
   return `<span aria-hidden="true" class="friend-art ${(drawnArt||naturals[kind])?'original':'legacy-art'}">${base}${accessory==='none'?'':svg(attach(accessory),'accessory')}</span>`;
 }
 return {species,signs:zodiac.order,previous,palette,extras,defaults,art};
})();

const key = 'gaeddirang.shopFriend.v1';
const initial = {kind:'puppy',palette:'classic',accessory:'none'};
const groups = {kind:studioArt.signs,palette:studioArt.palette,accessory:studioArt.extras};
const translations = {
  rat:['ねずみ','Rat'],ox:['うし','Ox'],tiger:['とら','Tiger'],rabbit:['うさぎ','Rabbit'],
  dragon:['たつ','Dragon'],snake:['へび','Snake'],horse:['うま','Horse'],goat:['ひつじ','Sheep'],
  monkey:['さる','Monkey'],rooster:['とり','Rooster'],puppy:['いぬ','Dog'],pig:['ぶた','Pig'],
  classic:['もとの色','Original'],mint:['ミント','Mint'],peach:['ピーチ','Peach'],
  lavender:['藤色','Lilac'],sky:['空色','Sky'],
  none:['なし','None'],beret:['ベレー帽','Beret'],glasses:['めがね','Glasses'],
  flower:['お花','Flower'],scarf:['スカーフ','Scarf']
};
const label = (group,id) => l(groups[group][id],...translations[id]);
const draw = profile => profile ? studioArt.art(profile,'/assets/front/friends/') : '';
const valid = (group,id) => typeof id==='string' && Object.hasOwn(groups[group],id);
let blocked = false;
function loadFriend() {
  try {
    const raw = localStorage.getItem(key);
    if(raw===null) return initial;
    const choice = JSON.parse(raw);
    if(choice===null) return null;
    if(Object.keys(groups).every(group=>valid(group,choice[group]))) {
      const {kind,palette,accessory}=choice;
      return {kind,palette,accessory};
    }
  } catch(error) { blocked = !(error instanceof SyntaxError); }
  return initial;
}
let selected = loadFriend();
let dialog;
function open() {
  if(dialog?.open) return;
  const draft = {...(selected || initial)};
  dialog = document.createElement('dialog');
  dialog.className = 'friend-modal';
  dialog.lang = ['ko','ja','en'][lang];
  dialog.setAttribute('aria-labelledby','friend-heading');
  const close = l('닫기','閉じる','Close');
  const warning = l('이 브라우저에 저장할 수 없어 지금 이 화면에서만 보여요.','保存できないため、この画面でのみ表示されます。','Your browser blocked storage. Changes will last until you leave this page.');
  function group(type,title) {
    const options = Object.keys(groups[type]).map(id=>{
      const text = label(type,id);
      const icon = type==='kind'? draw({...initial,kind:id}) : type==='palette'?
        `<span class="friend-dot friend-${id}"></span>` : '<span class="friend-mini"></span>';
      return `<label class="friend-option">
        <input type="radio" name="friend-${type}" value="${id}" ${draft[type]===id?'checked':''}>
        ${icon}<span>${text}</span></label>`;
    }).join('');
    return `<fieldset class="friend-${type}"><legend>${title}</legend><div class="friend-choices">${options}</div></fieldset>`;
  }
  dialog.innerHTML = `
    <div class="friend-heading">
      <h2 id="friend-heading" tabindex="-1" autofocus>${l('나의 책방 친구','本屋のともだち','My bookshop friend')}</h2>
      <button class="friend-x" aria-label="${close}">×</button>
    </div>
    <div class="friend-layout">
      <div class="friend-card">
        <div class="friend-picture"></div>
        <div class="friend-profile">
          <strong aria-live="polite"></strong>
          <button class="friend-reset">${l('처음부터 다시','最初から','Start over')}</button>
        </div>
      </div>
      <div class="friend-options">
        ${group('kind',l('열두 띠 중 하나를 골라요','十二支から選ぶ','Pick a zodiac animal'))}
        ${group('palette',l('색깔','色','Color'))}
        ${group('accessory',l('장식','おしゃれ','Accessory'))}
      </div>
    </div>
    <div class="friend-bottom">
      <p class="friend-hint">${l('고른 모습만 이 브라우저에 저장해요. 언제든 바꿀 수 있어요.','選んだ姿だけをこのブラウザに保存します。いつでも変更できます。','Only the look you choose is saved in this browser. You can change it anytime.')}</p>
      <p class="friend-warning" role="alert" ${blocked?'':'hidden'}>${warning}</p>
      <div class="friend-actions"><button class="friend-skip">${l('친구 없이 건너뛰기','ともだちなしで進む','No friend')}</button>
      <button class="friend-save">${l('함께하기','決定する','Choose friend')}</button></div>
    </div>`;
  const find = selector=>dialog.querySelector(selector);
  function preview() {
    find('.friend-picture').innerHTML=draw(draft);
    find('.friend-profile strong').textContent=label('kind',draft.kind);
    for(const mini of dialog.querySelectorAll('.friend-mini')){
      mini.innerHTML=draw({...draft,accessory:mini.previousElementSibling.value});
    }
  }
  function commit(profile) {
    selected = profile;
    try {
      localStorage.setItem(key,JSON.stringify(selected));
      blocked=false;
    } catch { blocked=true; }
    if(blocked) {
      find('.friend-warning').hidden=false;
      find('.friend-actions').innerHTML=`<button class="friend-save">${close}</button>`;
      find('.friend-options').inert=true;
      find('.friend-reset').hidden=true;
      find('.friend-save').onclick=()=>dialog.close();
      find('.friend-save').focus();
    } else dialog.close();
    document.dispatchEvent(new Event('friendchange'));
  }
  dialog.addEventListener('change',({target})=>{
    const type=target.name.slice(7);
    if(Object.hasOwn(groups,type) && valid(type,target.value)) {
      draft[type]=target.value;
      preview();
    }
  });
  dialog.addEventListener('keydown',event=>event.stopPropagation());
  dialog.addEventListener('close',event=>event.target.remove(),{once:true});
  find('.friend-x').onclick=()=>dialog.close();
  find('.friend-skip').onclick=()=>commit(null);
  find('.friend-save').onclick=()=>commit({...draft});
  find('.friend-reset').onclick=()=>{
    Object.assign(draft,initial);
    for(const [type,id] of Object.entries(initial)) find(`[name="friend-${type}"][value="${id}"]`).checked=true;
    preview();
  };
  preview();
  document.body.append(dialog);
  dialog.showModal();
}
window.shopFriend = {art:()=>draw(selected),name:()=>selected?label('kind',selected.kind):'',open};
})();
