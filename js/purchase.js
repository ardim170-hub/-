/* 구매·지출 정리
 * - 한 번 산 것 = 기록 하나: 구매일·구매처·구매자·사업·용도 + 품목(이름·옵션·수량·단가·금액) + 배송비·할인·결제금액 + 사진(장바구니·영수증·물품)
 * - 장바구니 캡처·거래명세표 사진을 올리고 'AI로 채우기'를 누르면 품목·가격·구매처를 읽어 채운다 (AI 키가 없으면 직접 입력)
 * - 달마다 총액·구매자별·구매처별 합계를 보고, 'PDF 내려받기'로 정산용 문서(요약 + 건마다 품목표·사진·서명칸)를 만든다 */
window.PU = (() => {
  const e = s => U.esc(s);
  const won = n => (Math.round(+n || 0)).toLocaleString('ko-KR');
  const ym = d => String(d || '').slice(0, 7);
  const PHOTO_KINDS = [['cart', '장바구니'], ['receipt', '영수증·명세표'], ['item', '물품 사진']];
  const ui = { month: U.today().slice(0, 7), prog: '', buyer: '', edit: null, draft: null, busy: '' };

  const progs = () => D.PROGRAMS.map(p => p.key);
  const progLabel = k => (k ? D.progLabel(k) : '미지정');
  const itemSum = items => (items || []).reduce((t, x) => t + (+x.amount || 0), 0);
  const totalOf = p => (p.total ? +p.total : itemSum(p.items) + (+p.shipping || 0) - (+p.discount || 0));
  const list = () => (S.get().purchases || []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || '').localeCompare(a.createdAt || ''));
  const monthList = () => list().filter(p => ym(p.date) === ui.month && (!ui.prog || p.prog === ui.prog) && (!ui.buyer || p.buyer === ui.buyer));
  const myProg = () => { const me = (S.staff() || []).find(x => x.name === S.me()); return (me && me.program) || ''; };
  const groupSum = (rows, key) => { const m = new Map(); rows.forEach(p => { const k = p[key] || '미지정'; const o = m.get(k) || { n: 0, sum: 0 }; o.n++; o.sum += totalOf(p); m.set(k, o); }); return [...m.entries()].sort((a, b) => b[1].sum - a[1].sum); };
  const addMonth = (m, d) => { const [y, mo] = m.split('-').map(Number); const t = new Date(y, mo - 1 + d, 1); return `${t.getFullYear()}-${U.pad(t.getMonth() + 1)}`; };
  const monthKo = m => `${m.slice(0, 4)}년 ${+m.slice(5, 7)}월`;

  /* ---------- 목록 화면 ---------- */
  function page() {
    if (ui.edit) return editor();
    const rows = monthList(), sum = rows.reduce((t, p) => t + totalOf(p), 0);
    const byBuyer = groupSum(rows, 'buyer'), byStore = groupSum(rows, 'store');
    const buyers = [...new Set(list().filter(p => ym(p.date) === ui.month).map(p => p.buyer).filter(Boolean))];
    const bar = (arr, title) => `<div class="pu-group"><h3>${title}</h3>${arr.length ? arr.map(([k, o]) => `<div class="pu-g-row"><span>${e(k)}</span><span class="sub num">${o.n}건</span><b class="num">${won(o.sum)}원</b><i style="--w:${sum ? Math.max(3, Math.round(o.sum / sum * 100)) : 0}%"></i></div>`).join('') : '<p class="sub">아직 없어요</p>'}</div>`;
    return `<div class="pu">
      <div class="page-head"><div><h1 class="page-title">구매·지출 정리</h1><div class="page-desc">장바구니 캡처나 영수증 사진을 올리면 품목·가격·구매처를 정리하고, 달마다 PDF로 내려받아요.</div></div>
        <div class="inline"><button class="btn" type="button" data-pu="pdf" ${rows.length ? '' : 'disabled'}>${V.I.file}PDF 내려받기</button><button class="btn btn-primary" type="button" data-pu="new">+ 구매 기록</button></div></div>
      <div class="pu-bar">
        <div class="pu-month"><button class="icon-btn" type="button" data-pu="m-prev" aria-label="이전 달">${V.I.back}</button><b class="num">${monthKo(ui.month)}</b><button class="icon-btn pu-next" type="button" data-pu="m-next" aria-label="다음 달">${V.I.back}</button></div>
        <div class="chips"><button class="chip ${!ui.prog ? 'on' : ''}" type="button" data-pu="prog" data-v="">전체 사업</button>${progs().map(k => `<button class="chip ${ui.prog === k ? 'on' : ''}" type="button" data-pu="prog" data-v="${e(k)}">${e(progLabel(k))}</button>`).join('')}</div>
        ${buyers.length > 1 ? `<select class="select sm" data-pu-chg="buyer" aria-label="구매자"><option value="">구매자 전체</option>${buyers.map(b => `<option ${ui.buyer === b ? 'selected' : ''}>${e(b)}</option>`).join('')}</select>` : ''}
      </div>
      <div class="pu-sum">
        <div class="pu-total panel"><small>${monthKo(ui.month)} 쓴 돈</small><b class="num">${won(sum)}<span>원</span></b><span class="sub">${rows.length}건 · 품목 ${rows.reduce((t, p) => t + (p.items || []).length, 0)}개</span></div>
        <div class="panel pu-groups">${bar(byBuyer, '구매자별')}${bar(byStore, '구매처별')}</div>
      </div>
      <section class="panel pu-list">
        ${rows.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>구매일</th><th>구매처</th><th>품목</th><th>구매자</th><th>사업</th><th class="r">결제금액</th><th>사진</th></tr></thead><tbody>
          ${rows.map(p => `<tr class="pu-row" data-pu="open" data-id="${e(p.id)}"><td class="num nowrap">${e(U.md ? U.md(p.date) : p.date)}</td><td><b>${e(p.store || '')}</b></td><td class="pu-items-cell">${e(((p.items || [])[0] || {}).name || p.purpose || '')}${(p.items || []).length > 1 ? ` <span class="sub">외 ${(p.items || []).length - 1}개</span>` : ''}</td><td class="nowrap">${e(p.buyer || '')}</td><td class="nowrap sub">${e(progLabel(p.prog))}</td><td class="r num nowrap"><b>${won(totalOf(p))}</b></td><td class="sub num">${(p.photos || []).length || ''}</td></tr>`).join('')}
        </tbody></table></div>` : `<div class="empty"><strong>${monthKo(ui.month)}에 기록한 구매가 없어요</strong>장바구니 캡처나 거래명세표 사진만 있으면 돼요.<div><button class="btn btn-primary" type="button" data-pu="new">+ 구매 기록</button></div></div>`}
      </section></div>`;
  }

  /* ---------- 기록하기·고치기 ---------- */
  const blankItem = () => ({ name: '', option: '', qty: 1, unit: 0, amount: 0 });
  function startEdit(id) {
    const p = id ? S.find('pur', id) : null;
    ui.draft = p ? JSON.parse(JSON.stringify(p)) : { id: '', date: U.today(), store: '', buyer: S.me() || '', prog: ui.prog || myProg(), purpose: '', items: [blankItem()], shipping: 0, discount: 0, total: 0, pay: '', orderNo: '', memo: '', photos: [] };
    if (!ui.draft.items || !ui.draft.items.length) ui.draft.items = [blankItem()];
    ui.draft.photos = ui.draft.photos || [];
    ui.edit = id || 'new';
  }
  function editor() {
    const d = ui.draft, staff = S.staff() || [];
    const ai = window.AI && AI.available();
    const thumbs = d.photos.map((ph, i) => { const src = ph.d || S.img(ph.id); return `<figure class="pu-ph"><div class="pu-ph-img">${src ? `<img src="${src}" alt="${e(PHOTO_KINDS.find(k => k[0] === ph.kind)?.[1] || '사진')}">` : '<span class="skel"></span>'}</div>
      <figcaption><select class="select sm" data-pu-chg="ph-kind" data-i="${i}" aria-label="사진 종류">${PHOTO_KINDS.map(([k, l]) => `<option value="${k}" ${ph.kind === k ? 'selected' : ''}>${l}</option>`).join('')}</select><button class="icon-btn" type="button" data-pu="ph-del" data-i="${i}" aria-label="사진 빼기">${V.I.close}</button></figcaption></figure>`; }).join('');
    return `<div class="pu pu-edit">
      <div class="page-head"><div><h1 class="page-title">${ui.edit === 'new' ? '구매 기록하기' : '구매 기록 고치기'}</h1><div class="page-desc">사진부터 올리면 ${ai ? 'AI가 품목·가격을 읽어 채워요. 채운 뒤 맞는지 확인해 주세요.' : '아래 칸에 품목과 가격을 적어 주세요. (AI 키를 넣으면 사진에서 자동으로 읽어요)'}</div></div>
        <div class="inline"><button class="btn" type="button" data-pu="cancel">취소</button><button class="btn btn-primary" type="button" data-pu="save">저장</button></div></div>
      <section class="panel panel-pad pu-photos">
        <div class="pu-sec-h"><h2 class="section-title">사진 <span class="sub">장바구니 캡처 · 거래명세표·영수증 · 물품 사진</span></h2>
          <div class="inline"><label class="btn">${V.I.camera}사진 올리기<input type="file" accept="image/*" multiple hidden data-pu-file="1"></label>${ai ? `<button class="btn btn-primary" type="button" data-pu="ai" ${d.photos.length && !ui.busy ? '' : 'disabled'}>${ui.busy === 'ai' ? 'AI가 읽는 중…' : 'AI로 채우기'}</button>` : ''}</div></div>
        ${d.photos.length ? `<div class="pu-ph-grid">${thumbs}</div>` : '<p class="sub" style="margin:0">아직 사진이 없어요. 휴대폰에서는 바로 찍을 수도 있어요.</p>'}
      </section>
      <section class="panel panel-pad">
        <h2 class="section-title">구매 정보</h2>
        <div class="pu-form">
          <label><span>구매일</span><input class="input" type="date" data-pu-f="date" value="${e(d.date)}"></label>
          <label><span>구매처</span><input class="input" data-pu-f="store" value="${e(d.store)}" placeholder="예: 쿠팡, 다이소 향남점" list="puStores"></label>
          <label><span>구매자</span><input class="input" data-pu-f="buyer" value="${e(d.buyer)}" list="puBuyers" placeholder="이름"></label>
          <label><span>사업(소속)</span><select class="select" data-pu-f="prog"><option value="">미지정</option>${progs().map(k => `<option value="${e(k)}" ${d.prog === k ? 'selected' : ''}>${e(progLabel(k))}</option>`).join('')}</select></label>
          <label class="wide"><span>용도</span><input class="input" data-pu-f="purpose" value="${e(d.purpose)}" placeholder="예: 직업훈련 교구, 프로그램 다과"></label>
          <label><span>결제수단</span><input class="input" data-pu-f="pay" value="${e(d.pay)}" placeholder="예: 법인카드(0921)"></label>
          <label><span>주문번호</span><input class="input" data-pu-f="orderNo" value="${e(d.orderNo)}" placeholder="선택"></label>
        </div>
        <datalist id="puBuyers">${staff.map(s => `<option value="${e(s.name)}">`).join('')}</datalist>
        <datalist id="puStores">${[...new Set(list().map(p => p.store).filter(Boolean))].map(s => `<option value="${e(s)}">`).join('')}</datalist>
      </section>
      <section class="panel panel-pad">
        <div class="pu-sec-h"><h2 class="section-title">품목</h2><button class="btn btn-sm" type="button" data-pu="item-add">+ 품목 추가</button></div>
        <div class="table-wrap"><table class="tbl pu-items"><thead><tr><th>품명</th><th>옵션·규격</th><th class="r">수량</th><th class="r">단가</th><th class="r">금액</th><th></th></tr></thead><tbody>
          ${d.items.map((it, i) => `<tr><td><input class="input sm" data-pu-it="name" data-i="${i}" value="${e(it.name)}" placeholder="품명"></td><td><input class="input sm" data-pu-it="option" data-i="${i}" value="${e(it.option)}" placeholder="색·크기·개수"></td><td class="r"><input class="input sm num" type="number" min="0" data-pu-it="qty" data-i="${i}" value="${e(it.qty)}"></td><td class="r"><input class="input sm num" type="number" min="0" data-pu-it="unit" data-i="${i}" value="${e(it.unit)}"></td><td class="r"><input class="input sm num" type="number" min="0" data-pu-it="amount" data-i="${i}" value="${e(it.amount)}"></td><td><button class="icon-btn" type="button" data-pu="item-del" data-i="${i}" aria-label="품목 빼기">${V.I.close}</button></td></tr>`).join('')}
        </tbody></table></div>
        <div class="pu-totals">
          <div><span>품목 합계</span><b class="num" id="puItemSum">${won(itemSum(d.items))}원</b></div>
          <label><span>배송비</span><input class="input sm num" type="number" min="0" data-pu-f="shipping" value="${e(d.shipping || 0)}"></label>
          <label><span>할인</span><input class="input sm num" type="number" min="0" data-pu-f="discount" value="${e(d.discount || 0)}"></label>
          <div class="pu-pay"><span>결제금액</span><b class="num" id="puTotal">${won(itemSum(d.items) + (+d.shipping || 0) - (+d.discount || 0))}원</b></div>
        </div>
        <label class="pu-memo"><span>메모</span><textarea class="textarea" rows="2" data-pu-f="memo" placeholder="정산할 때 필요한 설명 (선택)">${e(d.memo)}</textarea></label>
      </section>
      ${ui.edit !== 'new' ? '<div class="pu-danger"><button class="btn btn-ghost req-block" type="button" data-pu="del">이 기록 지우기</button></div>' : ''}
    </div>`;
  }
  const refreshTotals = () => { const d = ui.draft, a = document.getElementById('puItemSum'), b = document.getElementById('puTotal'); if (a) a.textContent = won(itemSum(d.items)) + '원'; if (b) b.textContent = won(itemSum(d.items) + (+d.shipping || 0) - (+d.discount || 0)) + '원'; };

  /* ---------- 사진 → AI로 채우기 ---------- */
  async function aiFill() {
    const d = ui.draft;
    const imgs = d.photos.filter(p => p.kind !== 'item').length ? d.photos.filter(p => p.kind !== 'item') : d.photos;
    const blocks = [];
    for (const ph of imgs.slice(0, 6)) {
      const src = ph.d || (await S.imgAsync(ph.id));
      const m = String(src || '').match(/^data:([^;]+);base64,(.*)$/);
      if (m) blocks.push({ type: 'image', source: { type: 'base64', media_type: m[1], data: m[2] } });
    }
    if (!blocks.length) throw new Error('읽을 사진이 없어요.');
    blocks.push({ type: 'text', text: '복지관 직원이 업무용 물품을 산 장바구니 캡처·영수증·거래명세표 사진이에요. 실제로 산 품목만 정리해 주세요.\n'
      + 'JSON 하나로만 답하세요: {"store":"구매처(쇼핑몰·가게 이름)","date":"YYYY-MM-DD 또는 빈 값","orderNo":"주문번호 또는 빈 값","items":[{"name":"품명(짧게)","option":"옵션·규격","qty":수량,"unit":1개 가격,"amount":그 줄 합계}],"shipping":배송비,"discount":할인합계,"total":최종 결제금액}\n'
      + '가격은 원 단위 숫자만(쉼표 없이). 할인 전 정가가 아니라 실제 판매가를 쓰세요. 사진에 없는 값은 0이나 빈 문자열로 두고 짐작하지 마세요. 같은 상품이 여러 사진에 나오면 한 번만 쓰세요.' });
    const msg = await AI.run({ max_tokens: 3000, messages: [{ role: 'user', content: blocks }] });
    let t = String(AI.textOf(msg) || '').replace(/```(?:json)?/gi, '').trim();
    const a = t.indexOf('{'), b = t.lastIndexOf('}');
    const j = JSON.parse(t.slice(a, b + 1));
    const num = v => Math.max(0, Math.round(+String(v || 0).replace(/[^0-9.-]/g, '') || 0));
    const items = (j.items || []).map(x => { const qty = num(x.qty) || 1, unit = num(x.unit), amount = num(x.amount) || unit * qty; return { name: String(x.name || '').trim(), option: String(x.option || '').trim(), qty, unit: unit || (qty ? Math.round(amount / qty) : 0), amount }; }).filter(x => x.name);
    if (!items.length) throw new Error('사진에서 품목을 찾지 못했어요. 직접 적어 주세요.');
    d.items = items;
    if (j.store && !d.store) d.store = String(j.store).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(j.date || '') && (ui.edit !== 'new' ? false : true)) d.date = j.date;
    if (j.orderNo && !d.orderNo) d.orderNo = String(j.orderNo);
    d.shipping = num(j.shipping); d.discount = num(j.discount);
    const calc = itemSum(items) + d.shipping - d.discount;
    return { n: items.length, total: num(j.total), calc };
  }

  /* ---------- 저장 ---------- */
  async function save() {
    const d = ui.draft;
    d.items = d.items.filter(x => (x.name || '').trim() || +x.amount);
    if (!d.items.length && !d.photos.length) throw new Error('품목이나 사진을 하나 이상 넣어 주세요.');
    if (!d.store.trim()) throw new Error('구매처를 적어 주세요.');
    // 새 사진은 서버 사진 보관함으로 (기록에는 이름만 남긴다)
    for (const ph of d.photos) if (ph.d) {
      if (S.REMOTE) { await S.putImg(ph.id, ph.d); delete ph.d; }
    }
    const before = d.id ? S.find('pur', d.id) : null;
    if (before) (before.photos || []).forEach(o => { if (!d.photos.some(p => p.id === o.id)) S.delImg(o.id); });
    const rec = { ...d, store: d.store.trim(), buyer: d.buyer.trim(), total: itemSum(d.items) + (+d.shipping || 0) - (+d.discount || 0), staff: d.staff || S.me() || '', updatedAt: U.today() };
    if (!rec.id) { rec.id = U.uid('P'); rec.createdAt = U.today(); }
    S.upsert('pur', rec);
    ui.month = ym(rec.date) || ui.month;
    ui.edit = null; ui.draft = null;
  }

  /* ---------- PDF: 정산용 문서 ---------- */
  function loadHtml2pdf() {
    if (window.html2pdf) return Promise.resolve();
    return new Promise((res, rej) => {
      const fail = () => rej(new Error('PDF 도구를 받지 못했어요. 인터넷 연결을 확인해 주세요.'));
      const t = setTimeout(fail, 30000);
      const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
      s.onload = () => { clearTimeout(t); if (window.html2pdf) res(); else fail(); }; s.onerror = () => { clearTimeout(t); fail(); };
      document.head.appendChild(s);
    });
  }
  async function docHtml(rows, title) {
    const sum = rows.reduce((t, p) => t + totalOf(p), 0);
    const grp = (arr, h) => `<table class="pd-t"><thead><tr><th>${h}</th><th class="r">건수</th><th class="r">금액</th></tr></thead><tbody>${arr.map(([k, o]) => `<tr><td>${e(k)}</td><td class="r">${o.n}</td><td class="r">${won(o.sum)}원</td></tr>`).join('')}</tbody></table>`;
    const pics = {};
    for (const p of rows) for (const ph of p.photos || []) pics[ph.id] = ph.d || (await S.imgAsync(ph.id));
    const cover = `<section class="pd-page">
      <header class="pd-head"><div><small>${e(S.get().settings.orgName || '')}</small><h1>${e(title)}</h1></div><div class="pd-made">만든 날 ${e(U.today())}</div></header>
      <div class="pd-kpis"><div><small>결제금액 합계</small><b>${won(sum)}원</b></div><div><small>구매 건수</small><b>${rows.length}건</b></div><div><small>품목 수</small><b>${rows.reduce((t, p) => t + (p.items || []).length, 0)}개</b></div></div>
      <div class="pd-2">${grp(groupSum(rows, 'buyer'), '구매자')}${grp(groupSum(rows, 'store'), '구매처')}</div>
      <h2>구매 목록</h2>
      <table class="pd-t"><thead><tr><th>번호</th><th>구매일</th><th>구매처</th><th>품목</th><th>구매자</th><th class="r">결제금액</th></tr></thead><tbody>
        ${rows.map((p, i) => `<tr><td>${i + 1}</td><td>${e(p.date)}</td><td>${e(p.store)}</td><td>${e(((p.items || [])[0] || {}).name || p.purpose || '')}${(p.items || []).length > 1 ? ` 외 ${(p.items || []).length - 1}개` : ''}</td><td>${e(p.buyer)}</td><td class="r">${won(totalOf(p))}원</td></tr>`).join('')}
        <tr class="pd-sum"><td colspan="5">합계</td><td class="r">${won(sum)}원</td></tr></tbody></table>
    </section>`;
    const each = rows.map((p, i) => {
      const ph = (p.photos || []).filter(x => pics[x.id]);
      return `<section class="pd-page">
        <header class="pd-head"><div><small>${i + 1} / ${rows.length}</small><h1>${e(p.store)} <span>${e(p.date)}</span></h1></div><div class="pd-made">${won(totalOf(p))}원</div></header>
        <table class="pd-info"><tr><th>구매일</th><td>${e(p.date)}</td><th>구매처</th><td>${e(p.store)}</td></tr><tr><th>구매자</th><td>${e(p.buyer)}</td><th>사업</th><td>${e(progLabel(p.prog))}</td></tr><tr><th>용도</th><td>${e(p.purpose || '')}</td><th>결제수단</th><td>${e(p.pay || '')}</td></tr>${p.orderNo ? `<tr><th>주문번호</th><td colspan="3">${e(p.orderNo)}</td></tr>` : ''}</table>
        <table class="pd-t"><thead><tr><th>번호</th><th>품명</th><th>옵션·규격</th><th class="r">수량</th><th class="r">단가</th><th class="r">금액</th></tr></thead><tbody>
          ${(p.items || []).map((it, k) => `<tr><td>${k + 1}</td><td>${e(it.name)}</td><td>${e(it.option || '')}</td><td class="r">${e(it.qty)}</td><td class="r">${won(it.unit)}</td><td class="r">${won(it.amount)}</td></tr>`).join('')}
          <tr><td colspan="5" class="r">품목 합계</td><td class="r">${won(itemSum(p.items))}</td></tr>
          ${+p.shipping ? `<tr><td colspan="5" class="r">배송비</td><td class="r">${won(p.shipping)}</td></tr>` : ''}
          ${+p.discount ? `<tr><td colspan="5" class="r">할인</td><td class="r">-${won(p.discount)}</td></tr>` : ''}
          <tr class="pd-sum"><td colspan="5" class="r">결제금액</td><td class="r">${won(totalOf(p))}원</td></tr></tbody></table>
        ${p.memo ? `<p class="pd-memo">${e(p.memo)}</p>` : ''}
        ${ph.length ? `<div class="pd-pics">${ph.map(x => `<figure><img src="${pics[x.id]}"><figcaption>${e(PHOTO_KINDS.find(k => k[0] === x.kind)?.[1] || '사진')}</figcaption></figure>`).join('')}</div>` : ''}
        <div class="pd-sign"><span>구매자 확인</span><b>${e(p.buyer || '')}</b><i>(서명)</i></div>
      </section>`;
    }).join('');
    return cover + each;
  }
  const PDF_CSS = `.pdf-doc{width:190mm;font-family:Pretendard,'Malgun Gothic','Apple SD Gothic Neo',sans-serif;color:#1F2937;font-size:10.5pt;line-height:1.45;background:#fff}
    .pd-page{padding:0 0 6mm;page-break-after:always}.pd-page:last-child{page-break-after:auto}
    .pd-head{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #1F2937;padding-bottom:3mm;margin-bottom:5mm}
    .pd-head small{color:#6B7280;font-size:9pt}.pd-head h1{margin:1mm 0 0;font-size:17pt;font-weight:700}.pd-head h1 span{font-size:11pt;color:#6B7280;font-weight:500;margin-left:2mm}.pd-made{color:#374151;font-size:12pt;font-weight:700}
    .pd-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-bottom:5mm}.pd-kpis div{border:1px solid #D1D5DB;border-radius:2mm;padding:3mm 4mm}.pd-kpis small{display:block;color:#6B7280;font-size:9pt}.pd-kpis b{font-size:15pt}
    .pd-2{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-bottom:4mm}
    h2{font-size:12pt;margin:4mm 0 2mm}
    .pd-t{width:100%;border-collapse:collapse;margin-bottom:4mm;font-size:9.5pt}.pd-t th,.pd-t td{border:1px solid #D1D5DB;padding:1.6mm 2mm;text-align:left;vertical-align:top}.pd-t th{background:#F3F4F6;font-weight:600}.pd-t .r{text-align:right;white-space:nowrap}.pd-sum td{font-weight:700;background:#F9FAFB}
    .pd-info{width:100%;border-collapse:collapse;margin-bottom:4mm;font-size:9.5pt}.pd-info th{width:22mm;background:#F3F4F6;text-align:left;font-weight:600}.pd-info th,.pd-info td{border:1px solid #D1D5DB;padding:1.6mm 2mm}
    .pd-memo{border-left:3px solid #9CA3AF;padding:1mm 3mm;color:#374151;margin:0 0 4mm}
    .pd-pics{display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin-bottom:4mm}.pd-pics figure{margin:0;border:1px solid #E5E7EB;border-radius:2mm;padding:2mm;page-break-inside:avoid}.pd-pics img{width:100%;max-height:95mm;object-fit:contain;display:block}.pd-pics figcaption{text-align:center;color:#6B7280;font-size:8.5pt;margin-top:1mm}
    .pd-sign{display:flex;justify-content:flex-end;align-items:center;gap:4mm;margin-top:6mm;font-size:11pt}.pd-sign b{min-width:30mm;border-bottom:1px solid #1F2937;text-align:center;padding:0 3mm 1mm}.pd-sign i{color:#6B7280;font-style:normal;font-size:9pt}`;
  async function makePdf(rows, title, fileName) {
    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:-10000px;top:0;background:#fff;';
    box.innerHTML = `<style>${PDF_CSS}</style><div class="pdf-doc">${await docHtml(rows, title)}</div>`;
    document.body.appendChild(box);
    try {
      await loadHtml2pdf();
      await window.html2pdf().set({ margin: [10, 10, 12, 10], filename: fileName, image: { type: 'jpeg', quality: 0.92 }, html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' }, jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }, pagebreak: { mode: ['css', 'legacy'] } }).from(box.querySelector('.pdf-doc')).save();
    } finally { box.remove(); }
  }

  /* ---------- 화면 연결 ---------- */
  function bind(render, toast, confirmBox) {
    const root = document.querySelector('#view .pu');
    if (!root) return;
    root.addEventListener('click', async ev => {
      const b = ev.target.closest('[data-pu]'); if (!b || b.disabled) return;
      const k = b.dataset.pu, d = ui.draft;
      if (k === 'm-prev' || k === 'm-next') { ui.month = addMonth(ui.month, k === 'm-prev' ? -1 : 1); render(); }
      else if (k === 'prog') { ui.prog = b.dataset.v; render(); }
      else if (k === 'new') { if (!S.can || S.level('purchase') >= 2) { startEdit(''); render(); } else toast('구매·지출 등록 권한이 없어요.', 'error'); }
      else if (k === 'open') { startEdit(b.dataset.id); render(); }
      else if (k === 'cancel') { ui.edit = null; ui.draft = null; render(); }
      else if (k === 'item-add') { d.items.push(blankItem()); render(); }
      else if (k === 'item-del') { d.items.splice(+b.dataset.i, 1); if (!d.items.length) d.items.push(blankItem()); render(); }
      else if (k === 'ph-del') { d.photos.splice(+b.dataset.i, 1); render(); }
      else if (k === 'ai') {
        ui.busy = 'ai'; render();
        try { const r = await aiFill(); toast(`품목 ${r.n}개를 채웠어요.${r.total && Math.abs(r.total - r.calc) > 10 ? ` 사진의 결제금액(${won(r.total)}원)과 계산한 금액(${won(r.calc)}원)이 달라요. 배송비·할인을 확인해 주세요.` : ' 맞는지 확인해 주세요.'}`); }
        catch (err) { toast('AI로 읽지 못했어요: ' + (err.message || err), 'error'); }
        ui.busy = ''; render();
      } else if (k === 'save') {
        b.disabled = true; b.textContent = '저장 중…';
        try { await save(); toast('구매 기록을 저장했어요.'); render(); }
        catch (err) { b.disabled = false; b.textContent = '저장'; toast(err.message || String(err), 'error'); }
      } else if (k === 'del') {
        if (!(await confirmBox('이 구매 기록을 지울까요?', `${d.store} ${d.date} · ${won(totalOf(d))}원. 사진도 함께 지워요.`, '지우기'))) return;
        (d.photos || []).forEach(p => S.delImg(p.id));
        S.remove('pur', d.id); ui.edit = null; ui.draft = null; toast('지웠어요.'); render();
      } else if (k === 'pdf') {
        const rows = monthList().slice().reverse();
        b.disabled = true; const t = b.innerHTML; b.textContent = 'PDF 만드는 중…';
        const title = `${monthKo(ui.month)} 구매·지출 정리${ui.prog ? ' · ' + progLabel(ui.prog) : ''}${ui.buyer ? ' · ' + ui.buyer : ''}`;
        try { await makePdf(rows, title, `${title.replace(/[·\s]+/g, '_')}.pdf`); toast('PDF를 내려받았어요.'); }
        catch (err) { toast('PDF를 만들지 못했어요: ' + (err.message || err), 'error'); }
        b.disabled = false; b.innerHTML = t;
      }
    });
    root.addEventListener('input', ev => {
      const t = ev.target, d = ui.draft; if (!d) return;
      if (t.dataset.puF) { d[t.dataset.puF] = ['shipping', 'discount'].includes(t.dataset.puF) ? +t.value || 0 : t.value; refreshTotals(); }
      if (t.dataset.puIt) {
        const it = d.items[+t.dataset.i], f = t.dataset.puIt;
        it[f] = ['qty', 'unit', 'amount'].includes(f) ? +t.value || 0 : t.value;
        if (f === 'qty' || f === 'unit') { it.amount = (+it.qty || 0) * (+it.unit || 0); const a = root.querySelector(`[data-pu-it="amount"][data-i="${t.dataset.i}"]`); if (a) a.value = it.amount; }
        refreshTotals();
      }
    });
    root.addEventListener('change', async ev => {
      const t = ev.target;
      if (t.dataset.puChg === 'buyer') { ui.buyer = t.value; render(); }
      if (t.dataset.puChg === 'ph-kind') { ui.draft.photos[+t.dataset.i].kind = t.value; }
      if (t.dataset.puFile) {
        const files = [...t.files]; t.value = '';
        for (const f of files) {
          try {
            const data = await F.resizeImage(f, 1600, .82);
            const kind = /장바구니|cart|캡처|screenshot|스크린샷/i.test(f.name) || ui.draft.photos.length === 0 ? 'cart' : 'item';
            ui.draft.photos.push({ id: 'pp_' + U.uid('I'), kind, d: data });
          } catch { toast(`${f.name}: 사진을 읽지 못했어요.`, 'error'); }
        }
        render();
      }
    });
  }
  return { page, bind, ui, totalOf };
})();
