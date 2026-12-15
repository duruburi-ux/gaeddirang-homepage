// This handout uses only the selected catalogue entries and embedded covers.
async function downloadList(ids, button) {
  if (!Array.isArray(ids) || ids.length < 1 || ids.length > 16 ||
      ids.some(i => !Number.isInteger(i) || !catalog.books[i] || !covers[i]))
    throw new RangeError('Select between 1 and 16 catalogue entries.');

  // Keep the language and selection stable while a page is being encoded.
  const language = lang;
  const title = l('내 책갈피', '私のしおり', 'My bookmarks');
  const edition = l('개띠랑 책공방', '韓国・東灘', 'Dongtan, Korea');
  const items = ids.map(i => {
    const b = catalog.books[i];
    const kind = b.kind === 'card' ? l('카드', 'カード', 'Cards') : l('책', '本', 'Book');
    return {cover: covers[i], title: b.title, by: txt(b.by), genre: b.genre?.[language] || kind};
  });
  const doc = button?.ownerDocument || document;
  const logo = doc.querySelector('#front .brand img');
  const sans = language === 1
    ? '"Hiragino Sans", "Noto Sans CJK JP", "Yu Gothic", sans-serif'
    : '"Apple SD Gothic Neo", "Noto Sans CJK KR", "Malgun Gothic", sans-serif';
  const korean = '"Apple SD Gothic Neo", "Noto Sans CJK KR", "Malgun Gothic", sans-serif';
  const display = 'Pixel, ' + sans;
  await doc.fonts.ready;
  await doc.fonts.load('700 60px ' + display, title);
  if (logo) await logo.decode();

  async function loadCover(item) {
    if (!item.cover.startsWith('/assets/')) throw new Error('Expected an embedded cover.');
    const picture = new Image();
    picture.src = item.cover;
    await picture.decode();
    return picture;
  }

  const count = Math.ceil(items.length / 4);
  const pages = [];
  const width = 900, header = 192, footer = 169;
  const ink = '#40291c', leaf = '#205f48', amber = '#a55224', paper = '#fffbed';
  for (let n = 0; n < count; n++) {
    const group = items.slice(n * 4, n * 4 + 4);
    const pictures = await Promise.all(group.map(loadCover));
    const rows = group.length, solo = rows === 1;
    const rowHeight = [0, 788, 398, 344, 300][rows];
    const height = header + rows * rowHeight + footer;
    const canvas = doc.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', {alpha: false});
    if (!ctx) throw new Error('Canvas is unavailable.');
    ctx.imageSmoothingQuality = 'high';
    ctx.textBaseline = 'middle';

    function rect(x, y, w, h, color) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    }
    function text(value, x, y, font, color, align = 'left') {
      ctx.font = font;
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    }
    function contain(picture, cx, cy, w, h) {
      const scale = Math.min(w / picture.naturalWidth, h / picture.naturalHeight);
      const dw = picture.naturalWidth * scale, dh = picture.naturalHeight * scale;
      ctx.drawImage(picture, cx - dw / 2, cy - dh / 2, dw, dh);
    }
    // Prefer whole Korean or Latin words. Japanese can wrap between characters.
    function lines(value, font, limit) {
      ctx.font = font;
      const words = value.match(/[A-Za-z0-9가-힣]+[!?,.]*|\s+|./gu) || [];
      let line = '';
      const result = [];
      for (const word of words) {
        if (line && word.trim() && ctx.measureText(line + word).width > limit &&
            !/^[。、：！・]/.test(word)) {
          result.push(line.trim());
          line = '';
        }
        line += word;
      }
      if (line.trim()) result.push(line.trim());
      return result;
    }

    rect(0, 0, width, height, paper);
    if (logo) contain(logo, 149, 53, 190, 51);
    else text('Gaeddirang', 54, 52, '700 33px ' + sans, leaf);
    text(title, 52, 122, '700 60px ' + display, ink);
    rect(54, header - 2, 792, 2, '#c79758');

    // A ribbon-shaped folio with a tiny paw print.
    ctx.fillStyle = leaf;
    ctx.beginPath();
    ctx.moveTo(714, 0);
    ctx.lineTo(846, 0);
    ctx.lineTo(846, 158);
    ctx.lineTo(780, 133);
    ctx.lineTo(714, 158);
    ctx.fill();
    ctx.fillStyle = '#ffd785';
    for (const [x, y, r] of [[761, 43, 6], [773, 33, 6], [787, 33, 6], [799, 43, 6], [780, 53, 13]]) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
    }
    text((n + 1) + ' / ' + count, 780, 98, '700 27px ' + sans, paper, 'center');

    group.forEach((item, k) => {
      const y = header + k * rowHeight;
      if (k) rect(54, y - 1, 792, 2, '#e6d6b7');
      const coverWidth = solo ? 500 : Math.round(rowHeight * .69);
      const coverHeight = solo ? 466 : rowHeight - 62;
      ctx.save();
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 5;
      ctx.shadowColor = 'rgba(58,29,10,.19)';
      contain(pictures[k], solo ? 450 : 54 + coverWidth / 2,
        solo ? y + 274 : y + rowHeight / 2, coverWidth, coverHeight);
      ctx.restore();

      const x = solo ? 450 : 90 + coverWidth;
      const align = solo ? 'center' : 'left';
      const max = solo ? 780 : 845 - x;
      const number = String(n * 4 + k + 1).padStart(2, '0');
      const label = number + '   ·   ' + item.genre;
      // Use the original title, and the catalogue credit even for guest authors.
      let size = solo ? 49 : 42;
      let family, names, credits, leading, byFont, byLeading;
      do {
        family = '700 ' + size + 'px ' + korean;
        names = lines(item.title, family, max);
        leading = Math.round(size * 1.29);
        const small = Math.max(23, Math.min(30, Math.round(size * .7)));
        byFont = '400 ' + small + 'px ' + sans;
        // Break long credits between the writing and illustration roles.
        ctx.font = byFont;
        const roles = ctx.measureText(item.by).width > max - small
          ? item.by.split(/\s+[\/／·]\s+/) : [item.by];
        credits = roles.flatMap(role => lines(role, byFont, max - small));
        byLeading = Math.round(small * 1.32);
        if (58 + names.length * leading + credits.length * byLeading <= (solo ? 244 : rowHeight - 38)) break;
        size--;
      } while (size >= 32);
      const box = 58 + names.length * leading + credits.length * byLeading;
      let top = y + (solo ? 650 : rowHeight / 2) - box / 2;
      text(label, x, top + 14, '700 26px ' + sans, amber, align);
      top += 43;
      for (const line of names) {
        text(line, x, top + leading / 2, family, ink, align);
        top += leading;
      }
      top += 15;
      for (const line of credits) {
        text(line, x, top + byLeading / 2, byFont, '#64513f', align);
        top += byLeading;
      }
    });

    const baseline = height - footer;
    rect(0, baseline, width, footer, leaf);
    text('gaeddirang.com', 54, baseline + 53, '700 37px ' + sans, paper);
    text(edition, 846, baseline + 53, '700 26px ' + sans, '#ffe0a2', 'right');
    text('gaeddirang085@naver.com', 54, baseline + 111, '400 30px ' + sans, paper);
    text('@gaeddirangverse', 846, baseline + 111, '400 30px ' + sans, paper, 'right');

    const jpeg = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .91));
    canvas.width = canvas.height = 0;
    if (!jpeg || jpeg.type !== 'image/jpeg') throw new Error('JPEG export is unavailable.');
    pages.push({height, jpeg});
  }

  // One JPEG XObject per page. Offsets include binary bytes, not JS character counts.
  const parts = [], offsets = [0];
  let length = 0;
  function append(part) {
    const data = typeof part === 'string' ? new TextEncoder().encode(part) : part;
    parts.push(data);
    length += data.size ?? data.byteLength;
  }
  function object(...contents) {
    const id = offsets.length;
    offsets.push(length);
    append(id + ' 0 obj\n');
    contents.forEach(append);
    append('\nendobj\n');
  }
  append('%PDF-1.4\n%');
  append(Uint8Array.of(226, 227, 207, 211, 10));
  object('<< /Type /Catalog /Pages 2 0 R >>');
  const kids = pages.map((_, i) => (3 + i * 3) + ' 0 R').join(' ');
  object('<< /Type /Pages /Count ' + count + ' /Kids [' + kids + '] >>');
  pages.forEach(({height, jpeg}, n) => {
    const page = 3 + n * 3;
    const w = width / 2, h = height / 2;
    object('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + w + ' ' + h + '] ' +
      '/Resources << /XObject << /Cover ' + (page + 1) + ' 0 R >> >> /Contents ' + (page + 2) + ' 0 R >>');
    object('<< /Type /XObject /Subtype /Image /Width ' + width + ' /Height ' + height +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpeg.size +
      ' >>\nstream\n', jpeg, '\nendstream');
    const paint = 'q ' + w + ' 0 0 ' + h + ' 0 0 cm /Cover Do Q\n';
    object('<< /Length ' + paint.length + ' >>\nstream\n' + paint + 'endstream');
  });
  const xref = length;
  append('xref\n0 ' + offsets.length + '\n0000000000 65535 f \n');
  offsets.slice(1).forEach(pos => append(String(pos).padStart(10, '0') + ' 00000 n \n'));
  append('trailer\n<< /Size ' + offsets.length + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');

  const url = URL.createObjectURL(new Blob(parts, {type: 'application/pdf'}));
  const link = doc.createElement('a');
  link.href = url;
  link.download = 'Gaeddirang-' + title.replace(/ /g, '-') + '.pdf';
  link.hidden = true;
  doc.body.append(link);
  try { link.click(); }
  finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
}
