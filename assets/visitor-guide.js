// Shared public schedule. Inventory and payment stay with Naver.
(() => {
  'use strict';
  const lang = document.documentElement.lang;
  const local = (ko, ja, en) => ({ ko, ja, en })[lang];
  const api = window.GaeddirangPublic;
  const translations = {
    'duru-writing-7': [
      ['ドゥルと書く会・第7期', 'Duru Writing · Group 7'],
      ['12月16・23・30日、1月6日（水）19:30–21:00。希望者は21:30まで。全4回オンライン。', 'Wednesdays, 16, 23, 30 Dec & 6 Jan · 19:30–21:00, with optional writing until 21:30. All four sessions online.'],
      ['ドゥルも一緒に、それぞれが書きたい話を自分のペースで書きます。', 'Write alongside Duru, a few lines or a whole story at a time. Sharing is optional.']
    ],
    'drama-writer-3': [
      ['ドラマ脚本を書く・第3期', 'Writing for the screen · Group 3'],
      ['12月15・22・29日、1月5日（火）19:30–21:00。最初の3回はオンライン、最終回は書店で。', 'Tuesdays, 15, 22, 29 Dec & 5 Jan · 19:30–21:00. Three online meetings, then one at the bookshop.'],
      ['イ・ダソムと日常の一場面をせりふと脚本にして、1分の映像に仕上げます。', 'Turn a memory into dialogue, a script and a one-minute film with Lee Dasom.']
    ],
    'year-end-book-2026': [
      ['一冊の本で振り返る一年', 'A year in one book'],
      ['12月20日（日）14:00–16:00・書店', 'Sunday, 20 Dec · 14:00–16:00 at the bookshop.'],
      ['ドゥルと一緒に、お気に入りの本をきっかけに一年を振り返ります。店内で選んでも大丈夫です。お茶とお菓子付き。', 'Bring a favourite book or choose one here. Look back on the year with Duru over tea and a snack.']
    ],
    'walk-and-write-dec-2026': [
      ['散歩と文章・第3期', 'Walk and write · Group 3'],
      ['12月19日または26日（土）10:00–12:00・東灘湖公園', 'Saturday, 19 or 26 Dec · 10:00–12:00 at Dongtan Lake Park.'],
      ['イ・ダソムと冬の公園を歩き、記憶に残った風景や音を書きます。', 'Walk with Lee Dasom and write about a sound or a view that stayed with you.']
    ],
    'read-together-dec-2026': [
      ['好きな本を持ち寄る読書会', 'Bring your own book'],
      ['12月27日（日）10:30–12:00・書店', 'Sunday, 27 Dec · 10:30–12:00 at the bookshop.'],
      ['イ・ダソムと45分読書をして、心に残った一節を語り合います。', 'Read for 45 minutes and share a passage with Lee Dasom and the group.']
    ],
    'make-my-book-second-2027': [
      ['自分の本を作る・第2期', 'Make your own book · Group 2'],
      ['1月8日〜2月12日（金）19:00開始。第1・2・5回はオンライン、第3・4・6回は書店。', 'Fridays, 8 Jan–12 Feb 2027 · 19:00. Sessions 1, 2 and 5 online, 3, 4 and 6 at the shop.'],
      ['パク・ジヒョンと原稿を選び、本文と表紙を編集して見本を一冊作ります。', 'Select material and lay out the cover and pages of a sample book with Park Jihyeon.']
    ]
  };
  const groups = {
    open: local('신청 가능', '受付中', 'Open'),
    running: local('진행 중', '開催中', 'In progress'),
    upcoming: local('예정 · 접수 확인', '開催予定・受付状況は要確認', 'Coming up · check availability'),
    past: local('지난 프로그램', '過去の集まり', 'Past events')
  };
  function element(tag, text, cls) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  }
  function render() {
    const today = api.seoulDate();
    const programs = window.GaeddirangContent.programs.filter(p => translations[p.slug])
      .sort((a,b) => a.sort_no - b.sort_no).map(p => {
        const [titles, times, summaries] = translations[p.slug];
        const group = api.programGroup(p, today);
        const money = p.price.match(/[\d,]+(?=원)/)?.[0];
        const count = parseInt(p.price, 10);
        const price = !money ? '' : local(p.price, (count>1?'全'+count+'回':'1回')+' '+money+'ウォン',
          '₩'+money+(count>1?' for '+count+' sessions':' per session'));
        return { ...api.programForDisplay(p, today), group, price,
          name: local(p.title,...titles), schedule: local(p.time_info+' · '+p.location,...times),
          summary: local(p.description,...summaries) };
      });
    const list = document.getElementById('event-list');
    list.replaceChildren();
    const live = programs.filter(p=>p.group!=='past');
    const open = live.filter(p=>p.group==='open');
    document.getElementById('today-state').textContent = open.length ? groups.open : local('모임','集まり','Events');
    document.getElementById('today-list').textContent = (open.length?open:live).slice(0,3).map(p=>p.name).join('  /  ') ||
      local('지난 프로그램 보기','過去の集まりを見る','View past events');
    document.getElementById('closure').hidden = today > '2026-12-18';
    for (const [group,label] of Object.entries(groups)) {
      const items = programs.filter(p=>p.group===group);
      if (!items.length) continue;
      const block = element('div', '', 'vg-schedule');
      block.append(element('h3',label));
      const rows = element('div');
      for (const p of items.sort((a,b)=>group==='open'?a.sort_no-b.sort_no:a.start_date.localeCompare(b.start_date))) {
        const row = element('article');
        row.dataset.slug = p.slug;
        const copy = element('div');
        const name = element('h4',p.name);
        if (lang!=='ko') { const kr=element('small',p.title);kr.lang='ko';name.append(kr); }
        copy.append(name, element('p',p.schedule,'vg-time'), element('p',p.summary));
        if (p.price) copy.append(element('p',p.price,'vg-price'));
        row.append(copy);
        if(group!=='past'){
          const links=element('div','','vg-rsvp');
          if(p.apply_url && p.status!=='closed' && group!=='running'){
            const a=element('a',local(group==='open'?'신청하기 (한국어)':'예약 확인 (한국어)',group==='open'?'予約（韓国語）':'受付状況（韓国語）',group==='open'?'Book (Korean)':'Check dates (Korean)'));
            a.href=p.apply_url;a.rel='noopener noreferrer';a.target='_blank';
            links.append(a);
          }
          if(p.late_join || group==='open'){
            const dm=element('a',local('추가 참여 문의','追加参加の相談','Ask to join'));
            dm.href='https://www.instagram.com/gaeddirang0bbang/';dm.rel='noopener noreferrer';dm.target='_blank';
            links.append(dm);
          }
          row.append(links);
        }
        rows.append(row);
      }
      block.append(rows);list.append(block);
    }
  }
  render();
  window.addEventListener('pageshow',event=>{if(event.persisted)render();});
  document.querySelectorAll('.vg-lang a').forEach(link=>{
    link.addEventListener('click',()=>{
      const hash = { '#program':'#programs', '#library':'#books', '#authors':'#people' }[location.hash] || location.hash;
      link.hash = ['#programs','#visit','#books','#people','#writing'].includes(hash)?hash:'';
    });
  });
})();
