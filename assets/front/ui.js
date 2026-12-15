// Hand-pixelled sprites. Each letter is a single opaque pixel.
const pixelPalette = {
  x:'#593421',o:'#99542e', w:'#fffef4', c:'#fff2cd', t:'#f3d19d', d:'#d99862',
  s:'#fff692', y:'#ffcf36', a:'#ff942a', p:'#ffb0ac', r:'#ff6b70', b:'#ca3654',
  m:'#aff2cb', g:'#4cc09b', G:'#277f76', l:'#9de5ff', u:'#5bacf5', U:'#405ea9',
  i:'#d7f888', j:'#87ce51', k:'#428e46'
};

const pixelSpeaker = `
........xx
.......xwx
......xwtx
.....xwctx
.xxxxxcctx
xwwccwcctx
xccccwcctx
xccccwcctx
xccctccctx
xttttcctdx
.xxxxxctdx
.....xctdx
......xtdx
.......xdx
........xx`.trim().split('\n');

const bookHalf = `
..xxxxxx...x
.xwwwwwwxx.x
.xwcccccccxx
xxwcccttcccx
xgwtcccctccx
xgwcttccctcx
xgwcccttcctx
xgwtcccctctx
xgwcttcccttx
xgwcccttcctx
xgxxxxcccctx
xGggggxxxxcx
.xxxxxGgggxx
......xxxGGG
.........xxx`.trim().split('\n');

