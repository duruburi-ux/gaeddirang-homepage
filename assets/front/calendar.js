// Sessions are Seoul wall-clock dates. Use UTC only for civil date arithmetic
// so visitors in other time zones see the same day of the week.
const gdCalendar = (() => {
  let selected = '';
  const dateOf = iso => new Date(iso + 'T00:00:00Z');
  const isoOf = date => date.toISOString().slice(0, 10);
  const format = (date, options) => date.toLocaleDateString(
    ['ko-KR', 'ja-JP', 'en-GB'][lang], {timeZone: 'UTC', ...options}
  );
  const escape = value => String(value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
  function closure(day) {
    if (day === '2026-12-17' || day === '2026-12-18')
      return l('책공방 임시 휴무', '書店は臨時休業', 'Bookshop temporarily closed');
    if (dateOf(day).getUTCDay() === 1)
      return l('책공방 정기 휴무', '書店は定休日', 'Bookshop closed on Mondays');
    return '';
  }
  function sessions() {
    const days = new Map();
    catalog.events.forEach((event, index) => {
      (event.sessions || []).forEach((session, i) => {
        if (!days.has(session.date)) days.set(session.date, []);
        days.get(session.date).push({event, index, session, number: i + 1});
      });
    });
    for (const shows of days.values()) {
      shows.sort((a,b) => a.session.start.localeCompare(b.session.start));
    }
    return days;
  }
  function slot({event, index, session, number}) {
    const time = [session.start, session.end].filter(Boolean).join('–');
    // The walk offers a choice of dates, unlike a multi-session writing group.
    const total = event.sessions.length;
    const sequence = event.feeBasis === 'full_series' && total > 1
      ? l(number + '회차', '第' + number + '回', 'Session ' + number) : '';
    const facts = [sequence, time, txt(session.place), sessionTiming(session)].filter(Boolean).join(' · ');
    return buttons('event' + index,
      '<span><strong>' + escape(txt(event.title)) + '</strong><small>' + escape(facts) +
      '</small></span><i aria-hidden="true">›</i>', 'cal-session');
  }
  function render() {
    const today = seoulDay();
    if (!selected) selected = today;
    const month = selected.slice(0, 7);
    const first = dateOf(month + '-01');
    const last = new Date(first);
    last.setUTCMonth(first.getUTCMonth() + 1, 0);
    const count = last.getUTCDate();
    const weekdays = l(['일','월','화','수','목','금','토'],
      ['日','月','火','水','木','金','土'], ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']);
    const entries = sessions();
    const cells = [];
    for (let i = 0; i < first.getUTCDay(); i++) cells.push('<td></td>');
    for (let d = 1; d <= count; d++) {
      const day = month + '-' + String(d).padStart(2, '0');
      const closed = closure(day);
      const shows = entries.get(day) || [];
      const label = [format(dateOf(day), {dateStyle:'full'}), closed,
        ...shows.map(s => s.session.start + ' ' + txt(s.event.title))].filter(Boolean).join(', ');
      cells.push(`<td><button type="button" data-act="cal:${day}"
        class="cal-day${closed ? ' cal-off' : ''}" aria-label="${escape(label)}"
        aria-pressed="${day === selected}" aria-controls="cal-agenda"
        ${day === today ? 'aria-current="date"' : ''} tabindex="${day === selected ? 0 : -1}">
        <span>${d}</span><span class="cal-marks" aria-hidden="true">${closed ? '<i class="cal-dash"></i>' : ''}${'<i class="cal-dot"></i>'.repeat(Math.min(3, shows.length))}</span>
      </button></td>`);
    }
    while (cells.length % 7) cells.push('<td></td>');
    const weeks = [];
    for (let i = 0; i < cells.length; i += 7) weeks.push('<tr>' + cells.slice(i, i+7).join('') + '</tr>');
    const shows = entries.get(selected) || [];
    const closed = closure(selected);
    const fullDate = format(dateOf(selected), {month:'long',day:'numeric',weekday:'short'});
    return `<section class="cal-panel" aria-labelledby="cal-month">
      <div class="cal-controls">
        ${buttons('cal:prev','‹','cal-turn',l('이전 달','前の月','Previous month'))}
        <h3 id="cal-month" aria-live="polite">${format(first, {year:'numeric', month:'long'})}</h3>
        ${buttons('cal:next','›','cal-turn',l('다음 달','次の月','Next month'))}
      </div>
      <table class="cal-month" aria-labelledby="cal-month">
        <thead><tr>${weekdays.map(v=>'<th scope="col">'+v+'</th>').join('')}</tr></thead>
        <tbody>${weeks.join('')}</tbody>
      </table>
      <div class="cal-key">
        ${buttons('cal:today',l('오늘','今日','Today'),'cal-today')}
        <span><i class="cal-dot" aria-hidden="true"></i>${l('모임','集まり','Event')}</span>
        <span><i class="cal-dash" aria-hidden="true"></i>${l('휴무','休業','Closed')}</span>
        <span>${l('한국 시간','韓国時間','KST')}</span>
      </div>
      <section id="cal-agenda" aria-live="polite" aria-atomic="true">
        <h4><time datetime="${selected}">${fullDate}</time>${closed ? '<span>'+closed+'</span>' : ''}</h4>
        ${shows.length ? shows.map(slot).join('') : '<p>' + l('등록된 모임이 없어요.', '予定されている集まりはありません。', 'No events listed.') + '</p>'}
      </section>
    </section>`;
  }

  function shiftMonth(day, amount) {
    const date = dateOf(day);
    date.setUTCMonth(date.getUTCMonth() + amount, 1);
    return isoOf(date);
  }
  function change(action, keyboard = false) {
    const today = seoulDay();
    if (action === 'cal:today') selected = today;
    else if (action === 'cal:prev' || action === 'cal:next') {
      const first = shiftMonth(selected || today, action === 'cal:prev' ? -1 : 1);
      const within = day => day.slice(0, 7) === first.slice(0, 7);
      selected = within(today) ? today : [...sessions().keys()].filter(within).sort()[0] || first;
    } else if (/^cal:\d{4}-\d\d-\d\d$/.test(action)) {
      selected = action.slice(4);
    } else return;

    // Maintain the grid's position as the focused date moves. On short screens
    // bring the new day's first item into view after a tap.
    const daySelected = action === 'cal:' + selected;
    const scroll = daySelected ? document.querySelector('#page .inside')?.scrollTop || 0 : 0;
    openView('calendar', {replace:true, focus:action, scroll});
    if (!daySelected) return;
    const area = document.querySelector('#page[data-mode="calendar"] .inside');
    if (!area) return;
    const target = area.querySelector(keyboard ? '.cal-day[aria-pressed="true"]' : '#cal-agenda > :nth-child(2)');
    if (!target) return;
    const box = target.getBoundingClientRect(), bounds = area.getBoundingClientRect();
    const controls = area.querySelector('.cal-controls');
    const top = getComputedStyle(controls).position === 'sticky'
      ? controls.getBoundingClientRect().bottom : bounds.top;
    if (box.bottom > bounds.bottom - 8) area.scrollTop += box.bottom - bounds.bottom + 8;
    else if (box.top < top + 8) area.scrollTop += box.top - top - 8;
  }
  document.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey ||
        !event.target.matches?.('#page[data-mode="calendar"] .cal-day')) return;
    const current = dateOf(selected);
    const dow = current.getUTCDay();
    const increments = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-7, ArrowDown:7, Home:-dow, End:6-dow};
    if (event.key === 'PageUp' || event.key === 'PageDown') {
      const step = event.key === 'PageUp' ? -1 : 1;
      const finalDay = dateOf(shiftMonth(selected, step + 1));
      finalDay.setUTCDate(0);
      current.setUTCMonth(current.getUTCMonth() + step, Math.min(current.getUTCDate(), finalDay.getUTCDate()));
    } else if (Number.isInteger(increments[event.key])) {
      current.setUTCDate(current.getUTCDate() + increments[event.key]);
    } else return;
    event.preventDefault();
    change('cal:' + isoOf(current), true);
  });
  return {render, change, selectedDay: () => selected};
})();

function calendarView() { return gdCalendar.render(); }
function onCalendar(action) { gdCalendar.change(action); }