const pixelSprites = {
  logo:`
..............xxxxx.....
.............xiiijx.....
.......xxxx.xiijjjx.....
......xiijxxijjkkx......
......xijjjxjkkxx.......
.......xxjkkxxx.........
.........xxkx...........
...........xx...........
${bookHalf.map(row => row + [...row].reverse().join('')).join('\n')}`,
  star:`
........xx........
.......xyyx.......
.......xsyx.......
......xwssax......
......xwsyax......
.xxxxxwsyyyaxxxxx.
xwsswssyyyyysssyax
xsyyyyyyyyyyyyyaax
.xyysyyyyyyyyyaax.
..xyyyyyyyyyyaax..
...xyyyyyyyyyax...
...xyyyyyyyyyax...
...xsyyyyyyyyax...
..xsyyyyayyyaaax..
..xyyyyaaxayaaax..
..xyyaxx..xxyaax..
..xaxx......xxax..
..xx..........xx..`,
  sound:pixelSpeaker.map((row,index) => row + [
    '....x....', '.....x...', '..x...x..', '...x...x.', 'x...x..x.', '.x..x...x', '..x..x..x', '..x..x..x', '..x..x..x', '.x..x...x', 'x...x..x.', '...x...x.', '..x...x..', '.....x...', '....x....'
  ][index]).join('\n'),
  play:pixelSpeaker.map((row,index) => row + [
    '.......', '.......', '...xx..', '....xx.', 'xx...x.', '.xx..xx', '..x...x', '..x...x', '..x...x', '.xx..xx', 'xx...x.', '....xx.', '...xx..', '.......', '.......'
  ][index]).join('\n'),
  mute:pixelSpeaker.map((row,index) => row + [
    '........', '........', '........', '.xx...xx', '.xrx.xrx', '..xrxrx.', '...xrx..', '...xrx..', '...xrx..', '..xrxrx.', '.xrx.xrx', '.xx...xx', '........', '........', '........'
  ][index]).join('\n'),
  help:`
.....xxxxxxxx.....
...xxwwwwwwwwxx...
..xwwccccccccctx..
.xwwccccccccccctx.
.xwcccxxxxxxccctx.
xwwccxxxxxxxxccctx
xwcccxxccccxxccctx
xwccccccccxxxccctx
xwcccccccxxxcccctx
xwccccccxxxccccctx
xwccccccxxccccccdx
xwccccccccccccctdx
xwccccccxxccccctdx
.xccccccxxcccctdx.
.xctcccccccccttdx.
..xctttttttttddx..
...xxddddddddxx...
.....xxxxxxxx.....`,
  chat:`
...xxxxxxxxxxxx...
..xwwwwwwwwwwwwx..
.xwwwwwwwwwwwwwwx.
xwwwwwwwwwwwwwwwwx
xwwwwwwwwwwwwwwwwx
xwwwxxwwxxwwxxwwwx
xwwwxxwwxxwwxxwwwx
xwwwwwwwwwwwwwwwwx
xwwwwwwwwwwwwwwwwx
xccccccccccccccccx
.xcttcccccccccttx.
..xxttccctttttxx..
....xcccxxxxxx....
....xccx..........
....xcx...........
....xx............`,
  pencil:`
.xxxxxxxxxxxx.....
xwwwwwwwwwwwwx....
xwcccccccccccxxxx.
xwccccccccccxwrrrx
xwctttttcccxwrrbbx
xwccccccccxxwrbbbx
xwctttttcxssxwbbx.
xwccccccxwsyaxxx..
xwctttcxwsyaaxcx..
xwccccxwsyaaxccx..
xwcttxwsyaaxcctx..
xwccxxtyaaxccctx..
xwccxcxwxxcccctx..
xwcxwtcxcccccctx..
xwcxxdxccctttttx..
xwxxxxcccxwwwwx...
xwcccccccxwwxx....
.xtttttttxwx......
..xxxxxxxxx.......`,
  basics:`
...xxxxxxxxxxxx..
..xwwwwwwwwwwwwx.
.xtttxxrrxxxtttx.
xUxxxprrrbxUxxxx.
xUuuuupppbbuuuUux
xUuxxxrrrrbxxuUUx
xUuluxrrxrbxluUUx
xUuluxrxxxrxluUUx
xUuluxxxxxxuluUUx
xUuluuuuuuuuluUUx
xUulucccccculuUUx
xUuluuuuuuuuluUUx
xUuluuwwwwuuluUUx
xUuluuuuuuuuluUUx
xUulllllllllluUUx
xUuuuuuuuuuuuUUUx
xUUUUUUUUUUUUUUUx
.xxxxxxxxxxxxxxx.`,
  field:`
..xxxxxxxxxx......
.xmmmmmmmmmmx.....
xmgggggggggggx....
xmgggggggggggx....
xmgxxgxxgxxggx....
xmgxxgxxgxxggx....
xmgggggggggggx....
xmgggggggggggxxxx.
xgGGggggggGGGxiiix
.xggggGGGGGGxijjjx
..xgGxxxxxxxijjjjx
..xGx.xijjjjjjjjkx
..xx..xijjjjjjjjkx
.......xkkkkjjjkx.
........xxxxxjjx..
.............xjx..
..............xx..`,
  books:`
..xxxxxxxxxxxxx...
.xmmmmmmmmmmmmgx..
xmgGGGGGGGGGGGx...
xgGxwwwwwwwwwwx...
xGGxctttttttttx...
.xGGxxxxxxxxxxxx..
..xxxxxxxxxxxxxx..
.xppppppppppppprx.
..xwwwwwwwwwwxrrrx
..xttttttttttxrrbx
.xxxxxxxxxxxxrbbbx
..xxxxxxxxxxxxxxx.
.xsssyyyyyysssyyx.
xsyyxxxxxxxxxxxxx.
xyyaxwwwwwwwwwwwx.
xyaaxcttttttttttx.
.xaaaxxxxxxxxxxxxx
..xxxxxxxxxxxxxxx.`,
  review:`
...xxxxxxxxxxxx.
..xwwwwwwwwwwwwx
.xttttttttttttx.
xoxxxxxxxxxxxxxx
xbxpppppppppprrx
xpxrrrrrrrrrrrbx
xxxrrrrryrrrrrbx
xbxrrrrsysrrrrbx
xpxryyysyyyyrrbx
xxxrryysyyyrrrbx
xbxrrryyyyrrrrbx
xpxrrsyyyayrrrbx
xxxrryrrrrarrrbx
xbxrrrrrrrrrrrbx
xpxrrrrrrrrrrrbx
xxxrrrrrrrrrrrbx
xbxbbbbbbbbbbbbx
.xxxxxxxxxxxxxx.`,
  gift:`
...xxxx....xxxx...
..xppprx..xrpppx..
..xprrrxxxxrrrbx..
..xrbccxrrxccbbx..
...xxrbxrrxbrxx...
.xxxxxxxxxxxxxxxx.
xwsssssxppxssssswx
xsyyyyyxrrxyyyyysx
xsyyyyyxrrxyyyyysx
xxxxxxxxxxxxxxxxxx
.xaaaaaxbbxaaaaax.
.xsyyyyxrrxyyyyax.
.xsyyyyxrrxyyyyax.
.xsyyyyxrrxyyyyax.
.xsyyyyxrrxyyyyax.
.xaaaaaxbbxaaaaax.
..xxxxxxxxxxxxxx..`,
  paw:`
......xx..xx......
.....xppxxppx.....
.....xprxxprx.....
..xx.xrrxxrrx.xx..
.xppx.xx..xx.xppx.
xwrrx........xrrwx
xprrx..xxxx..xrrpx
.xbx..xwpppx..xbx.
..x..xwprrrrx..x..
....xwprrrrrrx....
...xwprrrrrrrrx...
..xwprrrrrrrrrrx..
..xprrrrrrrrrrbx..
..xrrrrrrrrrrbbx..
...xbbbxxxxbbbx...
....xxx....xxx....`,
  heart:`
...xxxx....xxxx...
..xppppx..xppppx..
.xpwrrrpxxprrrrpx.
xpwrrrrrrrrrrrrrrx
xprrrrrrrrrrrrrrrx
xprrrrrrrrrrrrrrbx
xrrrrrrrrrrrrrrbbx
.xrrrrrrrrrrrrbbx.
..xrrrrrrrrrrbbx..
...xrrrrrrrrbbx...
....xrrrrrrbbx....
.....xrrrrbbx.....
......xrrbbx......
.......xbbx.......
........xx........`,
  'flag-ja':`
.xxxxxxxxxxxxxxxxxx.
xwwwwwwwwwwwwwwwwwwx
xwwwwwwwwwwwwwwwwwwx
xwwwwwwwbbbbwwwwwwwx
xwwwwwwbbbbbbwwwwwwx
xwwwwwbbbbbbbbwwwwwx
xwwwwwbbbbbbbbwwwwwx
xwwwwwbbbbbbbbwwwwwx
xwwwwwbbbbbbbbwwwwwx
xwwwwwwbbbbbbwwwwwwx
xwwwwwwwbbbbwwwwwwwx
xwwwwwwwwwwwwwwwwwwx
xccccccccccccccccccx
.xxxxxxxxxxxxxxxxxx.`,
  'flag-en':`
.xxxxxxxxxxxxxxxxxx.
xUUUUUUUUUbbbbbbbbbx
xUwUwUwUwUwwwwwwwwwx
xUUwUwUwUUbbbbbbbbbx
xUwUwUwUwUwwwwwwwwwx
xUUwUwUwUUbbbbbbbbbx
xUwUwUwUwUwwwwwwwwwx
xUUUUUUUUUbbbbbbbbbx
xwwwwwwwwwwwwwwwwwwx
xbbbbbbbbbbbbbbbbbbx
xwwwwwwwwwwwwwwwwwwx
xbbbbbbbbbbbbbbbbbbx
xccccccccccccccccccx
.xxxxxxxxxxxxxxxxxx.`
};

const pixelCache = new Map();

function icon(name) {
  if (pixelCache.has(name)) return pixelCache.get(name);
  if (!Object.hasOwn(pixelSprites, name)) return '';
  const rows = pixelSprites[name].trim().split('\n');
  const side = Math.max(rows.length, ...rows.map(row => row.length));
  const pathData = {};
  rows.forEach((row, y) => {
    const left = Math.floor((side - row.length) / 2);
    const top = Math.floor((side - rows.length) / 2);
    for (const { 0: run, index } of row.matchAll(/([a-zA-Z])\1*/g)) {
      const key = run[0];
      pathData[key] = (pathData[key] || '') + `M${index + left} ${y + top}h${run.length}v1h-${run.length}z`;
    }
  });
  const paths = Object.entries(pathData).map(([key, d]) => `<path fill="${pixelPalette[key]}" d="${d}"/>`).join('');
  const svg = `<svg aria-hidden="true" class="pix" viewBox="0 0 ${side} ${side}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${paths}</svg>`;
  pixelCache.set(name, svg);
  return svg;
}

Object.assign(pixelSprites,{
  cal:`
...xx......xx...
..xwwx....xwwx..
xxxwwxxxxxxwwxxx
xrxxxxrrrrxxxxrx
xprrrrrrrrrrrrrx
xbbbbbbbbbbbbbbx
xwwwwwwwwwwwwwwx
xwwttwwttwwttwwx
xwwddwwddwwddwwx
xwwwwwwwwwwwwwwx
xwwttwwrrwwttwwx
xwwddwwbbwwddwwx
xwwwwwwwwwwwwwwx
xccccccccccccccx
xxxxxxxxxxxxxxxx`,
  pin:`
.....xxxxxx.....
...xxppprrrxx...
..xpwprrrrrrbx..
..xwprxxxxrrbx..
.xpwrxwwwwxrrbx.
.xprrxwcccxrrbx.
.xprrxwcccxrrbx.
.xrrrxccccxrrbx.
..xrrrxxxxrrbx..
..xrrrrrrrrrbx..
...xrrrrrrrbx...
....xrrrrrbx....
.....xrrrbx.....
......xrbx......
.......xx.......
................
...xxxx..xxxx...
..xiiiijjjjjkx..
...xxxxxxxxxx...`,
  mail:`
..................
.xxxxxxxxxxxxxxxx.
xccccccccccccccctx
xoxwwwwwwwwwwwwxox
xwoxwwwwwwwwwwxotx
xwwoxwwwwwwwwxowtx
xwwwoxwrrwrrxowwtx
xwwwwoxprrrbxwwwtx
xwwwwwoxrrbxwwwwtx
xwwwwocwxxwcoowwtx
xwwwoowwwwwwwoowtx
xwwoowwwwwwwwwootx
xwoccccccccccccoox
xottttttttttttttox
.xxxxxxxxxxxxxxxx.
..................`
})
let lang=0, activeView='';
const html=document.documentElement, front=document.getElementById('front'), page=document.getElementById('page');
const l=(ko,ja,en)=>[ko,ja,en][lang], txt=list=>list[lang]||list[0];
const labels={
 books:['books','책과 카드','本とカード','Books & cards'],
 people:['paw','개띠랑 소개','私たちについて','Our team'],
 events:['cal','이달의 모임','今月の集まり','This month'],
 write:['pencil','두루쓰기 기록실','執筆室','Writing room'],
 visit:['pin','오시는 길','アクセス','Visit'],
 contact:['mail','문의하기','お問い合わせ','Contact']
};
const label=(id)=>labels[id][lang+1];
const buttons=(action,content,cls='',desc='')=>`<button type="button" data-act="${action}" class="${cls}" ${desc?'aria-label="'+desc+'"':''}>${content}</button>`;
const icontext=(ico,text)=>icon(ico)+'<span>'+text+'</span>';
