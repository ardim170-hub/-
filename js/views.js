/* 화면 렌더링: 각 페이지와 상세 Drawer */
window.V = (() => {
  const e = U.esc;
  const I = {
    dash: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
    biz: '<svg viewBox="0 0 24 24"><path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16"/><path d="M15 9h4a1 1 0 0 1 1 1v11"/><path d="M8 8h3M8 12h3M8 16h3M3 21h18"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    card: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16.2c.7-1.5 1.9-2.2 3.2-2.2s2.5.7 3.2 2.2M14.5 10h4M14.5 13.5h3"/></svg>',
    net: '<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    data: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/></svg>',
    more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h3.5l1.5 4-2 1.3a11 11 0 0 0 6.7 6.7L16 14l4 1.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16v4z"/></svg>',
    perf: '<svg viewBox="0 0 24 24"><path d="M5 20V11M11 20V5M17 20v-7M3 20h18"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-3-7z"/><path d="M11 13l9-9"/></svg>',
    log: '<svg viewBox="0 0 24 24"><path d="M5 4h11l3 3v13H5z"/><path d="M8 10h8M8 14h8M8 18h5"/></svg>',
    trip: '<svg viewBox="0 0 24 24"><path d="M4 16l1.5-5h13L20 16v3H4z"/><path d="M6.5 11 8 6h8l1.5 5"/><circle cx="7.5" cy="16.5" r="1"/><circle cx="16.5" cy="16.5" r="1"/></svg>',
    camera: '<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    cart: '<svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6.2"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/></svg>',
    save: '<svg viewBox="0 0 24 24"><path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/></svg>',
    refresh: '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20v-4h-4"/></svg>',
    folder: '<svg viewBox="0 0 24 24"><path d="M3 6h6l2 2h10v11H3z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>',
    file: '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>',
    print: '<svg viewBox="0 0 24 24"><path d="M7 9V3h10v6M7 17H4v-8h16v8h-3"/><path d="M7 14h10v7H7z"/></svg>',
    route: '<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    alert: '<svg viewBox="0 0 24 24"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17.2v.1"/></svg>',
  };
  const ui = {
    dataTab: 'people',
    overview: { sec: '', q: '', all: false },
    biz: { stage: '전체', q: '', area: '', industry: '', mandatory: false, dup: false, prog: '', sort: 'recent', period: 'all', month: U.today().slice(0, 7) },
    net: { cat: '전체', q: '', status: '', dup: false },
    cards: { q: '', link: 'all', sort: 'recent', idx: '', dup: false, of: null },
    hub: { q: '' },
    map: { biz: true, net: true, card: true, stages: new Set(D.STAGES.map(s => s.key)), q: '', mode: 'ours', gu: '', month: U.today().slice(0, 7), tab: 'all', sort: 'new', sel: null, cityFit: 'fit', prog: '', solo: null, pick: false, rprov: 'naver', rmode: 'car', rauto: true },
    sched: { month: U.today().slice(0, 7), sel: '', showDone: false, who: '', view: 'work' },
    dash: { month: U.today().slice(0, 7), sel: U.today() },
    perf: { month: U.today().slice(0, 7), set: '', withActs: true, withNo: false, glMode: 'hall' },
  };

  /** 기간 필터: 발굴일이 기간 안에 드는지 */
  const PERIODS = [['all', '전체 기간'], ['this', '이번 달'], ['last', '지난 달'], ['3m', '최근 3개월'], ['year', '올해'], ['month', '월 선택']];
  function inPeriod(date, period, month) {
    if (period === 'all') return true;
    if (!date) return false;
    const T = U.today();
    const ym = T.slice(0, 7);
    const prev = (() => { const d = U.parse(T); d.setDate(1); d.setMonth(d.getMonth() - 1); return U.fmt(d).slice(0, 7); })();
    if (period === 'this') return date.startsWith(ym);
    if (period === 'last') return date.startsWith(prev);
    if (period === '3m') return U.diffDays(date, T) <= 92 && date <= T;
    if (period === 'year') return date.startsWith(T.slice(0, 4));
    if (period === 'month') return date.startsWith(month);
    return true;
  }
  const periodLabel = (p, m) => p === 'month' ? `${m.replace('-', '년 ')}월` : (PERIODS.find(x => x[0] === p) || [])[1];
  /** 지역 선택: 구 → 읍면동 */
  const areaOptions = sel => `<option value="">전체 지역</option>${D.GUS.map(g => `<optgroup label="${g.name}"><option value="gu:${g.name}" ${sel === 'gu:' + g.name ? 'selected' : ''}>${g.name} 전체</option>${g.areas.map(a => `<option ${sel === a ? 'selected' : ''}>${a}</option>`).join('')}</optgroup>`).join('')}`;
  const inArea = (x, sel) => !sel || (sel.startsWith('gu:') ? D.guOf(x.area) === sel.slice(3) : x.area === sel);
  /** 사업체 한 줄 요약 (기록에서 자동으로 만든다) */
  function bizLine(b) {
    const la = S.lastAct('biz', b.id);
    const ne = S.nextEvent('biz', b.id);
    const mand = D.mandatoryCount(b.employees);
    return [
      [b.industry, D.guOf(b.area) && `${D.guOf(b.area)} ${b.area}`].filter(Boolean).join(' · '),
      b.employees ? `상시 ${U.num(b.employees)}명${mand ? `(의무고용 ${mand}명)` : ''}` : '',
      `${b.stage} 단계${b.discoveredAt ? ` · ${U.dateDot(b.discoveredAt)} 발굴` : ''}`,
      la ? `최근 ${la.type} ${U.ago(la.date)}` : '연락 기록 없음',
      ne ? `다음 ${ne.type} ${U.dday(ne.date).label}` : '',
      b.placements ? `채용 ${b.placements}명` : '',
    ].filter(Boolean).join(' · ');
  }
  const SEARCH_SITES = [
    ['네이버', q => `https://search.naver.com/search.naver?query=${encodeURIComponent(q)}`],
    ['구글', q => `https://www.google.com/search?q=${encodeURIComponent(q)}`],
    ['카카오맵', q => `https://map.kakao.com/?q=${encodeURIComponent(q)}`],
    ['사람인', q => `https://www.saramin.co.kr/zf_user/search?searchword=${encodeURIComponent(q)}`],
    ['잡코리아', q => `https://www.jobkorea.co.kr/Search/?stext=${encodeURIComponent(q)}`],
  ];

  const stageBadge = s => { const st = D.STAGE[s] || D.STAGE['발굴']; return `<span class="badge stage-badge" style="--c:${st.color}"><span class="dot"></span>${e(s)}</span>`; };
  const statusBadge = s => `<span class="badge ${s === '활발' ? 'success' : s === '휴면' ? '' : 'navy'}">${e(s)}</span>`;
  const progBadge = prog => { const p = D.PROGRAM[prog]; return p ? `<span class="badge prog" style="--c:${p.color}" title="${e(D.progFull(p.key))}">${e(p.short || p.key)}</span>` : ''; };
  const staffTag = name => name ? `<span class="staff-tag">${staffDot(name)}${e(name)}${progBadge(S.programOf(name))}</span>` : '<span class="meta">담당 미지정</span>';
  const scopeNote = () => S.getScope() === 'all' ? '' : ` · <b>${e(S.scopeLabel())}</b> 기준`;
  const ddayBadge = date => { const d = U.dday(date); return `<span class="badge ${d.tone} num">${d.label}</span>`; };
  const primaryContact = (kind, id) => S.cardsOf(kind, id)[0] || null;
  const tel = c => c ? (c.mobile || c.phone || '') : '';
  const opts = (list, sel, blank) => (blank != null ? `<option value="">${e(blank)}</option>` : '') + list.map(v => `<option ${v === sel ? 'selected' : ''}>${e(v)}</option>`).join('');
  const emptyState = (title, body, act, label) => `<div class="empty"><strong>${e(title)}</strong>${e(body)}${act ? `<div><button class="btn btn-primary" type="button" data-act="${act}">${e(label)}</button></div>` : ''}</div>`;

  /* ================= 대시보드 ================= */
  function dashboard() {
    const st = S.stats();
    const pr = S.priorities().slice(0, 10);
    const org = S.get().settings.orgName;
    const kpi = (label, value, unit, foot, href, tone = '') => `<a class="kpi ${tone ? 'tone-' + tone : ''}" href="${href}"><div class="kpi-label">${label}</div><div class="kpi-value">${U.num(value)}<small>${unit}</small></div><div class="kpi-foot">${foot}</div></a>`;
    return `
      <div class="page-head"><div><h1 class="page-title">대시보드</h1><div class="page-desc">${U.dateKo(U.today())} · ${e(org)}${scopeNote()}</div></div></div>
      ${window.DP && S.level('perf') >= 1 ? DP.panel() : ''}
      ${quickLinks()}
      <section class="panel kpis ${S.getSection() ? 'k3' : ''}" aria-label="주요 현황">
        ${kpi('진행 중 사업체', st.active, '곳', `발굴 ${st.total}곳 중 · 접촉·방문상담·채용협의`, '#/biz', 'biz')}
        ${kpi('채용 연계', st.placedPeople, '명', `채용연계 사업체 ${st.placedBiz}곳`, '#/biz', 'placed')}
        ${S.getSection() ? '' : kpi('네트워크 기관', st.netTotal, '곳', `활발히 협력 중 ${st.netActive}곳`, '#/network', 'net')}
        ${kpi('사업체 후기', st.reviewTotal || 0, '건', st.reviewAvg ? `평균 ${st.reviewAvg}점 · 이번 달 ${st.reviewsThisMonth}건` : '사업체·기관 상세에서 남겨요', '#/biz', 'card')}
      </section>
      <section class="panel panel-pad">
        <div class="section-head"><h2 class="section-title">오늘 확인할 일</h2><a href="#/schedule" class="sub">달력·일정 전체는 '일정' 탭에서 ›</a></div>
        ${pr.length ? `<ul class="prio">${pr.map(p => `
          <li data-act="${p.target ? 'open' : 'go'}" data-kind="${p.target?.kind || ''}" data-id="${p.target?.id || ''}" data-href="#/schedule">
            <span class="dday">${p.kind === 'gap' ? '<span class="badge warn">연락 필요</span>' : ddayBadge(p.date)}</span>
            <span style="min-width:0"><span class="who">${e(p.name)}</span> <span class="why">· ${e(p.why)}</span>${p.staff && S.getScope() === 'all' ? ` <span class="why">· ${e(p.staff)}</span>` : ''}</span>
            <span class="when">${p.kind === 'gap' ? '' : e(U.dateKo(p.date))}</span>
          </li>`).join('')}</ul>` : emptyState('오늘 확인할 일이 없습니다', '다가오는 일정이나 연락이 필요한 사업체가 생기면 여기에 표시됩니다.')}
      </section>
      <details class="panel dash-more">
        <summary class="panel-pad"><b>담당자별 현황 · 월별 발굴·채용연계</b> <span class="sub">눌러서 펼치기</span></summary>
        <div class="dash-grid">
          ${staffPanel()}
          <section class="panel panel-pad">
            <div class="section-head"><h2 class="section-title">월별 발굴 · 채용연계</h2>
              <div class="legend"><span><i style="--c:var(--accent)"></i>신규 발굴 사업체</span><span><i style="--c:var(--success)"></i>채용연계 건수</span></div></div>
            <div class="chart">${chart(S.monthly())}</div>
          </section>
        </div>
      </details>`;
  }

  /* ================= 종합 사업체 대시보드 (현장중심 + 고용공단) ================= */
  const mapProgs = () => D.PROGRAMS.filter(p => p.map);
  const secKeys = x => S.programsOf(x).filter(k => mapProgs().some(p => p.key === k));
  const secBadges = x => secKeys(x).map(k => `<span class="badge sec-badge sec-${D.PROGRAM[k].sec}">${e(D.PROGRAM[k].label)}</span>`).join(' ') || '<span class="badge warn">구분 미지정</span>';
  /** 어느 구역에도 안 들어가는 사업체 (기관은 구역이 없다) */
  const noSection = () => S.view('all').businesses.filter(x => !secKeys(x).length);
  function overviewPage() {
    const all = S.view('all'), st = S.stats(all);
    const secs = mapProgs().filter(p => p.sec !== 'jobs').map(p => ({ p, sec: p.sec, v: S.view('p:' + p.key) })).map(x => ({ ...x, st: S.stats(x.v) }));
    const kpi = (label, value, unit, foot, tone) => `<a class="kpi tone-${tone}" href="#/map"><div class="kpi-label">${label}</div><div class="kpi-value">${U.num(value)}<small>${unit}</small></div><div class="kpi-foot">${foot}</div></a>`;
    const split = k => secs.map(x => `${e(x.p.label)} ${U.num(x.st[k])}`).join(' · ');
    const none = noSection();
    return `
      <div class="page-head"><div><h1 class="page-title">종합 사업체 대시보드</h1><div class="page-desc">${U.dateKo(U.today())} · 현장중심·고용공단 사업체를 함께 봐요</div></div></div>
      <section class="panel kpis ov-kpis" aria-label="전체 현황">
        ${kpi('전체 사업체', st.total, '곳', split('total'), 'biz')}
        ${kpi('진행 중', st.active, '곳', split('active'), 'biz')}
        ${kpi('채용 연계', st.placedPeople, '명', split('placedPeople'), 'placed')}
        ${kpi('이번 달 발굴', st.newThisMonth, '곳', split('newThisMonth'), 'card')}
        <a class="kpi tone-net" href="#/network"><div class="kpi-label">네트워크 기관</div><div class="kpi-value">${U.num(st.netTotal)}<small>곳</small></div><div class="kpi-foot">활발히 협력 중 ${U.num(st.netActive)}곳</div></a>
      </section>
      <div class="ov-secs">
        ${secs.map(x => {
          const max = Math.max(1, ...D.STAGES.map(s => x.st.byStage[s.key] || 0));
          return `<section class="panel panel-pad ov-sec sec-${x.sec}">
          <div class="section-head"><h2 class="section-title">${e(x.p.label)}</h2><span class="sub">${e(x.p.key === '장애인개발원' ? '한국장애인개발원' : '한국장애인고용공단')}</span></div>
          <p class="ov-num"><b class="num">${U.num(x.st.total)}</b>곳 · 채용 연계 <b class="num">${U.num(x.st.placedPeople)}</b>명</p>
          <div class="pipeline">${D.STAGES.map(s => `<div class="pipe-row" data-act="ov-go" data-sec="${x.sec}" data-to="biz" data-stage="${s.key}" style="--c:${s.color}"><span>${s.key}</span><span class="pipe-bar"><span style="width:${Math.round((x.st.byStage[s.key] || 0) / max * 100)}%"></span></span><span class="n">${x.st.byStage[s.key] || 0}</span></div>`).join('')}</div>
          <div class="inline ov-go"><button class="btn btn-sm btn-primary" type="button" data-act="ov-go" data-sec="${x.sec}" data-to="biz">${e(x.p.label)} 사업체 보기</button><button class="btn btn-sm" type="button" data-act="ov-go" data-sec="${x.sec}" data-to="map">지도</button></div>
        </section>`; }).join('')}
      </div>
      ${none.length ? `<section class="panel panel-pad ov-none">
        <div class="section-head"><h2 class="section-title">구분이 정해지지 않은 곳 <b class="num">${none.length}</b></h2></div>
        <p class="sub">현장중심·고용공단 탭 어디에도 안 보이는 사업체예요. 어느 쪽인지 정해 주세요.</p>
        <ul class="ov-none-list">${none.slice(0, 30).map(x => `<li><span class="ov-none-name"><b class="link" data-act="open" data-kind="biz" data-id="${x.id}">${e(x.name)}</b> <span class="meta">사업체${x.staff ? ' · ' + e(x.staff) : ''}</span></span><span class="inline">${mapProgs().map(p => `<button class="btn btn-sm" type="button" data-act="biz-sec" data-kind="biz" data-id="${x.id}" data-sec="${p.key}">${e(p.label)}</button>`).join('')}</span></li>`).join('')}</ul>
        ${none.length > 30 ? `<p class="sub">나머지 ${none.length - 30}곳은 위에서 정하면 이어서 나와요.</p>` : ''}
      </section>` : ''}
      <section class="panel ov-all">
        <div class="panel-pad ov-bar">
          <h2 class="section-title">전체 사업체</h2>
          <div class="chips" id="ovChips">${ovChips()}</div>
          <input class="input" id="ovQ" type="search" placeholder="사업체명·직무·지역·담당" value="${e(ui.overview.q)}" aria-label="전체 사업체 검색">
        </div>
        <div id="ovList">${overviewList()}</div>
      </section>
      <section class="panel panel-pad">
        <div class="section-head"><h2 class="section-title">월별 신규 발굴 <span class="sub">구역별</span></h2>
          <div class="legend">${secs.map(x => `<span class="sec-${x.sec}"><i></i>${e(x.p.label)}</span>`).join('')}</div></div>
        <div class="chart">${bySection(secs)}</div>
      </section>`;
  }
  /** 월별 신규 발굴을 구역 색 막대 두 개로 */
  function bySection(secs) {
    const data = secs.map(x => S.monthly(x.v));
    const months = data[0].map((m, i) => Object.fromEntries([['label', m.label], ...secs.map((x, k) => [x.sec, data[k][i].discovered])]));
    return chart(months, secs.map(x => ({ k: x.sec, c: `var(--sec-${x.sec})`, l: x.p.label })));
  }
  function ovChips() {
    const list = S.view('all').businesses, f = ui.overview;
    const items = [['', '전체', list.length], ...mapProgs().map(p => [p.key, p.label, list.filter(b => secKeys(b).includes(p.key)).length])];
    const none = list.filter(b => !secKeys(b).length).length;
    if (none) items.push(['none', '미지정', none]);
    return items.map(([k, l, n]) => `<button type="button" class="chip ${f.sec === k ? 'on' : ''}" data-act="ov-filter" data-sec="${k}" aria-pressed="${f.sec === k}">${e(l)}<span class="n">${n}</span></button>`).join('');
  }
  function overviewList() {
    const f = ui.overview;
    const rows = S.view('all').businesses.filter(b => (!f.sec || (f.sec === 'none' ? !secKeys(b).length : secKeys(b).includes(f.sec))) && (!f.q || U.match(f.q, b.name, b.industry, b.jobs, b.area, b.address, b.staff)))
      .sort((a, b) => String(b.discoveredAt || '').localeCompare(String(a.discoveredAt || '')));
    if (!rows.length) return '<div class="empty"><strong>보여 줄 사업체가 없어요</strong>검색어나 구분을 바꿔 보세요.</div>';
    const shown = f.all ? rows : rows.slice(0, 20);
    return `<div class="table-wrap has-mobile"><table class="tbl">
        <thead><tr><th>사업체</th><th>구분</th><th>단계</th><th>발굴일</th><th>지역</th><th>우리 담당</th><th class="r">채용</th></tr></thead>
        <tbody>${shown.map(b => `<tr data-act="open" data-kind="biz" data-id="${b.id}"><td><div class="name">${U.hl(b.name, f.q)}</div><div class="meta">${e(b.industry || '')}</div></td><td>${secBadges(b)}</td><td>${stageBadge(b.stage)}</td><td class="nowrap num">${b.discoveredAt ? U.dateDot(b.discoveredAt) : '-'}</td><td>${e(b.area || '')}</td><td class="nowrap">${e(b.staff || '')}</td><td class="r">${b.placements ? `<b>${b.placements}명</b>` : '<span class="meta">-</span>'}</td></tr>`).join('')}</tbody>
      </table></div>
      <div class="mlist">${shown.map(b => `<div class="mrow" data-act="open" data-kind="biz" data-id="${b.id}"><div class="mrow-top"><span class="name">${U.hl(b.name, f.q)}</span>${secBadges(b)}</div><div class="meta">${e(b.stage)} · ${e(b.area || '')} · ${e(b.staff || '')}${b.discoveredAt ? ' · ' + U.dateDot(b.discoveredAt) + ' 발굴' : ''}</div></div>`).join('')}</div>
      <div class="list-count num">${shown.length}곳 표시 · 모두 ${rows.length}곳${rows.length > shown.length || f.all ? ` <button type="button" class="btn btn-ghost btn-sm" data-act="ov-more">${f.all ? '20곳만 보기' : '모두 보기'}</button>` : ''}</div>`;
  }
  function bindOverview() {
    const q = document.getElementById('ovQ');
    if (q) q.addEventListener('input', U.debounce(() => { ui.overview.q = q.value.trim(); document.getElementById('ovList').innerHTML = overviewList(); }, 120));
  }

  /** 대시보드 달력: 날짜를 누르면 그날 일정을 바로 아래에 보여준다 */
  function dashCal() {
    const f = ui.dash;
    const evs = S.view().events.filter(x => x.date === f.sel).sort((a, b) => (a.time || '').localeCompare(b.time || ''));
    return `<div class="section-head" style="padding:16px 18px 0"><h2 class="section-title">달력</h2><a href="#/schedule" class="sub">일정 화면</a></div>
      ${calendar(f, 'dash-pick', 'dash-move')}
      <div class="dash-day">
        <div class="dash-day-head"><b>${e(U.dateKo(f.sel))}${f.sel === U.today() ? ' · 오늘' : ''}</b><button class="btn btn-ghost btn-sm" type="button" data-act="new-event" data-date="${f.sel}">+ 일정</button></div>
        ${evs.length ? evs.map(evRow).join('') : '<p class="sub" style="margin:0;padding:6px 16px 14px">이 날은 일정이 없습니다.</p>'}
      </div>`;
  }

  function quickLinks() {
    const links = S.get().settings.links || [];
    if (!links.length) return '';
    return `<nav class="quick-links" aria-label="바로가기">${links.map(l => l.url
      ? `<a class="qlink" href="${e(l.url)}" target="_blank" rel="noopener">${e(l.label)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a>`
      : `<a class="qlink empty" href="#/dconnect" title="데이터 관리에서 주소를 입력하세요">${e(l.label)} <span>주소 입력</span></a>`).join('')}
      <a class="qlink edit" href="#/dconnect" title="바로가기 편집">편집</a></nav>`;
  }

  function staffPanel() {
    // 구역(현장중심·고용공단) 안에서는 그 구역 직원·그 구역 사업체만
    const sc = S.getScope(), prog = sc.startsWith('p:') ? sc.slice(2) : sc.startsWith('s:') ? S.programOf(sc.slice(2)) : '';
    const ss = S.staffStats(sc.startsWith('p:') ? prog : '');
    if (prog) { ss.groups = ss.groups.filter(g => g.key === prog); ss.total = ss.groups[0] ? ss.groups[0].total : { biz: 0, active: 0, placed: 0, net: 0, actsMonth: 0 }; ss.orphan = 0; }
    const withNet = !S.getSection(); // 기관은 종합에서만
    const row = (label, r, cls = '', act = '') => `<tr class="${cls}" ${act}><td>${label}</td><td class="r">${r.biz}</td><td class="r">${r.active}</td><td class="r"><b>${r.placed}</b><span class="meta">명</span></td>${withNet ? `<td class="r">${r.net}</td>` : ''}<td class="r">${r.actsMonth}</td></tr>`;
    return `<section class="panel panel-pad">
      <div class="section-head"><h2 class="section-title">담당자별 현황</h2><span class="sub">${prog ? `${e(D.progLabel(prog))} 직원만` : '팀 전체 · 행을 누르면 그 범위로 봅니다'}</span></div>
      <div class="table-wrap"><table class="tbl staff-tbl">
        <thead><tr><th>담당</th><th class="r">사업체</th><th class="r">진행 중</th><th class="r">채용</th>${withNet ? '<th class="r">기관</th>' : ''}<th class="r">이번 달 활동</th></tr></thead>
        <tbody>${ss.groups.map(g => `
          ${ss.groups.length > 1 || g.key ? row(g.key ? `<span class="prog-dot" style="--c:${D.PROGRAM[g.key].color}"></span><b>${e(D.progLabel(g.key))}</b> <span class="meta">${g.people.length}명</span>` : '<b>소속 미지정</b>', g.total, 'grp', g.key ? `data-act="scope-set" data-scope="p:${e(g.key)}"` : '') : ''}
          ${g.people.map(p => row(`<span class="indent">${e(p.name)}${p.name === S.me() ? ' <span class="meta">(나)</span>' : ''}</span>`, p, '', prog ? '' : `data-act="scope-set" data-scope="s:${e(p.name)}"`)).join('')}`).join('')}
          ${prog ? '' : row('<b>팀 전체</b>', ss.total, 'grp total', 'data-act="scope-set" data-scope="all"')}
        </tbody></table></div>
      ${ss.orphan ? `<p class="sub" style="margin:10px 0 0">담당 직원이 직원 목록에 없는 사업체 ${ss.orphan}곳은 위 표에 들어가지 않습니다. 데이터 관리에서 직원 목록을 확인하세요.</p>` : ''}
    </section>`;
  }

  const CHART_DEF = [{ k: 'discovered', c: 'var(--accent)', l: '신규 발굴' }, { k: 'placed', c: 'var(--success)', l: '채용연계' }];
  function chart(months, series = CHART_DEF) {
    const [a, b] = series;
    const W = 640, H = 210, L = 30, R = 8, T = 16, B = 26;
    const max = Math.max(1, ...months.map(m => Math.max(m[a.k], m[b.k])));
    const top = Math.max(2, Math.ceil(max / 2) * 2);
    const y = v => T + (H - T - B) * (1 - v / top);
    const gw = (W - L - R) / months.length;
    const bw = Math.min(14, gw / 3.2);
    const ticks = [0, top / 2, top];
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="최근 12개월 ${e(a.l)}·${e(b.l)}">
      ${ticks.map(t => `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" stroke="var(--line)" stroke-width="1"/><text x="${L - 6}" y="${y(t) + 4}" text-anchor="end">${t}</text>`).join('')}
      ${months.map((m, i) => {
        const cx = L + gw * i + gw / 2;
        const bar = (v, x, c, label) => v ? `<rect x="${x}" y="${y(v)}" width="${bw}" height="${y(0) - y(v)}" rx="2" fill="${c}"><title>${m.label} ${label} ${v}</title></rect><text x="${x + bw / 2}" y="${y(v) - 4}" text-anchor="middle" style="fill:var(--text);font-weight:600">${v}</text>` : '';
        return `${bar(m[a.k], cx - bw - 1, a.c, a.l)}${bar(m[b.k], cx + 1, b.c, b.l)}
          <text x="${cx}" y="${H - 8}" text-anchor="middle" ${i === months.length - 1 ? 'style="fill:var(--text);font-weight:700"' : ''}>${m.label}</text>`;
      }).join('')}
    </svg>`;
  }

  /* ================= 사업체·네트워크 (사업체 · 기관 한 메뉴) ================= */
  const HUB = [['map', '지도', 'map'], ['biz', '사업체', 'biz'], ['network', '기관<i class="hub-long">·네트워크</i>', 'net'], ['outreach', '홍보<i class="hub-long">·방문처</i>', 'send']];
  /** 검색어가 같은 탭마다 몇 개 걸리는지 (탭 옆 숫자) */
  function hubCounts(q = ui.hub.q) {
    const v = S.view();
    const n = (list, f) => (q ? list.filter(f).length : list.length);
    return {
      biz: [n(v.businesses, b => U.match(q, b.name, b.industry, b.jobs, b.address, b.ceo, b.memo, b.staff, b.phone, ...S.cardsOf('biz', b.id).flatMap(c => [c.name, c.mobile, c.phone]))), v.businesses.length],
      network: [n(v.networks, x => U.match(q, x.name, x.relation, x.promo, x.memo, x.address, x.staff, ...S.cardsOf('net', x.id).flatMap(c => [c.name, c.mobile, c.phone]))), v.networks.length],
      outreach: (() => { const t = window.OR ? OR.targets().length : 0; return [t, t]; })(),
      map: null,
    };
  }
  const hubTabsInner = tab => { const c = hubCounts(); return HUB.filter(([k]) => (ui.hubAllowed && ui.hubAllowed.length ? ui.hubAllowed.includes(k) : ['biz', 'network'].includes(k)) && (!['biz', 'network'].includes(k) || S.level(k) >= 1)).map(([k, l, ic]) => `<a href="#/${k}" class="hub-tab hub-${k} ${tab === k ? 'on' : ''}" ${tab === k ? 'aria-current="page"' : ''}>${I[ic]}<span>${l}</span>${c[k] ? `<b class="num">${ui.hub.q ? `${c[k][0]}<small>/${c[k][1]}</small>` : c[k][1]}</b>` : ''}</a>`).join(''); };
  /** 화면 머리: 제목 하나 + 탭별 버튼, 그 아래 탭 */
  function hubHead(tab) {
    const desc = {
      biz: `장애인 채용 가능 사업체를 발굴하고 채용연계까지 단계별로 관리합니다.`,
      network: `복지관 홍보와 협력을 위한 지역 기관을 관리합니다. 두 구역이 함께 써요.`,
    }[tab];
    const acts = {
      biz: `<a class="btn" href="#/map">지도에서 보기</a><button class="btn" type="button" data-act="biz-ledger" title="공유 시트 '구인업체 개발 대장' 열 순서로 복사">개발대장 복사</button><button class="btn" type="button" data-act="biz-upload" title="엑셀·CSV 목록, 장애인개발원 사업체정보·직무분석 엑셀(여러 개 한 번에), 사업자등록증·구인공고 사진/PDF">파일로 등록</button><button class="btn btn-primary" type="button" data-act="new-biz">+ 사업체 발굴 등록</button>`,
      network: `<a class="btn" href="#/map" data-act="map-net-only">지도에서 보기</a><button class="btn btn-primary" type="button" data-act="new-net">+ 기관 등록</button>`,
    }[tab];
    const inHub = !!(ui.hubAllowed && ui.hubAllowed.length);
    return `<div class="page-head">
        <div><h1 class="page-title">${tab === 'network' ? '기관·네트워크' : '사업체'}</h1><div class="page-desc">${desc}${scopeNote()}</div></div>
        <div class="inline">${acts}</div>
      </div>
      ${inHub ? `<nav class="hub-tabs" id="hubTabs" aria-label="지도·사업체">${hubTabsInner(tab)}</nav>` : ''}`;
  }
  /** 검색 칸 (세 탭이 같은 검색어를 씀) */
  const hubSearch = (id, ph) => `<input class="input hub-q" id="${id}" type="search" placeholder="${ph}" value="${e(ui.hub.q)}" aria-label="검색 (사업체·기관 탭 공통)">`;

  /* ================= 사업체 개발 ================= */
  function bizPage() {
    const f = ui.biz;
    const all = S.view().businesses;
    const count = k => k === '전체' ? all.length : all.filter(b => b.stage === k).length;
    return `
      ${hubHead('biz')}
      <div class="chips" style="margin-bottom:8px">${['전체', ...D.STAGES.map(s => s.key)].map(k => `<button type="button" class="chip ${f.stage === k ? 'on' : ''}" data-act="biz-stage" data-stage="${k}" ${k !== '전체' ? `style="--c:${D.STAGE[k].color}"` : ''}>${k !== '전체' ? '<span class="dot"></span>' : ''}${k}<span class="n">${count(k)}</span></button>`).join('')}</div>
      <div class="toolbar">
        ${hubSearch('bizQ', '사업체명·직무·담당자·전화')}
        <select class="select" id="bizProg" aria-label="진행 사업">${[['', '진행 사업'], ['placed', '취업 연계'], ['employ', '지원고용'], ['training', '현장훈련'], ['biz', '진행 사업 없음']].map(([k, l]) => `<option value="${k}" ${f.prog === k ? 'selected' : ''}>${l}${k ? ` (${all.filter(b => k === 'employ' || k === 'training' ? S.supportOf(b).types.includes(k === 'employ' ? '지원고용' : '현장훈련') : S.bizTone(b) === k).length})` : ''}</option>`).join('')}</select>
        <select class="select" id="bizPeriod" aria-label="발굴 기간">${PERIODS.map(([k, l]) => `<option value="${k}" ${f.period === k ? 'selected' : ''}>${k === 'all' ? l : '발굴 ' + l}</option>`).join('')}</select>
        <input class="input month-input" id="bizMonth" type="month" value="${e(f.month)}" aria-label="발굴 월" ${f.period === 'month' ? '' : 'hidden'}>
        <select class="select" id="bizArea" aria-label="지역">${areaOptions(f.area)}</select>
        <select class="select" id="bizInd" aria-label="업종">${opts(D.INDUSTRY_LIST, f.industry, '전체 업종')}</select>
        <label class="check"><input type="checkbox" id="bizMand" ${f.mandatory ? 'checked' : ''}>의무고용 대상만</label>
        <span class="spacer"></span>
        <select class="select" id="bizSort" aria-label="정렬">
          <option value="recent" ${f.sort === 'recent' ? 'selected' : ''}>최근 활동순</option>
          <option value="next" ${f.sort === 'next' ? 'selected' : ''}>다음 일정 빠른순</option>
          <option value="found" ${f.sort === 'found' ? 'selected' : ''}>최근 발굴순</option>
          <option value="name" ${f.sort === 'name' ? 'selected' : ''}>이름순</option>
        </select>
      </div>
      <div id="bizResults"></div>`;
  }

  function bizFiltered() {
    const f = ui.biz;
    const nq = U.norm(f.q);
    const dup = S.dupIndex('biz');
    let list = S.view().businesses.filter(b => {
      if (f.dup && !dup.has(b.id)) return false;
      if (f.prog === 'employ' || f.prog === 'training') { if (!S.supportOf(b).types.includes(f.prog === 'employ' ? '지원고용' : '현장훈련')) return false; }
      else if (f.prog && S.bizTone(b) !== f.prog) return false;
      if (f.stage !== '전체' && b.stage !== f.stage) return false;
      if (!inArea(b, f.area)) return false;
      if (f.industry && b.industry !== f.industry) return false;
      if (f.mandatory && !D.mandatoryCount(b.employees)) return false;
      if (!inPeriod(b.discoveredAt, f.period, f.month)) return false;
      if (nq && !U.match(f.q, b.name, b.industry, b.jobs, b.address, b.ceo, b.memo, b.staff, b.phone, b.research, ...S.cardsOf('biz', b.id).flatMap(c => [c.name, c.mobile, c.phone]))) return false;
      return true;
    }).map(b => ({ b, la: S.lastAct('biz', b.id), ne: S.nextEvent('biz', b.id), pc: primaryContact('biz', b.id) }));
    const sorters = {
      recent: (x, y) => (y.la?.date || '').localeCompare(x.la?.date || ''),
      next: (x, y) => (x.ne?.date || '9999').localeCompare(y.ne?.date || '9999'),
      found: (x, y) => (y.b.discoveredAt || '').localeCompare(x.b.discoveredAt || ''),
      name: (x, y) => x.b.name.replace(/^\(주\)/, '').localeCompare(y.b.name.replace(/^\(주\)/, ''), 'ko'),
    };
    return list.sort(sorters[f.sort] || sorters.recent);
  }

  /** 중복 의심 표시 · 지원고용 표시 */
  const dupTag = (idx, id) => (idx.has(id) ? ` <span class="badge dup" title="${e(idx.get(id).map(d => d.x.name + ' (' + d.why.join(', ') + ')').join(' / '))}">중복?</span>` : '');
  const supTag = b => S.supportOf(b).types.map(t => ` <span class="badge ${t === '지원고용' ? 'employ' : 'training'}">${t}</span>`).join('');
  const dupBar = (kind, n, on) => (n ? `<div class="dup-bar"><span>${{ biz: '사업체', net: '기관', card: '담당자' }[kind]} <b>${n}</b>건이 다른 것과 겹쳐 보여요. <b>한 번에 정리</b>로 묶음마다 하나만 남길 수 있어요.</span><span class="inline"><button class="btn btn-sm" type="button" data-act="dup-toggle" data-kind="${kind}">${on ? '전체 보기' : '겹치는 것만 보기'}</button><button class="btn btn-sm btn-primary" type="button" data-act="dedupe-open" data-kind="${kind}">한 번에 정리</button></span></div>` : '');
  function dupSec(kind, x) {
    const list = S.dupIndex(kind).get(x.id) || [];
    if (!list.length) return '';
    const label = y => (kind === 'card' ? `${y.name} · ${y.org || '소속 없음'}` : y.name);
    const meta = y => (kind === 'card' ? [y.mobile, y.email].filter(Boolean).join(' · ') : [y.address, y.phone].filter(Boolean).join(' · '));
    return `<section class="dr-sec dup-sec"><h3>중복 의심 <span class="badge dup">${list.length}</span></h3>
      <p class="sub" style="margin:0 0 8px">같은 ${kind === 'card' ? '사람' : '곳'}이 두 번 등록된 것 같아요. <b>이쪽으로 합치기</b>를 누르면 빈 칸을 채우고${kind === 'card' ? '' : ' 활동·일정·명함을 옮긴 뒤'} 다른 쪽을 지웁니다.</p>
      <div class="people">${list.map(d => `<div class="person"><div style="min-width:0"><div class="pn" data-act="open" data-kind="${kind}" data-id="${d.x.id}">${e(label(d.x))}</div><div class="pm"><b>${e(d.why.join(' · '))}</b>${meta(d.x) ? ' · ' + e(meta(d.x)) : ''}</div></div>
        <div class="inline"><button class="btn btn-sm" type="button" data-act="open" data-kind="${kind}" data-id="${d.x.id}">열기</button><button class="btn btn-sm btn-primary" type="button" data-act="merge" data-kind="${kind}" data-keep="${x.id}" data-drop="${d.x.id}">이쪽으로 합치기</button></div></div>`).join('')}</div></section>`;
  }

  function bizResults() {
    const f = ui.biz;
    const rows = bizFiltered();
    const applied = [];
    if (f.q) applied.push(['q', `검색: ${f.q}`]);
    if (f.area) applied.push(['area', f.area.replace('gu:', '')]);
    if (f.period !== 'all') applied.push(['period', `발굴 ${periodLabel(f.period, f.month)}`]);
    if (f.industry) applied.push(['industry', f.industry]);
    if (f.mandatory) applied.push(['mandatory', '의무고용 대상']);
    if (f.stage !== '전체') applied.push(['stage', f.stage]);
    if (f.dup) applied.push(['dup', '중복 의심만']);
    if (f.prog) applied.push(['prog', { placed: '취업 연계', employ: '지원고용', training: '현장훈련', biz: '진행 사업 없음' }[f.prog]]);
    const dup = S.dupIndex('biz');
    const chipsHtml = applied.length ? `<div class="chips" style="margin-bottom:10px">${applied.map(([k, l]) => `<button type="button" class="chip chip-applied" data-act="biz-unfilter" data-k="${k}">${e(l)} ✕</button>`).join('')}<button type="button" class="btn btn-ghost btn-sm" data-act="biz-reset">전체 초기화</button></div>` : '';
    if (!S.view().businesses.length) return `<div class="panel">${emptyState('등록된 사업체가 없습니다', '발굴한 사업체를 등록하면 지도와 대시보드에 함께 표시됩니다.', 'new-biz', '+ 사업체 발굴 등록')}</div>`;
    if (!rows.length) return chipsHtml + `<div class="panel"><div class="empty"><strong>조건에 맞는 사업체가 없습니다</strong>검색어나 필터를 바꿔 보세요.<div><button class="btn" type="button" data-act="biz-reset">필터 초기화</button></div></div></div>`;
    return chipsHtml + dupBar('biz', dup.size, f.dup) + `<div class="panel">
      <div class="table-wrap has-mobile"><table class="tbl">
        <thead><tr><th>사업체</th><th>단계</th><th>발굴일</th><th>가능 직무</th><th>사업체 담당자</th><th>우리 담당</th><th>최근 활동</th><th>다음 일정</th><th class="r">상시근로자</th><th class="r">채용</th></tr></thead>
        <tbody>${rows.map(({ b, la, ne, pc }) => `
          <tr data-act="open" data-kind="biz" data-id="${b.id}" class="row-biz is-${S.bizTone(b)}">
            <td><div class="name">${U.hl(b.name, f.q)}${supTag(b)}${dupTag(dup, b.id)}${M.hasPos(b) ? '' : ` <button type="button" class="badge nopos" data-act="edit-loc" data-kind="biz" data-id="${b.id}" title="지도에 안 나와요. 눌러서 위치 지정">${I.map} 위치 없음</button>`}</div><div class="meta">${e(b.industry)} · ${D.guOf(b.area) ? e(D.guOf(b.area)) + ' ' : ''}${e(b.area || '지역 미지정')}</div></td>
            <td>${stageBadge(b.stage)}</td>
            <td class="nowrap num">${b.discoveredAt ? U.dateDot(b.discoveredAt) : '-'}</td>
            <td><div class="clip" title="${e(b.jobs)}">${e(b.jobs || '-')}</div></td>
            <td>${pc ? `<div>${e(pc.name)} <span class="meta">${e(pc.title || '')}</span></div><div class="meta num">${e(tel(pc) || b.phone || '')}</div>` : (() => {
              // 명함이 없으면 연락이력에 적은 담당자와 사업체 대표 전화로 보여 준다
              const cn = (S.actsOf('biz', b.id).find(a => a.contactName) || {}).contactName || '';
              return cn || b.phone ? `<div>${e(cn || '-')}${cn ? ' <span class="meta">(연락이력)</span>' : ''}</div><div class="meta num">${e(b.phone || '')}</div>` : '<span class="meta">-</span>';
            })()}</td>
            <td class="nowrap">${staffTag(b.staff)}</td>
            <td class="nowrap">${la ? `<div class="num">${U.dateDot(la.date)}</div><div class="meta">${e(la.type)} · ${U.ago(la.date)}</div>` : '<span class="meta">-</span>'}</td>
            <td class="nowrap">${ne ? `${ddayBadge(ne.date)}<div class="meta">${e(ne.type)}</div>` : '<span class="meta">-</span>'}</td>
            <td class="r">${b.employees ? U.num(b.employees) + '명' : '-'}${D.mandatoryCount(b.employees) ? `<div class="meta">의무 ${D.mandatoryCount(b.employees)}명</div>` : ''}</td>
            <td class="r">${b.placements ? `<b>${b.placements}명</b>` : '<span class="meta">-</span>'}</td>
          </tr>`).join('')}</tbody>
      </table></div>
      <div class="mlist">${rows.map(({ b, la, ne, pc }) => `
        <div class="mrow row-biz is-${S.bizTone(b)}" data-act="open" data-kind="biz" data-id="${b.id}">
          <div class="mrow-top"><span class="name">${U.hl(b.name, f.q)}${supTag(b)}${dupTag(dup, b.id)}</span>${stageBadge(b.stage)}</div>
          ${b.jobs ? `<div class="meta">가능 직무: ${e(b.jobs)}</div>` : ''}
          <div class="meta">${e(b.industry)} · ${e(b.area || '')} · ${b.discoveredAt ? U.dateDot(b.discoveredAt) + ' 발굴' : ''}${pc ? ` · ${e(pc.name)} ${e(tel(pc))}` : ''}</div>
          <div class="meta">${staffTag(b.staff)}</div>
          <div class="meta">${la ? `최근 ${e(la.type)} ${U.ago(la.date)}` : ''}${ne ? ` · 다음 ${e(ne.type)} ${U.dday(ne.date).label}` : ''}</div>
        </div>`).join('')}</div>
      <div class="list-count num">${rows.length}곳 표시 · ${e(S.scopeLabel())} ${S.view().businesses.length}곳</div>
    </div>`;
  }

  /* ================= 네트워크 ================= */
  function netPage() {
    const f = ui.net;
    const all = S.view().networks;
    const count = k => k === '전체' ? all.length : all.filter(n => n.category === k).length;
    return `
      ${hubHead('network')}
      <div class="chips" style="margin-bottom:12px">${['전체', ...new Set([...D.NET_CATEGORIES, ...all.map(n => n.category).filter(Boolean)])].filter(k => k === '전체' || D.NET_CATEGORIES.slice(0, 3).includes(k) || count(k)).map(k => `<button type="button" class="chip ${f.cat === k ? 'on' : ''}" data-act="net-cat" data-cat="${k}">${k}<span class="n">${count(k)}</span></button>`).join('')}</div>
      <div class="toolbar">
        ${hubSearch('netQ', '기관명, 협력 내용, 담당자')}
        <select class="select" id="netStatus" aria-label="관계 상태">${opts(D.NET_STATUS, f.status, '전체 관계 상태')}</select>
      </div>
      <div id="netResults"></div>`;
  }
  function netResults() {
    const f = ui.net;
    const nq = U.norm(f.q);
    const all = S.view().networks;
    if (!all.length) return `<div class="panel">${emptyState('등록된 기관이 없습니다', '협력·홍보 기관을 등록하면 지도에 함께 표시됩니다.', 'new-net', '+ 기관 등록')}</div>`;
    const dup = S.dupIndex('net');
    const rows = all.filter(n => (!f.dup || dup.has(n.id)) && (f.cat === '전체' || n.category === f.cat) && (!f.status || n.status === f.status) &&
      (!nq || U.match(f.q, n.name, n.relation, n.promo, n.memo, n.address, n.staff, ...S.cardsOf('net', n.id).flatMap(c => [c.name, c.mobile, c.phone]))))
      .map(n => ({ n, la: S.lastAct('net', n.id), ne: S.nextEvent('net', n.id), pc: primaryContact('net', n.id) }))
      .sort((x, y) => (y.la?.date || '').localeCompare(x.la?.date || ''));
    if (!rows.length) return `<div class="panel"><div class="empty"><strong>조건에 맞는 기관이 없습니다</strong>검색어나 분류를 바꿔 보세요.</div></div>`;
    return dupBar('net', dup.size, f.dup) + `<div class="panel">
      <div class="table-wrap has-mobile"><table class="tbl">
        <thead><tr><th>기관</th><th>관계</th><th>협력 내용</th><th>기관 담당자</th><th>우리 담당</th><th>최근 활동</th><th>다음 일정</th></tr></thead>
        <tbody>${rows.map(({ n, la, ne, pc }) => `
          <tr data-act="open" data-kind="net" data-id="${n.id}" class="row-net ${S.isHome(n) ? 'is-home' : ''}">
            <td><div class="name">${S.isHome(n) ? '<span class="home-star" aria-hidden="true">★</span>' : ''}${U.hl(n.name, f.q)}${dupTag(dup, n.id)}${M.hasPos(n) ? '' : ` <button type="button" class="badge nopos" data-act="edit-loc" data-kind="net" data-id="${n.id}" title="지도에 안 나와요. 눌러서 위치 지정">${I.map} 위치 없음</button>`}</div><div class="meta">${e(n.category)} · ${e(n.area || '')}</div></td>
            <td>${statusBadge(n.status)}</td>
            <td><div class="clip" title="${e(n.relation)}">${e(n.relation || '-')}</div><div class="meta clip">홍보: ${e(n.promo || '-')}</div></td>
            <td>${pc ? `<div>${e(pc.name)} <span class="meta">${e(pc.title || '')}</span></div><div class="meta num">${e(tel(pc) || n.phone || '')}</div>` : (n.phone ? `<div class="meta num">${e(n.phone)}</div>` : '<span class="meta">담당자 없음</span>')}</td>
            <td class="nowrap">${staffTag(n.staff)}</td>
            <td class="nowrap">${la ? `<div class="num">${U.dateDot(la.date)}</div><div class="meta">${e(la.type)} · ${U.ago(la.date)}</div>` : '-'}</td>
            <td class="nowrap">${ne ? `${ddayBadge(ne.date)}<div class="meta">${e(ne.type)}</div>` : '<span class="meta">-</span>'}</td>
          </tr>`).join('')}</tbody></table></div>
      <div class="mlist">${rows.map(({ n, la, pc }) => `
        <div class="mrow" data-act="open" data-kind="net" data-id="${n.id}">
          <div class="mrow-top"><span class="name">${U.hl(n.name, f.q)}</span>${statusBadge(n.status)}</div>
          <div class="meta">${e(n.category)} · ${e(n.relation || '')}</div>
          <div class="meta">${pc ? `${e(pc.name)} ${e(tel(pc))}` : ''}${la ? ` · 최근 ${U.ago(la.date)}` : ''}</div>
        </div>`).join('')}</div>
      <div class="list-count num">${rows.length}곳 표시 · ${e(S.scopeLabel())} ${all.length}곳</div>
    </div>`;
  }

  /* ================= 지도 ================= */
  function mapPage() {
    const f = ui.map;
    const st = S.view();
    const noPos = st.businesses.filter(b => !M.hasPos(b)).length + st.networks.filter(n => !M.hasPos(n)).length;
    const inProg = x => !f.prog || S.programsOf(x).includes(f.prog);
    const guCount = g => st.businesses.filter(b => inProg(b) && D.guOf(b.area) === g).length + st.networks.filter(n => inProg(n) && D.guOf(n.area) === g).length;
    const progCount = k => st.businesses.filter(b => S.programsOf(b).includes(k)).length + st.networks.filter(n => S.programsOf(n).includes(k) && !S.isHome(n)).length;
    return `
      <div class="page-head">
        <div><h1 class="page-title">${f.prog && D.PROGRAM[f.prog] ? `${e(D.PROGRAM[f.prog].map)} 지도` : '화성시 지도'}</h1><div class="page-desc">${f.prog ? `${e(D.PROGRAM[f.prog].map)} 사업의 ${f.lock ? '사업체만' : '사업체·기관만'} 보여줍니다. 지도 위 <b>＋ 여기에 추가</b>로 바로 등록할 수 있어요.` : '모든 사업체·기관을 지도에 표시하고, 옆 목록에는 고른 달에 발굴한 사업체만 보여줍니다.'}${scopeNote()}</div></div>
        <div class="inline">${f.lock ? '' : '<button class="btn" type="button" data-act="new-net">+ 기관 등록</button>'}<button class="btn btn-primary" type="button" data-act="new-biz" ${f.prog ? `data-programs="${e(f.prog)}"` : ''}>+ 사업체 발굴 등록</button></div>
      </div>
      <div class="map-bar"><div class="chips map-progs" role="tablist" aria-label="사업별 지도">
        ${f.lock ? `<button type="button" role="tab" class="chip ${f.mode === 'ours' ? 'on' : ''}" data-act="map-mode" data-mode="ours">${e(D.PROGRAM[f.prog].map)} 지도 <span class="n">${progCount(f.prog)}</span></button>` : `<button type="button" role="tab" class="chip ${f.mode === 'ours' && !f.prog ? 'on' : ''}" data-act="map-prog" data-prog="" aria-selected="${f.mode === 'ours' && !f.prog}">전체 지도</button>`}
        ${D.PROGRAMS.filter(p => p.map && !f.lock).map(p => `<button type="button" role="tab" class="chip prog-tab ${f.mode === 'ours' && f.prog === p.key ? 'on' : ''}" data-act="map-prog" data-prog="${e(p.key)}" style="--c:${p.hex}" aria-selected="${f.mode === 'ours' && f.prog === p.key}"><span class="dot"></span>${e(p.map)} 지도 <span class="n">${progCount(p.key)}</span></button>`).join('')}
        <button type="button" role="tab" class="chip ${f.mode === 'city' ? 'on' : ''}" data-act="map-mode" data-mode="city" aria-selected="${f.mode === 'city'}">화성시 대시보드</button>
      </div>
      ${f.mode === 'city' ? '' : `<div class="chips gu-chips">${[['', '화성시 전체'], ...D.GUS.map(g => [g.name, g.name])].map(([k, l]) => `<button type="button" class="chip ${f.gu === k ? 'on' : ''}" data-act="map-gu" data-gu="${k}" ${k ? `style="--c:${D.GU[k].color}"` : ''}>${k ? '<span class="dot"></span>' : ''}${l}${k ? `<span class="n">${guCount(k)}</span>` : ''}</button>`).join('')}</div>`}</div>
      ${f.mode === 'city' ? cityMap() : `
      <section class="panel map-layout">
        <div class="map-main">
          <div class="map-tools">
            <input class="input" id="mapQ" type="search" placeholder="이름 찾기 (초성 가능)" value="${e(f.q)}">
            ${f.lock ? '' : `<div class="chips">
              <button type="button" class="chip ${f.biz ? 'on' : ''}" data-act="map-layer" data-layer="biz">사업체 개발</button>
              <button type="button" class="chip ${f.net ? 'on' : ''}" data-act="map-layer" data-layer="net">네트워크</button>
            </div>`}
            <details class="map-dd"><summary>단계 <b class="num">${f.stages.size}/${D.STAGES.length}</b></summary>
              <div class="map-dd-body">${D.STAGES.map(s => `<label class="check"><input type="checkbox" data-act="map-stage" data-stage="${s.key}" ${f.stages.has(s.key) ? 'checked' : ''} ${f.biz ? '' : 'disabled'}>${s.key}</label>`).join('')}</div>
            </details>
            <button type="button" class="btn btn-sm btn-add ${f.addMode ? 'on' : ''}" data-act="map-addmode" id="mapAddBtn" title="지도에서 자리를 찍어 새 사업체·기관 등록 (오른쪽 클릭도 돼요)">${f.addMode ? '✓ 추가할 곳을 찍으세요' : '＋ 여기에 추가'}</button>
            <button type="button" class="btn btn-sm btn-pick ${f.pick ? 'on' : ''}" data-act="route-pick" id="routePickBtn" aria-pressed="${!!f.pick}">${f.pick ? '✓ 두 곳 찍는 중' : '' + I.map + ' 두 곳 찍어 길찾기'}</button>
            ${S.get().networks.some(n => S.isHome(n) && M.hasPos(n)) ? '' : `<button class="btn btn-sm" type="button" data-act="home-add">★ 복지관 위치 등록</button>`}
          </div>
          <div class="map-canvas">
            <div class="map-box" id="bigMap"></div>
            <div class="place-box" id="placeBox">
              <form class="ps-form" data-form="place-q" autocomplete="off" role="search"><input class="input" id="placeQ" type="search" placeholder="장소·주소 검색 → 바로 등록 (예: 다이소 마도점)" value="${e(f.pq || '')}" aria-label="장소·주소 검색"><button class="btn btn-primary" type="submit" aria-label="검색">${I.search}</button></form>
              <div class="ps-res" id="placeRes" hidden></div>
            </div>
            <div class="map-solo" id="mapSolo">${soloBar()}</div>
            <div class="map-legend map-key map-float">
              <span><i class="dot-lg" style="--c:${D.MAP_COLORS.biz}"></i>사업체 개발</span>
              <span><i class="dot-lg" style="--c:${D.MAP_COLORS.placed}"></i>취업 연계</span>
              <span><i class="dot-lg" style="--c:${D.MAP_COLORS.employ}"></i>지원고용</span>
              <span><i class="dot-lg" style="--c:${D.MAP_COLORS.training}"></i>현장훈련</span>
              ${f.lock ? '' : `<span><i class="sq" style="--c:${D.MAP_COLORS.net}"></i>기관</span>`}
              <span><i class="star" style="--c:${D.MAP_COLORS.home}"></i>아르딤복지관</span>
              <span><i class="ring"></i>이 달 발굴</span>
            </div>
          </div>
        </div>
        <div class="map-side">
          <div id="routeBox">${routePanel()}</div>
          ${noPos ? `<div class="map-side-head"><button type="button" class="nopos-bar ${f.noPos ? 'on' : ''}" data-act="map-nopos">${I.map} 위치가 없어 지도에 안 나오는 곳 <b>${noPos}</b>곳 · ${f.noPos ? '지도 목록으로 돌아가기' : '보고 위치 정하기'}</button></div>` : ''}
          <div class="map-folder" id="mapFolder"></div>
          <div class="map-list" id="mapList"></div>
        </div>
      </section>`}`;
  }
  /** 화성시 통합 대시보드(공유 링크). 1920×1080 화면으로 그린 뒤 칸 너비에 맞춰 줄여 비율을 유지한다 */
  function cityMap() {
    const url = S.get().settings.cityMapUrl || '';
    const f = ui.map;
    if (!url) return `<div class="panel">${emptyState('화성시 대시보드 주소가 없습니다', '데이터 관리 > 화성시 대시보드 주소에 공유 링크를 넣어 주세요.')}</div>`;
    return `<section class="panel" style="overflow:hidden">
      <div class="panel-pad" style="display:flex;gap:8px;justify-content:space-between;align-items:center;flex-wrap:wrap;padding-block:12px">
        <span class="sub">화성시 통합 대시보드 공유 화면입니다. 화면이 비어 보이면 새 창에서 여세요.</span>
        <div class="inline">
          <select class="select" id="cityFit" aria-label="화면 크기">${[['fit', '화면 맞춤 (16:9)'], ['wide', '넓은 화면 (21:9)'], ['full', '원래 크기']].map(([k, l]) => `<option value="${k}" ${f.cityFit === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
          <a class="btn btn-sm" href="${e(url)}" target="_blank" rel="noopener">새 창에서 열기</a>
        </div>
      </div>
      <div class="city-wrap" id="cityWrap"><iframe class="city-frame" id="cityFrame" src="${e(url)}" title="화성시 통합 대시보드" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allow="fullscreen; geolocation"></iframe></div>
    </section>`;
  }
  const monthLabel = m => `${m.slice(0, 4)}년 ${+m.slice(5, 7)}월`;
  const inMonth = (x, m) => (x.discoveredAt || x.since || x.metAt || x.createdAt || '').startsWith(m);
  /** 지도에 찍을 전체 목록 (구·레이어·단계·검색 반영) */
  /** 목록 탭: 사업체 / 기관 / 홍보처(홍보·방문처에서 불러온 곳) / 명함 */
  const isOr = x => !!(window.OR && OR.isTarget(x));
  const tabOf = ({ kind, x }) => kind === 'biz' ? 'biz' : kind === 'card' ? 'card' : isOr(x) ? 'or' : 'net';
  const MAP_TABS = [['all', '전체'], ['biz', '사업체'], ['net', '기관'], ['or', '홍보처'], ['month', '이 달 발굴']];
  const byTab = (items, t) => !t || t === 'all' ? items : items.filter(i => i.home || (t === 'month' ? i.month : tabOf(i) === t));
  /** 지도에 찍을 목록. allTabs면 탭 거르기 전 (탭 개수 셀 때) */
  function mapItems(allTabs) {
    const items = mapItemsAll();
    return allTabs ? items : byTab(items, ui.map.tab);
  }
  function mapItemsAll() {
    const f = ui.map;
    const st = S.view();
    const items = [];
    if (f.biz && S.can('biz', 1)) st.businesses.filter(b => f.stages.has(b.stage)).forEach(b => items.push({ kind: 'biz', x: b }));
    // 우리 복지관(금색 별)은 기준점이라 네트워크를 꺼도, 구·검색으로 걸러도, 어느 구역 지도에서도 늘 보인다
    [...st.networks, ...S.get().networks.filter(n => S.isHome(n) && !st.networks.includes(n))].forEach(n => { if ((f.net && S.can('network', 1)) || S.isHome(n)) items.push({ kind: 'net', x: n, home: S.isHome(n) }); });
    return items.filter(({ kind, x, home }) => home || ((!f.prog || kind === 'card' || S.programsOf(x).includes(f.prog)) && (!f.gu || D.guOf(x.area) === f.gu) && U.match(f.q, x.name, x.org, x.area, D.guOf(x.area), x.industry, x.category)))
      .map(it => ({ ...it, month: it.kind === 'biz' && inMonth(it.x, f.month) }));
  }
  /** 이것만 보기 중이면 지도 위에 이름과 "전체 보기" 버튼 */
  function soloBar() {
    const so = ui.map.solo;
    const x = so && S.find(so.kind, so.id);
    if (!x) return '';
    return `<span>${I.eye} <b>${e(so.kind === 'card' ? (x.org || x.name) : x.name)}</b>만 보는 중</span><button class="btn btn-sm btn-primary" type="button" data-act="map-solo-off">전체 보기</button>`;
  }
  /** 길찾기 끝점: 사업체·기관·명함이거나, 지도에서 직접 찍은 점({kind:'pt'}). 출발이 비면 우리 복지관 */
  function routeEnd(ref, fallbackHome) {
    if (!ref) return fallbackHome ? S.get().networks.find(n => S.isHome(n) && M.hasPos(n)) || null : null;
    if (ref.kind === 'pt') return { id: `pt${ref.lat},${ref.lng}`, name: ref.name || '찍은 위치', lat: ref.lat, lng: ref.lng };
    const x = S.find(ref.kind, ref.id);
    return x ? { ...x, name: ref.kind === 'card' ? (x.org || x.name) : x.name } : null;
  }
  const ROUTE_MODES = [['car', '자동차'], ['transit', '대중교통'], ['walk', '도보']];
  /** 오른쪽 길찾기 칸: 두 곳을 고르면 도로 경로를 그리고, 네이버·카카오 길찾기 창을 오른쪽에 띄운다 */
  function routePanel() {
    const f = ui.map, r = f.route;
    const head = (x = true) => `<div class="route-head"><b>${I.route} 길찾기</b>${x ? `<button class="icon-btn" type="button" data-act="route-clear" aria-label="길찾기 지우기" style="width:28px;height:28px">${I.close}</button>` : ''}</div>`;
    const opts = `<div class="route-opts">
        <div class="seg" role="group" aria-label="길찾기 지도">${[['naver', '네이버'], ['kakao', '카카오']].map(([k, l]) => `<button type="button" class="${f.rprov === k ? 'on' : ''}" data-act="route-prov" data-prov="${k}">${l}</button>`).join('')}</div>
        ${f.rprov === 'naver' ? `<div class="seg" role="group" aria-label="이동 수단">${ROUTE_MODES.map(([k, l]) => `<button type="button" class="${f.rmode === k ? 'on' : ''}" data-act="route-mode" data-mode="${k}">${l}</button>`).join('')}</div>` : ''}
        <label class="check sub"><input type="checkbox" data-act="route-auto" ${f.rauto ? 'checked' : ''}>두 곳을 고르면 길찾기 창 자동으로 열기</label>
      </div>`;
    const from = r ? routeEnd(r.from, true) : null;
    const to = r ? routeEnd(r.to) : null;
    const end = (cls, label, x, ph) => `<span class="${cls}">${label} <b>${x ? e(x.name) : `<span class="sub">${ph}</span>`}</b></span>`;
    // 길찾기를 안 쓰는 동안은 한 줄로 접어 목록이 위로 오게
    if (!r && !f.pick) return `<div class="route-box idle mini"><b>${I.route} 길찾기</b><span class="sub">점을 눌러 <b>여기까지 길찾기</b> 또는 <b>${I.map} 두 곳 찍어 길찾기</b></span></div>`;
    if (!r || !r.to) return `<div class="route-box ${r ? '' : 'idle'}">${head(!!r)}
      <div class="route-ends">${end('from', '출발', from, f.pick ? '지도에서 첫 번째 곳을 찍으세요' : '복지관 (위치 등록 필요)')}${end('to', '도착', null, f.pick ? '두 번째 곳을 찍으세요' : '지도에서 고르기')}</div>
      <p class="sub" style="margin:0">${f.pick ? '지도에서 <b>점(사업체·기관)</b>이나 <b>아무 곳</b>을 차례로 두 번 찍으면 바로 경로를 그리고 오른쪽에 길찾기 창을 띄워요.' : '지도 위 <b>' + I.map + ' 두 곳 찍어 길찾기</b>를 누르고 두 곳을 찍거나, 점을 눌러 <b>여기까지 길찾기</b>를 누르세요.'}</p>
      ${opts}</div>`;
    if (!to || !M.hasPos(to)) return `<div class="route-box">${head()}<span class="sub">도착지 위치가 없습니다.</span></div>`;
    if (!from || !M.hasPos(from)) return `<div class="route-box">${head()}<div class="route-ends">${end('to', '도착', to)}</div><span class="sub">출발지가 없어요. 지도에서 다른 곳을 찍거나, 복지관 위치를 등록해 주세요.</span><button class="btn btn-sm" type="button" data-act="home-add" style="align-self:flex-start">★ 복지관 위치 등록</button></div>`;
    const info = f.routeInfo && f.routeInfo.key === [from.id, to.id].join('>') ? f.routeInfo : null;
    const road = info && info.road;
    const km = road ? road.km : M.distKm(from, to);
    return `<div class="route-box">${head()}
      <div class="route-ends">${end('from', '출발', from)}<button class="icon-btn" type="button" data-act="route-swap" aria-label="출발·도착 바꾸기" title="출발·도착 바꾸기" style="width:28px;height:28px">⇅</button>${end('to', '도착', to)}</div>
      <div class="route-est"><span>${road ? '도로' : '직선'} <b class="num">${km.toFixed(1)}km</b></span><span class="sub">${info && info.loading ? '도로 경로 찾는 중…' : road ? '지도의 파란 선이 도로 경로' : ''}</span></div>
      <button class="btn btn-route route-open" type="button" data-act="route-open">${f.rprov === 'kakao' ? '카카오맵' : '네이버 지도'} 길찾기 창 열기 →</button>
      ${opts}
      <p class="sub route-note">걸리는 시간·실시간 교통은 오른쪽에 뜨는 ${f.rprov === 'kakao' ? '카카오맵' : '네이버 지도'} 창에서 보세요. 창이 안 뜨면 브라우저 주소창 오른쪽의 <b>팝업 차단</b>을 풀어 주세요.</p>
    </div>`;
  }
  /** 옆 목록: 기본은 고른 달에 발굴한 사업체만, 구별로 묶어서 */
  function mapList(items) {
    const f = ui.map;
    if (f.noPos) {
      const st = S.view();
      const list = [...st.businesses.filter(b => !M.hasPos(b)).map(x => ({ kind: 'biz', x })), ...st.networks.filter(n => !M.hasPos(n)).map(x => ({ kind: 'net', x }))];
      if (!list.length) return '<div class="empty"><strong>모두 지도에 표시되고 있어요</strong></div>';
      const withAddr = list.filter(i => i.x.address).length;
      return `${withAddr ? `<div class="panel-pad" style="padding:10px 12px"><button class="btn btn-sm btn-primary" type="button" data-act="nopos-refind">주소가 있는 ${withAddr}곳 한꺼번에 다시 찾기</button></div>` : ''}<div class="map-group"><h4>위치 없음 <span class="num">${list.length}</span></h4>${list.map(({ kind, x }) => `
        <div class="map-item nopos-item"><span class="mk ${kind === 'net' ? 'sq' : ''}" style="--c:${kind === 'biz' ? M.bizColor(x) : D.MAP_COLORS.net}"></span>
          <div style="min-width:0;flex:1"><div class="name" data-act="open" data-kind="${kind}" data-id="${x.id}">${e(x.name)}</div><div class="meta">${kind === 'biz' ? '사업체' : '기관'} · ${e(x.address || '주소 없음')}</div></div>
          <button class="btn btn-sm btn-primary" type="button" data-act="edit-loc" data-kind="${kind}" data-id="${x.id}">위치 지정</button></div>`).join('')}</div>`;
    }
    const list = items.filter(i => !i.home || f.tab === 'all');
    if (!list.length) return `<div class="empty"><strong>${f.tab === 'month' ? `${monthLabel(f.month)}에 발굴한 사업체가 없습니다` : '표시할 곳이 없습니다'}</strong>${f.tab === 'month' ? '◀ ▶ 로 다른 달을 보세요.' : '위쪽 레이어·단계·검색을 확인하세요.'}</div>`;
    const when = x => x.discoveredAt || x.since || x.metAt || x.createdAt || '';
    const nm = ({ kind, x }) => kind === 'card' ? (x.org || x.name) : x.name;
    const sorted = [...list].sort((a, b) => (b.home ? 1 : 0) - (a.home ? 1 : 0) || (f.sort === 'name' ? 0 : String(when(b.x)).localeCompare(String(when(a.x)))) || String(nm(a)).localeCompare(String(nm(b)), 'ko'));
    if (f.sort !== 'gu') return sorted.map(placeItem).join('');
    const groups = [...D.GUS.map(g => g.name), ''].map(g => [g, sorted.filter(i => D.guOf(i.x.area) === g)]).filter(([, l]) => l.length);
    return groups.map(([g, l]) => `<div class="map-group"><h4>${g ? `<span class="prog-dot" style="--c:${D.GU[g].color}"></span>${g}` : '구 미지정'} <span class="num">${l.length}</span></h4>${l.map(placeItem).join('')}</div>`).join('');
  }
  /** 네이버 지도 '저장' 목록처럼: 이름(굵게) + 분류, 주소, 표시 몇 개 */
  function placeItem(it) {
    const { kind, x, month } = it;
    const f = ui.map, key = kind + x.id;
    const on = (f.sel && f.sel.kind === kind && f.sel.id === x.id) || (f.solo && f.solo.kind === kind && f.solo.id === x.id);
    const home = kind === 'net' && S.isHome(x);
    const color = kind === 'biz' ? M.bizColor(x) : kind === 'net' ? (home ? D.MAP_COLORS.home : D.MAP_COLORS.net) : D.MAP_COLORS.card;
    const cat = kind === 'biz' ? (x.industry || '사업체') : kind === 'net' ? (home ? '우리 복지관' : x.category || '기관') : '담당자';
    const tags = [
      kind === 'biz' ? stageBadge(x.stage) : '',
      month ? '<span class="pl-tag hot">이 달 발굴</span>' : '',
      kind === 'net' && !home && x.status ? `<span class="pl-tag">${e(x.status)}</span>` : '',
      kind === 'net' && isOr(x) ? '<span class="pl-tag or">홍보처</span>' : '',
      kind === 'card' ? `<span class="pl-tag">${e([x.name, x.title].filter(Boolean).join(' '))}</span>` : '',
      x.staff ? `<span class="pl-staff">${staffDot(x.staff)}${e(x.staff)}</span>` : '',
      M.hasPos(x) ? '' : '<span class="pl-tag warn">위치 없음</span>',
    ].filter(Boolean).join('');
    return `<div class="map-item pl ${on ? 'on' : ''}" data-act="map-focus" data-kind="${kind}" data-id="${x.id}" data-key="${key}" style="--c:${color}">
        <span class="mk ${home ? 'star' : kind !== 'biz' ? 'sq' : ''}"></span>
        <div class="pl-body"><div class="pl-top"><b class="name">${e(kind === 'card' ? (x.org || x.name) : x.name)}</b><span class="pl-cat">${e(cat)}</span></div>
          <div class="pl-addr">${e(x.address || x.area || '주소 없음')}</div>
          ${tags ? `<div class="pl-tags">${tags}</div>` : ''}</div>
        <button type="button" class="pl-solo" data-act="map-solo" data-kind="${kind}" data-id="${x.id}" title="지도에 이곳만 보기" aria-label="지도에 이곳만 보기">${I.eye}</button>
      </div>`;
  }
  /** 목록 위 '저장 폴더' 머리: 지도 이름, 개수, 탭, 정렬 */
  function mapFolder(all) {
    const f = ui.map;
    if (f.noPos) return '';
    const items = all.filter(i => !i.home);
    const n = t => byTab(items, t).filter(i => !i.home).length;
    const p = f.prog && D.PROGRAM[f.prog];
    const tabs = MAP_TABS.filter(([k]) => k === 'all' || k === 'month' || n(k) || f.tab === k);
    return `<div class="mf-head"><span class="mf-ic" style="--c:${p ? p.hex : '#172033'}">★</span>
        <div class="mf-t"><b title="${e(p ? `${p.map} 지도` : '화성시 지도')}">${e(p ? `${p.map} 지도` : '화성시 지도')}</b>
          <div class="mf-row"><span class="sub"><b class="num">${n(f.tab)}</b>곳${f.tab !== 'all' ? ` · 전체 ${items.length}곳` : ''}</span>
          <span class="mf-sort" role="group" aria-label="정렬">${[['new', '최신순'], ['name', '이름순'], ['gu', '구별']].map(([k, l]) => `<button type="button" class="${f.sort === k ? 'on' : ''}" data-act="map-sort" data-sort="${k}">${l}</button>`).join('')}</span></div></div></div>
      <div class="mf-tabs" role="tablist">${tabs.map(([k, l]) => `<button type="button" role="tab" class="${f.tab === k ? 'on' : ''}" aria-selected="${f.tab === k}" data-act="map-tab" data-tab="${k}">${l} <span class="num">${n(k)}</span></button>`).join('')}</div>
      ${f.tab === 'month' ? `<div class="month-nav mf-month"><button class="icon-btn" type="button" data-act="map-month" data-d="-1" aria-label="이전 달">${I.back}</button><b class="num">${monthLabel(f.month)}</b><button class="icon-btn" type="button" data-act="map-month" data-d="1" aria-label="다음 달" style="transform:scaleX(-1)">${I.back}</button></div>` : ''}`;
  }

  /* ================= 일정 ================= */
  /** 직원마다 고정 색 (일정 점·이름표) */
  const STAFF_COLORS = ['#2563EB', '#E8590C', '#0E9384', '#7C4DDB', '#C2255C', '#2F9E62', '#B08800', '#475467'];
  const staffColor = name => { const i = S.staff().findIndex(s => s.name === name); return i < 0 ? '#9AA3B2' : STAFF_COLORS[i % STAFF_COLORS.length]; };
  /** 이름 앞 색 점 */
  const staffDot = name => (name ? `<span class="sdot" style="background:${staffColor(name)}"></span>` : '');
  /** 일정의 담당: 적어 둔 직원, 없으면 관련 사업체·기관 담당 */
  const evStaff = ev => ev.staff || (S.targetOf(ev) || {}).staff || '';
  function schedPage() {
    const f = ui.sched;
    const all = S.view().events.filter(x => !x.done);
    const n = name => all.filter(x => (name === '' ? true : name === '-' ? !evStaff(x) : evStaff(x) === name)).length;
    return `
      <div class="page-head">
        <div><h1 class="page-title">일정</h1><div class="page-desc">직원별로 일정을 적고, 추가·수정·삭제합니다. 사업체 방문, 면접 동행, 기관 행사 등.</div></div>
        <div class="inline"><button class="btn" type="button" data-act="ev-import">${I.folder} 엑셀·한글로 일정 불러오기</button><button class="btn btn-primary" type="button" data-act="new-event">+ 일정 등록</button></div>
      </div>
      ${calBar()}
      <section class="panel panel-pad st-board" aria-label="일정 칠판">
        <div class="st-head"><h2 class="section-title">일정 칠판 <span class="sub">한 줄로 쓰면 날짜·시간·종류·사업체를 알아서 나눠 넣어요</span></h2></div>
        <form class="st-row" data-form="st-add" autocomplete="off">
          <input class="input" id="stText" name="text" placeholder="예: 11/20~22 오후2시~4시 다온식품 면접 동행 · 내일 10시 매송면 행정복지센터 홍보" aria-label="일정 한 줄로 쓰기">
          <label class="check st-skip"><input type="checkbox" id="stSkip" checked>기간이면 주말 빼기</label>
          <button class="btn btn-primary" type="submit">등록</button>
        </form>
        <div id="stPrev" class="st-prev" aria-live="polite"></div>
        <p class="sub st-tip">오른쪽 달력에서 날짜를 <b>마우스로 끌면</b>(누른 채 옆 날짜로) 그 기간이 앞에 채워져요. 시간은 "10시", "오후 2시 반", "14:00~16:00"처럼, 날짜는 "11/20", "11월 20일", "내일", "다음주 수"처럼 써요.</p>
      </section>
      <div class="chips sched-who" role="tablist" aria-label="직원별 일정">
        <button type="button" class="chip ${f.who === '' ? 'on' : ''}" data-act="sched-who" data-who="">모든 직원 <span class="n">${n('')}</span></button>
        ${S.staffHere().map(s => `<button type="button" class="chip ${f.who === s.name ? 'on' : ''}" data-act="sched-who" data-who="${e(s.name)}" style="--c:${staffColor(s.name)}"><span class="dot"></span>${e(s.name)} <span class="n">${n(s.name)}</span></button>`).join('')}
        <button type="button" class="chip ${f.who === '-' ? 'on' : ''}" data-act="sched-who" data-who="-">팀 공통 <span class="n">${n('-')}</span></button>
      </div>
      <div class="sched">
        <section class="panel" id="evList"></section>
        <section class="panel cal-panel" id="calBox"></section>
      </div>`;
  }
  /* ---------- 구글 캘린더 ---------- */
  const calId = () => String(S.get().settings.calId || '').trim();
  const calOn = () => S.REMOTE && !!calId();
  /** 연결 없이도 한 건씩 넣는 '구글 캘린더에 추가' 주소 (구글이 일정 만들기 화면을 열어 준다) */
  function gcalUrl(ev) {
    const t = S.targetOf(ev);
    const d = String(ev.date || '').replace(/-/g, '');
    const m = String(ev.time || '').replace(/\s/g, '').match(/(오전|오후)?(\d{1,2})(?:[:시.](\d{1,2}))?/);
    let dates = `${d}/${U.addDays(ev.date, 1).replace(/-/g, '')}`;
    if (m && /\d/.test(ev.time || '')) {
      let h = +m[2]; const mi = +(m[3] || 0);
      if (m[1] === '오후' && h < 12) h += 12; if (!m[1] && h >= 1 && h <= 7) h += 12;
      const p2 = n => String(n).padStart(2, '0');
      dates = `${d}T${p2(h)}${p2(mi)}00/${d}T${p2(Math.min(23, h + 1))}${p2(mi)}00`;
    }
    const q = new URLSearchParams({ action: 'TEMPLATE', text: `${ev.type ? '[' + ev.type + '] ' : ''}${ev.title}`, dates, ctz: 'Asia/Seoul', details: [ev.memo, t ? '대상: ' + t.name : ''].filter(Boolean).join('\n'), location: (t && t.address) || '' });
    return 'https://calendar.google.com/calendar/render?' + q.toString();
  }
  /** 일정 화면 위의 연결 상태 줄 */
  function calBar() {
    if (calOn()) return `<div class="cal-bar on">${I.cal} <b>구글 캘린더와 연결됨</b><span class="sub">${e(S.get().settings.calName || calId())} · 여기서 일정을 추가·수정·삭제하면 캘린더에도 자동으로 반영돼요</span><a class="btn btn-sm" href="https://calendar.google.com/calendar/r?cid=${encodeURIComponent(calId())}" target="_blank" rel="noopener">구글 캘린더 열기</a></div>`;
    return `<div class="cal-bar">${I.cal} <b>구글 캘린더 연결 안 됨</b><span class="sub">${S.REMOTE ? (S.isAdmin() ? '데이터 관리 → 구글 캘린더에서 팀 캘린더를 연결하면 일정이 자동으로 들어가요.' : '관리자가 데이터 관리에서 연결하면 자동으로 들어가요.') : '팀 공유(구글 시트) 버전에서 연결할 수 있어요.'} 지금은 일정마다 ${I.cal} 버튼으로 한 건씩 넣을 수 있어요.</span>${S.REMOTE && S.isAdmin() ? '<a class="btn btn-sm btn-primary" href="#/data" data-act="cal-goto">연결하러 가기</a>' : ''}</div>`;
  }
  /** 데이터 관리: 자동 백업·아침 메일·자동 작업 (캘린더 외) */
  function linkPanel() {
    if (!S.REMOTE || !S.isAdmin()) return '';
    const st = S.get().settings;
    const on = (k, v = 'Y') => st[k] === v;
    return `<section data-dtab="connect" class="panel panel-pad link-panel">
      <h2 class="section-title">자동 백업 · 아침 메일</h2>
      <div class="lk"><h3>자동 백업 <span class="sub" id="gLastBackup">${st.lastBackup ? '마지막 ' + e(st.lastBackup) : ''}</span></h3>
        <p class="sub">자동 작업을 켜면 <b>매일 새벽 2시</b>에 시트 전체를 드라이브 "아르딤 취업지원 백업" 폴더에 복사해요 (30개 보관). 실수로 지워도 되살릴 수 있어요.</p>
        <div class="inline"><button class="btn" type="button" data-act="backup-now">지금 백업</button><button class="btn btn-ghost" type="button" data-act="backup-list">백업 목록</button><label class="check"><input type="checkbox" data-act="backup-toggle" ${on('backupOn', 'N') ? '' : 'checked'}>매일 자동 백업</label></div><div id="gBackups"></div></div>
      <div class="lk"><h3>아침 메일 ${on('mailOn') ? '<span class="badge success">켜짐</span>' : '<span class="badge">꺼짐</span>'}</h3>
        <p class="sub">평일 아침 8시에 각자에게 <b>오늘 일정 · 지난 미완료 · 재연락할 곳</b>을 메일로 보내요. <b>사람과 권한</b>에 넣은 <b>이름이 직원 이름과 같아야</b> 그 사람 일정이 들어가요.</p>
        <div class="inline"><label class="check"><input type="checkbox" data-act="mail-toggle" ${on('mailOn') ? 'checked' : ''}>아침 메일 보내기</label><button class="btn btn-ghost" type="button" data-act="mail-test">나에게 미리 보내기</button></div></div>
      <div class="lk lk-auto"><h3>자동 작업 <span id="gAuto">${on('autoOn') ? `<span class="badge success">켜짐</span>${st.autoBy ? ` <span class="sub">(${e(st.autoBy)} 계정으로 실행)</span>` : ''}` : '<span class="badge">꺼짐</span>'}</span></h3>
        <p class="sub">켜면 <b>15분마다 구글 캘린더 가져오기 · 새벽 2시 백업 · 평일 8시 아침 메일</b>이 사이트를 안 열어도 저절로 돌아가요. 켠 사람 계정으로 실행되니 관리자 한 명만 켜면 돼요.</p>
        <div class="inline"><button class="btn ${on('autoOn') ? '' : 'btn-primary'}" type="button" data-act="auto-on">${on('autoOn') ? '내 계정으로 다시 켜기' : '자동 작업 켜기'}</button>${on('autoOn') ? '<button class="btn btn-ghost" type="button" data-act="auto-off">끄기</button>' : ''}</div></div>
    </section>`;
  }
  /** 데이터 관리의 구글 캘린더 연결 칸 */
  function calPanel() {
    if (!S.REMOTE) return `<section data-dtab="connect" class="panel panel-pad"><h2 class="section-title">구글 캘린더 연결</h2><p class="sub" style="margin:8px 0 0">팀 공유(구글 시트·Apps Script) 버전에서 연결할 수 있어요. 이 브라우저 전용 버전에서는 일정마다 ${I.cal} 버튼으로 구글 캘린더에 한 건씩 넣을 수 있어요.</p></section>`;
    if (!S.isAdmin()) return '';
    return `<section data-dtab="connect" class="panel panel-pad cal-panel">
      <h2 class="section-title">구글 캘린더 연결 ${calOn() ? '<span class="badge success">연결됨</span>' : '<span class="badge">연결 안 됨</span>'}</h2>
      <ol class="steps-help">
        <li>구글 캘린더(calendar.google.com) 왼쪽 <b>다른 캘린더 +</b> → <b>새 캘린더 만들기</b> → 이름 예: "아르딤 직업지원팀"</li>
        <li>만든 캘린더의 <b>설정 및 공유</b> → <b>특정 사용자와 공유</b>에 팀원 계정을 넣고 권한을 <b>"일정 변경"</b>으로</li>
        <li>같은 화면 아래 <b>캘린더 통합 → 캘린더 ID</b>(…@group.calendar.google.com)를 복사해 아래에 붙여넣고 <b>연결 확인·저장</b></li>
        <li>지금까지 넣은 일정도 보내려면 <b>지금까지 일정 보내기</b> (최근 90일 이후 일정)</li>
      </ol>
      <div class="acc-add"><input class="input" id="calIdIn" value="${e(calId())}" placeholder="캘린더 ID (예: abc123@group.calendar.google.com)" aria-label="캘린더 ID" autocomplete="off">
        <button class="btn btn-primary" type="button" data-act="cal-check">연결 확인·저장</button>
        ${calOn() ? '<button class="btn" type="button" data-act="cal-push">지금까지 일정 보내기</button><button class="btn" type="button" data-act="cal-pull">캘린더에서 지금 가져오기</button><button class="btn btn-ghost" type="button" data-act="cal-off">연결 끊기</button>' : ''}</div>
      ${calOn() ? `<label class="check" style="margin-top:8px"><input type="checkbox" data-act="cal-pull-toggle" ${S.get().settings.calPull === 'N' ? '' : 'checked'}>구글 캘린더(휴대폰)에서 직접 넣은 일정도 사이트로 가져오기 <span class="sub">(일정 화면을 열 때, 그리고 자동 작업이 켜져 있으면 15분마다)</span></label>` : ''}
      ${calOn() ? `<p class="sub" style="margin:8px 0 0">연결된 캘린더: <b>${e(S.get().settings.calName || calId())}</b>. 일정을 추가·수정·삭제하면 자동으로 반영되고, 시간이 있으면 1시간짜리, 없으면 종일 일정으로 들어가요. 장소에는 사업체·기관 주소가 들어가요.</p>` : ''}
      <p class="sub" style="margin:6px 0 0">처음 연결하면 사이트를 다시 열 때 구글이 <b>"캘린더 권한 허용"</b>을 한 번 물어봐요. 팀원도 각자 한 번 허용해야 해요.</p>
    </section>`;
  }
  function evRow(ev) {
    const t = S.targetOf(ev);
    const d = U.dday(ev.date);
    const who = evStaff(ev);
    return `<div class="ev ${ev.done ? 'done' : ''}" style="--c:${staffColor(who)}">
      <input type="checkbox" aria-label="완료 표시" data-act="ev-toggle" data-id="${ev.id}" ${ev.done ? 'checked' : ''}>
      <div class="ev-when">${U.md(ev.date)} ${e(ev.time || '')}${ev.src === '구글 캘린더' ? ' <span class="badge gcal-src" title="구글 캘린더에서 넣은 일정">구글</span>' : ''}</div>
      <div style="min-width:0"><div class="ev-title"><span class="ev-who">${who ? e(who) : '팀 공통'}</span>${e(ev.title)}</div>
        <div class="ev-target">${t ? `<span data-act="open" data-kind="${ev.targetType}" data-id="${t.id}">${e(t.name)}</span> · ` : ''}${e(ev.type)}${ev.memo ? ' · ' + e(ev.memo) : ''}</div></div>
      <div class="inline">${ev.done ? '<span class="badge success">완료</span>' : `<span class="badge ${d.tone} num">${d.label}</span>`}${calOn() ? '' : `<a class="icon-btn gcal-btn" href="${e(gcalUrl(ev))}" target="_blank" rel="noopener" title="구글 캘린더에 추가" aria-label="구글 캘린더에 추가">${I.cal}</a>`}<button class="icon-btn" type="button" aria-label="일정 수정" title="수정" data-act="edit-event" data-id="${ev.id}">${I.edit}</button><button class="icon-btn ev-del" type="button" aria-label="일정 삭제" title="삭제" data-act="ev-del" data-id="${ev.id}">${I.close}</button></div>
    </div>`;
  }
  /** 일정 화면의 직원 칩으로 거른 일정 */
  const schedEvents = () => { const w = ui.sched.who; return S.view().events.filter(x => (w === '' ? true : w === '-' ? !evStaff(x) : evStaff(x) === w)); };
  function evList() {
    const f = ui.sched;
    const T = U.today();
    let evs = schedEvents().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    if (f.sel) evs = evs.filter(x => x.date === f.sel);
    const groups = f.sel ? [[U.dateKo(f.sel), evs.filter(x => f.showDone || !x.done)]] : [
      ['지난 일정 (완료 안 됨)', evs.filter(x => !x.done && x.date < T)],
      ['오늘', evs.filter(x => !x.done && x.date === T)],
      ['7일 이내', evs.filter(x => !x.done && x.date > T && U.diffDays(T, x.date) <= 7)],
      ['이후', evs.filter(x => !x.done && U.diffDays(T, x.date) > 7)],
      ...(f.showDone ? [['완료한 일정', evs.filter(x => x.done).reverse().slice(0, 30)]] : []),
    ];
    const body = groups.filter(([, l]) => l.length).map(([h, l]) => `<div class="ev-group"><h3>${e(h)} <span class="num">${l.length}</span></h3>${l.map(evRow).join('')}</div>`).join('');
    return `<div class="panel-pad" style="padding-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <h2 class="section-title">${f.who ? `${f.who === '-' ? '팀 공통' : e(f.who)} · ` : ''}${f.sel ? e(U.dateKo(f.sel)) + ' 일정' : '다가오는 일정'}</h2>
        <div class="inline"><button class="btn btn-sm btn-primary" type="button" data-act="new-event" data-date="${f.sel || ''}" ${f.who && f.who !== '-' ? `data-staff="${e(f.who)}"` : ''}>+ 추가</button>${f.sel ? '<button class="btn btn-sm" type="button" data-act="cal-clear">전체 일정 보기</button>' : ''}<label class="check"><input type="checkbox" data-act="ev-showdone" ${f.showDone ? 'checked' : ''}>완료 포함</label></div>
      </div>${body || `<div class="empty"><strong>${f.sel ? '이 날은 일정이 없습니다' : '예정된 일정이 없습니다'}</strong>사업체 방문이나 기관 행사를 등록해 보세요.<div><button class="btn btn-primary" type="button" data-act="new-event" data-date="${f.sel || ''}">+ 일정 등록</button></div></div>`}`;
  }
  /** 달력. f: {month, sel}, pick/move: 날짜 선택·달 이동 액션 이름 */
  function calendar(f = ui.sched, pick = 'cal-pick', move = 'cal-move') {
    const [y, m] = f.month.split('-').map(Number);
    const first = new Date(y, m - 1, 1);
    const start = new Date(y, m - 1, 1 - first.getDay());
    const T = U.today();
    const byDate = {};
    (f === ui.sched ? schedEvents() : S.view().events).forEach(x => { (byDate[x.date] ||= []).push(x); });
    let cells = '';
    for (let i = 0; i < 42; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const s = U.fmt(d);
      const evs = (byDate[s] || []).filter(x => !x.done);
      cells += `<button type="button" class="cal-day ${d.getMonth() !== m - 1 ? 'out' : ''} ${s === T ? 'today' : ''} ${s === f.sel ? 'sel' : ''}" data-act="${pick}" data-date="${s}" aria-label="${U.dateKo(s)} 일정 ${evs.length}건">
        ${d.getDate()}<span class="dots">${evs.slice(0, 3).map(x => `<i class="${x.date < T ? 'late' : ''}" style="background:${staffColor(evStaff(x))}"></i>`).join('')}</span></button>`;
    }
    return `<div class="cal"><div class="cal-head"><button class="icon-btn" type="button" data-act="${move}" data-d="-1" aria-label="이전 달">${I.back}</button><b class="num">${y}년 ${m}월</b><button class="icon-btn" type="button" data-act="${move}" data-d="1" aria-label="다음 달" style="transform:scaleX(-1)">${I.back}</button></div>
      <div class="cal-grid">${U.WD.map(w => `<div class="cal-dow">${w}</div>`).join('')}${cells}</div></div>`;
  }

  /* ================= 실적 ================= */
  /** 보기 범위 안의 직원들이 쓰는 실적 분류표 */
  function perfSets() {
    const sets = [...new Set(S.staff().map(st => S.perfSetOf(st.name)).filter(Boolean))];
    return sets.length ? sets : Object.keys(D.PERF_SETS);
  }
  /** 현장중심 전문인력: 실적 분류가 현장중심인 직원 */
  /** 지금 구역의 실적 분류표 (현장중심 = 현장중심직업재활센터, 고용공단 = 고용지원사업) */
  const perfSetNow = () => (window.DP && DP.setOfScope()) || GL.SET;
  const perfStaff = () => S.staff().filter(s => S.perfSetOf(s.name) === (ui.perf.set || GL.SET)).map(s => s.name);
  /** 한 달(또는 앞부분이 같은 기간) 실적 줄: 팀 전체. [{item, staff, people}] */
  function perfLines(prefix, set = ui.perf.set || GL.SET) {
    const st = S.get();
    return [...S.perfRows(prefix, st).filter(r => r.p.set === set).map(r => ({ item: r.p.item, staff: r.a.staff || '', ppl: S.pplOf(r.a), n: Number(r.a.people) || 1, key: r.a.targetId, d: r.d })),
      ...st.perfs.filter(p => p.set === set && (p.date || '').startsWith(prefix)).map(p => ({ item: p.item, staff: p.staff || '', ppl: S.pplOf(p), n: Number(p.people) || 1, key: U.orgKey(p.place), d: p.date }))];
  }
  /** 이번 달 종합: 항목별 월 목표 대비 실적 그래프(사람별 색) + 전문인력별 자세한 표 */
  function perfMonth(f) {
    const set = f.set, isGL = set === GL.SET, def = D.PERF_SETS[set], items = def.items;
    const g0 = GL.goal(), g = isGL ? g0 : { ...g0, baseYear: -1, months: 12, staffNeed: 0 };
    const months = Number(g.months) || 12, Y = +f.month.slice(0, 4);
    const curM = +f.month.slice(5, 7);
    const G = DP.goals(set, Y);
    const mT = (i, m = curM) => G.month(i, m);      // 월 목표: 연간 목표를 달마다 나눈 값 (다 더하면 연간 목표)
    const yT = i => G.year(i);
    const pros = perfStaff();
    const need = Math.max(Number(g.staffNeed) || 0, pros.length, isGL ? 3 : 1);
    const slots = [...pros, ...Array.from({ length: need - pros.length }, (_, k) => `충원 예정${need - pros.length > 1 ? ' ' + (k + 1) : ''}`)];
    const lines = perfLines(f.month);
    const ytd = perfLines(String(Y)).filter(l => l.d.slice(0, 7) <= f.month && (Y !== g.baseYear || +l.d.slice(5, 7) > 12 - months));
    // 실적 수 = 횟수 (직업상담 등은 받은 횟수, 현장중심 직업훈련은 훈련한 날짜 수, 사업체개발은 곳 수)
    const cnt = (list, i, who) => S.perfCount(who == null ? list : list.filter(l => l.staff === who), i).cnt;
    const sumC = (list, who) => items.reduce((a, i) => a + cnt(list, i, who), 0);
    // 이월: 그 해 첫 달부터 달마다 (이월 + 실적 - 월 목표)가 남으면 다음 달로 넘긴다
    const first = Y === g.baseYear ? 13 - months : 1;
    const yearAll = perfLines(String(Y));
    const carryIn = i => { if (!mT(i)) return 0; let c = 0; for (let m = first; m < curM; m++) c = Math.max(0, c + cnt(yearAll.filter(l => +l.d.slice(5, 7) === m), i) - (mT(i, m) || 0)); return c; };
    const cin = Object.fromEntries(items.map(i => [i, carryIn(i)]));
    const got = i => cnt(lines, i) + cin[i];                     // 인정 실적 = 이번 달 실적 + 지난달 이월
    const cout = i => (mT(i) ? Math.max(0, got(i) - mT(i)) : 0);
    const othersOf = (list, i) => S.perfCount(list.filter(l => !pros.includes(l.staff)), i).cnt;
    const others = items.reduce((a, i) => a + othersOf(lines, i), 0);
    const pc = (a, t) => (t ? Math.round(a / t * 100) : null);
    const tone = p => (p == null ? '' : p >= 100 ? 'done' : p >= 70 ? 'ok' : p >= 40 ? 'warn' : 'low');
    const parts = items.filter(i => mT(i)).map(i => Math.min(1, got(i) / mT(i)));
    const overall = parts.length ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length * 100) : 0;
    const totA = items.reduce((a, i) => a + cnt(lines, i), 0), totC = items.reduce((a, i) => a + cin[i], 0), totG = items.reduce((a, i) => a + Math.min(got(i), mT(i) || got(i)), 0), totT = items.reduce((a, i) => a + (mT(i) || 0), 0);
    const col = n => (pros.includes(n) ? staffColor(n) : '#C3C9D2');
    const chart = items.map(i => {
      const t = mT(i), a = got(i), max = Math.max(t || 0, a, 1), p = pc(a, t);
      const segs = (cin[i] ? `<i style="width:${cin[i] / max * 100}%;background:repeating-linear-gradient(45deg,#C9D3E0 0 6px,#E3E9F1 6px 12px)" title="지난달 이월 ${cin[i]}건"></i>` : '') + [...pros, ''].map(n => { const c = n ? cnt(lines, i, n) : othersOf(lines, i); return c ? `<i style="width:${c / max * 100}%;background:${n ? col(n) : '#9AA3B2'}" title="${e(n || '그 외')} ${c}건"></i>` : ''; }).join('');
      return `<div class="pm-row"><span class="pm-l">${e(i)}</span><div class="pm-track">${segs}${t ? `<b class="pm-goal" style="left:${t / max * 100}%" title="월 목표 ${t}건"></b>` : ''}</div><span class="pm-v num"><b>${a}</b> / ${t ?? '-'}건${cin[i] ? `<small>(이월 ${cin[i]})</small>` : ''} ${p != null ? `<em class="${tone(p)}">${p}%</em>` : ''}</span></div>`;
    }).join('');
    const head = `<tr><th>세부사업</th>${slots.map(n => `<th class="r"><span class="pm-dot" style="background:${col(n)}"></span>${e(n)}</th>`).join('')}${others ? '<th class="r"><span class="pm-dot" style="background:#9AA3B2"></span>그 외 직원</th>' : ''}<th class="r">이번 달</th><th class="r">이월<small>(지난달)</small></th><th class="r">인정 실적</th><th class="r">월 목표</th><th class="r">달성률</th><th class="r">이월<small>(다음 달)</small></th><th class="r">연 누적</th><th class="r">연 달성률</th></tr>`;
    const body = items.map(i => {
      const t = mT(i), a = cnt(lines, i), gi = got(i), p = pc(gi, t), ya = cnt(ytd, i), yt = yT(i), yp = pc(ya, yt);
      const oc = othersOf(lines, i);
      return `<tr><th>${e(i)}</th>${slots.map(n => { const c = cnt(lines, i, n); return `<td class="r num ${pros.includes(n) ? '' : 'sub'}">${pros.includes(n) ? (c ? `<b>${c}</b>` : '0') : '-'}</td>`; }).join('')}${others ? `<td class="r num sub">${oc || 0}</td>` : ''}
        <td class="r num">${a}</td><td class="r num ${cin[i] ? 'pm-cin' : 'sub'}">${cin[i] ? '+' + cin[i] : '-'}</td><td class="r num"><b>${gi}</b></td><td class="r num">${t ?? '-'}</td><td class="r">${p != null ? `<span class="gl-pill ${tone(p)}">${p}%</span>` : '-'}</td><td class="r num ${cout(i) ? 'pm-cout' : 'sub'}">${cout(i) ? '→ ' + cout(i) : '-'}</td><td class="r num">${ya} / ${yt ?? '-'}</td><td class="r">${yp != null ? `<span class="gl-pill ${tone(yp)}">${yp}%</span>` : '-'}</td></tr>`;
    }).join('');
    const foot = `<tr class="pm-tot"><th>합계</th>${slots.map(n => `<td class="r num">${pros.includes(n) ? `<b>${sumC(lines, n)}</b>` : '-'}</td>`).join('')}${others ? `<td class="r num">${others}</td>` : ''}<td class="r num">${totA}</td><td class="r num">${totC ? '+' + totC : '-'}</td><td class="r num"><b>${totA + totC}</b></td><td class="r num">${totT}</td><td class="r"><span class="gl-pill ${tone(overall)}">${overall}%</span></td><td class="r num">${items.reduce((a, i) => a + cout(i), 0) || '-'}</td><td class="r num">${sumC(ytd)} / ${items.reduce((a, i) => a + (yT(i) || 0), 0)}</td><td></td></tr>`;
    const yAll = sumC(yearAll.filter(l => Y !== g.baseYear || +l.d.slice(5, 7) >= first)), yTot = items.reduce((a, i) => a + (yT(i) || 0), 0), yPc = pc(yAll, yTot);
    const year = `<section class="panel panel-pad pm-year">
      <div><h2 class="section-title">${Y}년 최종 실적 <span class="sub">${e(def.mid)} · ${Y === g.baseYear ? `${first}~12월(${months}개월)` : '1~12월'} 전체</span></h2>
        <p class="sub" style="margin:4px 0 0">한 달 목표를 넘긴 실적은 다음 달로 이월돼요. 연간 최종 실적은 이월과 상관없이 실제 건수를 모두 더한 값이에요.</p></div>
      <div class="pm-year-num"><b class="num ${tone(yPc)}">${yAll}</b><span class="num">/ ${yTot}건</span>${yPc != null ? `<span class="gl-pill ${tone(yPc)}">${yPc}%</span>` : ''}</div>
      <div class="pm-year-bar"><i class="${tone(yPc)}" style="width:${Math.min(100, yPc || 0)}%"></i></div>
    </section>`;
    const tri = !isGL ? '' : `<section class="panel panel-pad pm-tri">
      <h2 class="section-title">연인원 / 실인원 / 횟수 <span class="sub">기관 실적표와 같은 모양 · ${monthLabel(f.month)} · 누적 · 연간 목표</span></h2>
      ${GL.triHtml(f.month)}
    </section>`;
    return `${year}${goalBox(f)}${tri}<section class="panel panel-pad pm">
      <div class="pm-head"><div><h2 class="section-title">${monthLabel(f.month)} 실적 종합 <span class="sub">${e(def.mid)} · 월 목표 = 연간 목표를 운영하는 달에 나눈 값(다 더하면 연간 목표) · 남은 실적은 다음 달로 이월</span></h2>
        <div class="pm-legend">${slots.map(n => `<span><i style="background:${col(n)}"></i>${e(n)}${pros.includes(n) ? ` <b class="num">${sumC(lines, n)}건</b>` : ''}</span>`).join('')}${others ? `<span><i style="background:#9AA3B2"></i>그 외 직원 <b class="num">${others}건</b></span>` : ''}<span class="pm-goal-key"><b class="pm-goal"></b>월 목표</span></div></div>
        <div class="pm-overall"><span>이번 달 종합 달성률</span><b class="num ${tone(overall)}">${overall}%</b><small class="num">${totA}건${totC ? ` + 이월 ${totC}건` : ''} / 목표 ${totT}건</small></div></div>
      <div class="pm-chart">${chart}</div>
      <div class="table-wrap"><table class="tbl pm-tbl"><thead>${head}</thead><tbody>${body}</tbody><tfoot>${foot}</tfoot></table></div>
      ${others ? `<p class="sub" style="margin:8px 0 0">${I.alert} 전문인력이 아닌 직원 이름으로 들어간 실적이 <b>${others}건</b> 있어요. 아래 실적표의 <b>담당</b> 칸에서 전문인력으로 바꾸면 사람별 칸에 들어가요.</p>` : ''}
      ${isGL && need > pros.length ? `<p class="sub" style="margin:8px 0 0">전문인력 ${need}명 중 ${pros.length}명이에요. 1인당 월 목표는 ${need}명 기준이에요. 새 직원은 데이터 관리 → 직원에서 소속을 '장애인개발원'으로 넣으면 이 표에 칸이 생겨요.</p>` : ''}
    </section>`;
  }
  /** 다른 구역 직원 이름으로 잘못 들어간 이 사업 실적 (예: 고용공단 담당자가 없을 때 넣은 것) → 옮기거나 지우기 */
  function perfWrongBox(f, pros) {
    const st = S.get(), wrongP = st.perfs.filter(p => p.set === f.set && S.perfSetOf(p.staff) !== f.set);
    const items = D.PERF_SETS[f.set].items;
    const wrongA = st.activities.filter(a => a.fromPerf === 'Y' && items.includes(a.perf) && S.perfSetOf(a.staff) !== f.set && !(D.PERF_SETS[S.perfSetOf(a.staff)] || { items: [] }).items.includes(a.perf));
    const n = wrongP.length + wrongA.length;
    if (!n) return '';
    return `<section class="panel panel-pad perf-wrong"><b>${I.alert} 담당자가 이 구역 직원이 아닌 실적 ${n}건</b> <span class="sub">(${[...new Set([...wrongP, ...wrongA].map(x => x.staff || '이름 없음'))].map(e).join(', ')} 이름으로 들어가 이 화면에 안 보여요)</span>
      <div class="inline" style="margin-top:8px">${pros.length ? `<select class="select sm" id="perfFixTo">${pros.map(x => `<option>${e(x)}</option>`).join('')}</select><button class="btn btn-sm btn-primary" type="button" data-act="perf-fix-move">이 직원으로 옮기기</button>` : '<span class="sub">위 담당자 칸에서 이 구역 담당자를 먼저 추가하면 옮길 수 있어요.</span>'}<button class="btn btn-sm btn-danger-ghost" type="button" data-act="perf-fix-del">모두 지우기</button></div></section>`;
  }
  /** 목표를 실적 화면에서 바로 넣고 고치기 */
  function goalBox(f) {
    const set = f.set, isGL = set === GL.SET, items = D.PERF_SETS[set].items, Y = +f.month.slice(0, 4);
    // 목표·세부사업은 대시보드에서만 고친다 (여기는 보기만, 고치면 바로 여기에 반영)
    const canEdit = false, G = DP.goals(set, Y), num = v => (v == null || v === '' ? '' : v);
    const inp = (i, k, v) => `<input class="input sm num goal-in" data-goal="${e(i)}" data-k="${k}" value="${num(v)}" placeholder="-" inputmode="numeric" ${canEdit ? '' : 'disabled'} aria-label="${e(i)} 목표">`;
    let head, body, top = '';
    if (isGL) {
      const g = GL.goal(), first = 13 - (Number(g.months) || 12);
      top = `<div class="inline goal-top"><label>기준 연도 <input class="input sm num" id="goalBaseYear" value="${g.baseYear}" style="width:70px" ${canEdit ? '' : 'disabled'}></label><label>기준 개월 수 <input class="input sm num" id="goalMonths" value="${g.months}" style="width:50px" ${canEdit ? '' : 'disabled'}></label><span class="sub">${g.baseYear}년은 ${first}~12월(${g.months}개월) 목표, 다음 해부터는 × 12 ÷ ${g.months}로 자동 계산</span></div>`;
      head = `<tr><th>세부사업</th><th class="r">연인원</th><th class="r">실인원</th><th class="r">횟수</th><th class="r sub">${Y}년 목표(횟수)</th><th class="r sub">${+f.month.slice(5, 7)}월 목표</th></tr>`;
      body = items.map(i => { const r = g.rows[i] || []; return `<tr><th>${e(i)}</th><td class="r">${inp(i, 0, r[0])}</td><td class="r">${inp(i, 1, r[1])}</td><td class="r">${inp(i, 2, r[2])}</td><td class="r num sub">${G.year(i) ?? '-'}</td><td class="r num sub">${G.month(i, +f.month.slice(5, 7)) ?? '-'}</td></tr>`; }).join('');
    } else {
      const m = DP.goalMap(set);
      head = `<tr><th>세부사업</th><th class="r">연간 목표(횟수)</th><th class="r sub">${+f.month.slice(5, 7)}월 목표</th></tr>`;
      body = items.map(i => `<tr><th>${e(i)}</th><td class="r">${inp(i, 0, m[i])}</td><td class="r num sub">${G.month(i, +f.month.slice(5, 7)) ?? '-'}</td></tr>`).join('');
    }
    const tot = items.reduce((a, i) => a + (G.year(i) || 0), 0);
    return `<details class="panel goal-box" ${f.goalOpen ? 'open' : ''}><summary data-act="goal-open"><b>목표</b> <span class="sub">${Y}년 연간 목표 합계 <b class="num">${U.num(tot)}</b>건 · 눌러서 보기 · 고치기는 대시보드에서</span></summary>
      <div class="goal-body">${top}
        <div class="table-wrap"><table class="tbl goal-tbl"><thead>${head}</thead><tbody>${body}</tbody></table></div>
        <div class="inline" style="justify-content:space-between;margin-top:8px"><span class="sub">빈칸은 '해당 없음'. 월 목표는 연간 목표를 달마다 나눠 다 더하면 연간 목표와 같아요.</span>${S.can('perf', 2) ? '<button class="btn btn-primary" type="button" data-act="dp-mgr-open">' + I.edit + ' 대시보드에서 세부사업·목표 고치기</button>' : ''}</div>
      </div></details>`;
  }
  function perfPage() {
    const f = ui.perf;
    f.set = perfSetNow(); // 현장중심 = 현장중심직업재활센터, 고용공단 = 고용지원사업
    const def = D.PERF_SETS[f.set];
    const pros = perfStaff();
    if (!pros.includes(f.who)) f.who = '';
    return `
      <div class="page-head">
        <div><h1 class="page-title">실적</h1><div class="page-desc">실적을 입력하고, 실적 보내기 탭에서 복지관 사업실적 시트로 보냅니다.${scopeNote()}</div></div>
      </div>
      <div class="toolbar perf-bar">
        <div class="month-nav"><button class="icon-btn" type="button" data-act="perf-month" data-d="-1" aria-label="이전 달">${I.back}</button><b class="num">${monthLabel(f.month)}</b><button class="icon-btn" type="button" data-act="perf-month" data-d="1" aria-label="다음 달" style="transform:scaleX(-1)">${I.back}</button></div>
        <span class="sub">${e(def.mid)} · 한 달 기준</span>
      </div>
      <nav class="hub-tabs perf-tabs" role="tablist" aria-label="실적 화면"><button type="button" role="tab" class="hub-tab hub-perf ${f.tab === 'sync' ? '' : 'on'}" aria-selected="${f.tab !== 'sync'}" data-act="perf-tab" data-tab="input">${I.perf}<span>실적</span><b class="num">${S.perfRows(f.month).filter(r => r.p.set === f.set).length + S.view().perfs.filter(p => p.set === f.set && (p.date || '').startsWith(f.month)).length}</b></button>${S.level('orgsync') >= 2 ? `<button type="button" role="tab" class="hub-tab hub-send ${f.tab === 'sync' ? 'on' : ''}" aria-selected="${f.tab === 'sync'}" data-act="perf-tab" data-tab="sync">${I.send}<span>실적 보내기</span><i class="sub hub-long">복지관 시트</i></button>` : ''}</nav>
      ${f.tab === 'sync' && S.level('orgsync') >= 2 ? '<div id="perfResults"></div>' : `
      ${R.secStaffBar()}
      ${perfWrongBox(f, pros)}
      ${perfMonth(f)}
      <section class="panel panel-pad perf-input">
        <h2 class="section-title">실적 입력 <span class="sub">${e(def.big)} › ${e(def.mid)} · 넣으면 아래 실적표의 그 항목 칸에 한 줄 추가돼요</span></h2>
        ${S.can('perf', 2) ? `<div class="pfi-cta"><button class="btn btn-primary" type="button" data-act="pfi-open">${I.folder} 파일로 여러 건 넣기</button><span class="sub">"직업상담 - 홍길동"처럼 파일 이름과 서류 내용을 읽어요. 현장중심·고용공단 한 번에.</span></div>` : ''}
        ${pros.length ? '' : `<div class="perf-nostaff">${I.alert} 이 구역(${e(def.mid)}) 담당자가 아직 없어서 실적을 넣을 수 없어요. 위 <b>담당자</b> 칸에 이름을 넣고 <b>+ 추가</b>를 누르면 바로 입력할 수 있어요.${S.isAdmin() ? '' : ' (담당자 추가는 관리자만 할 수 있어요)'}</div>`}
        <form class="perf-form" data-form="perf-add" autocomplete="off" ${pros.length ? '' : 'hidden'}>
          <label>사업날짜<input class="input" type="date" name="date" value="${f.lastDate && f.lastDate.startsWith(f.month) ? f.lastDate : f.month === U.today().slice(0, 7) ? U.today() : f.month + '-01'}" required></label>
          <label>끝 날짜 <span class="sub">(매일 나간 훈련 등)</span><input class="input" type="date" name="dateTo" title="비우면 하루만. 고르면 사업날짜부터 끝 날짜까지 날마다 한 줄씩 들어가요"></label>
          <label class="check pt-wk"><input type="checkbox" name="withWeekend">주말 포함</label>
          <label>세부사업명<select class="select" name="item">${def.items.map(i => `<option ${f.lastItem === i ? 'selected' : ''}>${e(i)}</option>`).join('')}</select></label>
          <label class="grow">사업체·기관 <span class="sub">(있는 곳이면 그 기록으로)</span><input class="input" name="name" list="ptNames" placeholder="비워도 돼요"></label>
          <label class="grow">참여자 <span class="sub">(이름, 여러 명은 쉼표)</span><input class="input" name="ppl" list="ptPeople" placeholder="예: 홍길동, 김철수" title="실인원·회차를 세는 데 써요. 사업체개발은 비워도 돼요"></label>
          <label>담당 전문인력<select class="select" name="staff">${pros.map(n => `<option ${n === (f.lastStaff || S.me()) ? 'selected' : ''}>${e(n)}</option>`).join('')}</select></label>
          <label>방식<select class="select" name="type">${D.ACT_TYPES.filter(t => t !== '발굴').map(t => `<option ${t === '방문' ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
          <label class="grow">내용·비고<input class="input" name="note"></label>
          <button class="btn btn-primary" type="submit">+ 표에 추가</button>
          <datalist id="ptPeople">${[...new Set([...S.get().perfs, ...S.get().activities].flatMap(r => S.pplOf(r)).concat((S.get().jobPeople || []).map(p => p.name), (S.get().clients || []).map(c => c.name)).filter(Boolean))].map(n => `<option value="${e(n)}">`).join('')}</datalist>
          <datalist id="ptNames">${[...new Set([...S.get().businesses.map(x => x.name), ...S.get().networks.map(x => x.name)])].map(n => `<option value="${e(n)}">`).join('')}</datalist>
        </form>
        <p class="sub" style="margin:8px 0 0"><b>실적은 이 화면에서 넣은 것만</b> 세요. 연락이력·사업체 개발·상세 화면에 남긴 기록은 실적에 들어가지 않아요. 사업체·기관 칸에 있는 곳 이름을 넣으면 그 곳 기록과도 이어져요.</p>
      </section>
      <div id="perfResults"></div>
      ${f.set !== GL.SET ? '' : `<details class="panel gl-year-box" ${f.glOpen ? 'open' : ''}><summary data-act="gl-open"><b>연간 목표 설정</b> <span class="sub">기준 실적(목표) 고치기 · 2026년(6개월)·2027년(12개월)</span></summary>${GL.panel(f.month, f.glMode, f.glYear)}</details>`}`}`;
  }
  /** 실적표: 세부사업 항목마다 칸을 나누고, 그 아래에 날짜순으로 한 줄씩. 칸을 고치면 바로 저장 */
  function perfResults() {
    const f = ui.perf;
    const def = D.PERF_SETS[f.set];
    const pros = perfStaff();
    const acts = S.perfRows(f.month).filter(r => r.p.set === f.set && (!f.who || r.a.staff === f.who));
    const mans = S.view().perfs.filter(p => p.set === f.set && (p.date || '').startsWith(f.month) && (!f.who || p.staff === f.who));
    const whoSel = (chg, id, cur) => `<select class="select sm pt-who" data-chg="${chg}" data-id="${id}" data-field="staff" aria-label="담당" style="border-left:4px solid ${staffColor(cur)}">${[...new Set([...pros, cur].filter(Boolean))].map(n => `<option ${n === cur ? 'selected' : ''}>${e(n)}</option>`).join('')}</select>`;
    const out = S.view().activities.filter(a => a.perf === '제외' && S.isPerfEntry(a) && S.perfDate(a).startsWith(f.month) && S.perfSetOf(a.staff) === f.set);
    const sheetRows = S.perfTable(f.month, f.set, true);
    const itemSel = (cur, chg, id, withOut) => `<select class="select sm pt-item" data-chg="${chg}" data-id="${id}" data-field="${chg === 'pa-field' ? 'perf' : 'item'}" aria-label="세부사업">${def.items.map(i => `<option ${i === cur ? 'selected' : ''}>${e(i)}</option>`).join('')}${withOut ? '<option value="제외">실적에서 빼기</option>' : ''}</select>`;
    const num = (chg, id, k, v) => `<input class="input sm pt-n" type="number" min="0" value="${e(v ?? '')}" data-chg="${chg}" data-id="${id}" data-field="${k}" placeholder="-" aria-label="${k}">`;
    const flash = id => (f.flash === id ? ' pt-new' : '');
    const actRow = ({ a, p, t, d }) => `<tr class="pt-row sc-row${flash(a.id)}" style="--sc:${staffColor(a.staff)}" data-row="${a.id}">
      <td>${itemSel(p.item, 'pa-field', a.id, true)}</td>
      <td><input class="input sm pt-date" type="date" value="${d}" data-chg="pa-field" data-id="${a.id}" data-field="date" aria-label="날짜" ${a.type === '발굴' && d !== a.date ? `title="입력한 날 ${a.date} · 실적은 최초 등록일 기준"` : ''}></td>
      <td class="pt-what">${t ? `<b class="link" data-act="open" data-kind="${a.targetType}" data-id="${t.id}">${e(t.name)}</b> <span class="meta">${a.targetType === 'net' ? '기관' : '사업체'} · ${e(a.type)}</span>` : ''}${S.NO_PEOPLE.has(p.item) ? '' : `<input class="input sm pt-ppl" value="${e(a.ppl || '')}" data-chg="pa-field" data-id="${a.id}" data-field="ppl" list="ptPeople" placeholder="참여자 (이름, 쉼표로 여러 명)" aria-label="참여자">`}<textarea class="input sm ct-txt" rows="1" data-chg="pa-field" data-id="${a.id}" data-field="content" aria-label="내용">${e(a.content || '')}</textarea></td>
      <td>${whoSel('pa-field', a.id, a.staff)}<div class="meta">방문·전화 기록</div></td>
      <td><button class="icon-btn" type="button" title="기록 삭제" aria-label="기록 삭제" data-act="act-del" data-id="${a.id}">${I.close}</button></td></tr>`;
    const manRow = m => `<tr class="pt-row man sc-row${flash(m.id)}" style="--sc:${staffColor(m.staff)}" data-row="${m.id}">
      <td>${itemSel(m.item, 'pf-field', m.id, false)}</td>
      <td><input class="input sm pt-date" type="date" value="${m.date}" data-chg="pf-field" data-id="${m.id}" data-field="date" aria-label="날짜"></td>
      <td class="pt-what"><div class="pt-place-row"><input class="pt-place" value="${e(m.place || '')}" data-chg="pf-field" data-id="${m.id}" data-field="place" placeholder="사업체·기관·이름" aria-label="사업체·기관"><span class="meta">직접 입력</span></div><input class="input sm pt-ppl" value="${e(m.ppl || '')}" data-chg="pf-field" data-id="${m.id}" data-field="ppl" list="ptPeople" placeholder="참여자 (이름, 쉼표로 여러 명)" aria-label="참여자"><textarea class="input sm ct-txt" rows="1" data-chg="pf-field" data-id="${m.id}" data-field="note" aria-label="내용·비고" placeholder="내용·비고">${e(m.note || '')}</textarea></td>
      <td>${whoSel('pf-field', m.id, m.staff)}<div class="meta">직접 입력</div></td>
      <td><button class="icon-btn" type="button" title="삭제" aria-label="삭제" data-act="perf-del" data-id="${m.id}">${I.close}</button></td></tr>`;
    let total = 0;
    const body = def.items.map(item => {
      const A = acts.filter(r => r.p.item === item), M = mans.filter(m => m.item === item);
      const rows = [...A.map(r => [r.d, actRow(r)]), ...M.map(m => [m.date, manRow(m)])].sort((x, y) => x[0].localeCompare(y[0])).map(x => x[1]);
      const c = S.perfCount([...A.map(r => ({ item, d: r.d, ppl: S.pplOf(r.a), n: Number(r.a.people) || 1, key: r.a.targetId })), ...M.map(m => ({ item, d: m.date, ppl: S.pplOf(m), n: Number(m.people) || 1, key: U.orgKey(m.place) }))], item);
      const places = new Set(A.filter(r => r.t).map(r => r.t.id)).size;
      total += rows.length;
      return `<tr class="pt-grp ${rows.length ? '' : 'zero'}"><th colspan="5"><span class="pt-gname">${e(item)}</span><span class="pt-gcount num">${rows.length ? (c.yeon == null ? `${c.cnt}건` : `연 ${c.yeon} · 실 ${c.sil} · 횟수 ${c.cnt}`) : '0건'}${places ? ` · ${places}곳` : ''}</span><button class="btn btn-sm pt-gadd" type="button" data-act="pt-add" data-item="${e(item)}">+ 이 항목에 추가</button></th></tr>
        ${rows.join('') || `<tr class="pt-none"><td colspan="5">이 달 기록 없음</td></tr>`}`;
    }).join('');
    return `<section class="panel pt">
        <div class="panel-pad perf-actions">
          <h2 class="section-title">${monthLabel(f.month)} 실적표 <span class="sub num">${total}건</span></h2>
          <div class="chips">${['', ...pros].map(n => `<button type="button" class="chip ${f.who === n ? 'on' : ''}" data-act="perf-who" data-who="${e(n)}">${n ? `<span class="dot" style="background:${staffColor(n)}"></span>${e(n)}` : '전체'}</button>`).join('')}</div>
          <div class="inline">
            <label class="check"><input type="checkbox" data-act="perf-no" ${f.withNo ? 'checked' : ''}>연번 포함해서 복사</label>
            <button class="btn btn-primary" type="button" data-act="perf-copy" ${sheetRows.length ? '' : 'disabled'}>${I.copy}구글 시트용 복사 (${sheetRows.length}줄)</button><button class="btn" type="button" data-act="perf-xlsx" ${sheetRows.length ? '' : 'disabled'}>엑셀로 받기</button>${S.level('orgsync') >= 2 ? `<button class="btn btn-primary" type="button" data-act="org-sync" title="이 달 실적을 복지관 사업실적 시트(실적(일반)·실적(기타))에 바로 적어요">${I.send} 복지관 실적 시트로 보내기</button>` : ''}
          </div>
        </div>
        <div class="table-wrap"><table class="tbl pt-tbl">
          <colgroup><col style="width:210px"><col style="width:160px"><col><col style="width:150px"><col style="width:44px"></colgroup>
          <thead><tr><th>세부사업</th><th>날짜</th><th>사업체·기관 / 내용</th><th>담당</th><th></th></tr></thead>
          <tbody>${body}</tbody></table></div>
        <p class="sub perf-help">칸을 고치면 바로 저장돼요. 세부사업 칸을 바꾸면 그 항목으로 옮겨지고, "실적에서 빼기"를 고르면 빠져요. 구글 시트 <b>실적(기타)</b>에는 위 <b>구글 시트용 복사</b>로 붙여 넣으세요(같은 날·같은 항목 기록은 한 줄로 묶여요).</p>
        ${out.length ? `<details class="pd-grp pd-out"><summary><b>실적에서 뺀 기록</b> <span class="num">${out.length}건</span></summary><div class="table-wrap"><table class="tbl pd-tbl"><tbody>${out.map(a => { const t = S.find(a.targetType, a.targetId); return `<tr><td class="num nowrap">${a.date}</td><td>${t ? `<b class="link" data-act="open" data-kind="${a.targetType}" data-id="${t.id}">${e(t.name)}</b>` : ''} <span class="sub">${e(a.type)}</span></td><td class="wrap">${e(a.content || '')}</td><td><select class="select sm" data-chg="pa-field" data-id="${a.id}" data-field="perf"><option value="제외" selected>빠져 있음</option>${def.items.map(i => `<option>${e(i)}</option>`).join('')}</select></td></tr>`; }).join('')}</tbody></table></div></details>` : ''}
      </section>`;
  }
  /** 구글 시트에 붙여넣을 탭 구분 글 */
  function perfTsv() {
    const f = ui.perf;
    const clean = v => String(v ?? '').replace(/[\t\n\r]+/g, ' ');
    return S.perfTable(f.month, f.set, true).map((r, i) => [...(f.withNo ? [i + 1] : []), r.date, r.big, r.mid, r.item, r.people, r.newPeople, r.round, r.note].map(clean).join('\t')).join('\n');
  }

  /* ================= 데이터 관리 ================= */
  /** 사용자별 메뉴 권한 { 이메일: { 메뉴: 'none'|'view'|'edit'|'full' } } */
  function permsAll() { try { return JSON.parse(S.get().settings.perms || '{}') || {}; } catch { return {}; } }
  /** 바깥 계정: 복지관(시트 주인과 같은 주소) 구글 계정이 아닌 사람. 기본으로 업체 정보 보기만 */
  const isOut = email => { const o = String(S.accessInfo().owner || '').split('@')[1]; return !!o && String(email || '').split('@')[1] !== o; };
  const permBase = (email, menu) => (isOut(email) ? D.OUT_PERMS[menu] || 'none' : menu === 'map' ? 'view' : 'full');
  const permOf = (email, menu) => (permsAll()[email] || {})[menu] || permBase(email, menu);
  function permSummary(email) {
    const p = permsAll()[email] || {};
    const diff = D.PERM_MENUS.filter(([k]) => p[k] && p[k] !== permBase(email, k));
    if (!diff.length) return isOut(email) ? '바깥 계정 기본 (업체 정보 보기만)' : '전부 허용';
    const L = Object.fromEntries(D.PERM_LEVELS);
    return diff.map(([k, l]) => `${l} ${L[p[k]]}`).join(' · ');
  }
  function permPanel(email) {
    const L = D.PERM_LEVELS;
    return `<li class="acc-perm"><div class="perm-presets"><span class="sub">한 번에:</span>
        <button class="btn btn-sm" type="button" data-act="acc-preset" data-email="${e(email)}" data-preset="full">전부 허용</button>
        <button class="btn btn-sm" type="button" data-act="acc-preset" data-email="${e(email)}" data-preset="edit">삭제만 막기</button>
        <button class="btn btn-sm" type="button" data-act="acc-preset" data-email="${e(email)}" data-preset="view">보기만</button></div>
      ${isOut(email) ? '<p class="notice" style="margin:8px 0">복지관 계정이 아니에요. 위 버튼은 업체 정보 메뉴에만 적용되고, <b>이용자·업무도구·실적·구매</b>처럼 개인정보나 돈이 있는 메뉴는 아래에서 하나씩 골라야 열려요.</p>' : ''}
      <div class="perm-grid">${D.PERM_MENUS.map(([k, l]) => `<label class="perm-cell lv-${k === 'map' && permOf(email, k) === 'view' ? 'full' : permOf(email, k)}"><span>${l}</span><select class="select sm" data-chg="acc-perm" data-email="${e(email)}" data-menu="${k}" aria-label="${e(l)} 권한">${(k === 'map' ? L.slice(0, 2) : L).map(([v, t]) => `<option value="${v}" ${permOf(email, k) === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`).join('')}</div>
      <p class="sub" style="margin:6px 0 0">숨김 = 메뉴가 안 보여요 · 보기만 = 볼 수만 있어요 · 등록·수정 = 삭제만 못 해요 · 삭제까지 = 전부. 구글 시트 서버에서도 같은 기준으로 막고, 그 사람 화면에는 1분 안에 반영돼요.</p></li>`;
  }
  /** 계정 이메일 → 이름 (설정 '계정 이름') */
  function accNames() { const v = S.get().settings.accNames; if (v && typeof v === 'object') return v; try { return JSON.parse(v || '{}') || {}; } catch { return {}; } }
  const accName = email => accNames()[String(email || '').toLowerCase()] || '';
  /** 계정 보여 주기: 구글은 메일, 카카오는 '카카오 계정' */
  const idLabel = x => (/^kakao:/.test(String(x || '')) ? '카카오 계정' : String(x || ''));
  const nameIn = email => `<input class="input sm acc-name" list="accStaffList" value="${e(accName(email))}" placeholder="이름 넣기" data-chg="acc-name" data-email="${e(email)}" aria-label="${e(email)} 이름">`;
  function accRows() {
    const st = S.get().settings;
    const split = v => String(v || '').toLowerCase().split(/[\s,;]+/).filter(x => x.includes('@') || /^kakao:\d+$/.test(x));
    const admins = split(st.admins), members = split(st.members);
    return [...new Set([...admins, ...members])].map(email => ({ email, admin: admins.includes(email) }));
  }
  /** 사람·권한 맨 위: 들어오기 요청 · 승인제 · 막은 계정 */
  function accessRequests() {
    const st = S.get().settings;
    const js = v => { if (v && typeof v === 'object') return v; try { return JSON.parse(v || '{}') || {}; } catch { return {}; } };
    const all = Object.entries(js(st.requests)).sort((a, b) => (b[1].at || 0) - (a[1].at || 0));
    const reqs = all.filter(([, r]) => r.status !== 'rejected'), rejected = all.filter(([, r]) => r.status === 'rejected');
    const blocked = String(st.blocked || '').split(/[\s,;]+/).filter(x => x.includes('@') || /^kakao:/.test(x));
    const on = st.approval === 'Y';
    const when = t => { const d = new Date(t); return isNaN(d) ? '' : `${d.getMonth() + 1}.${d.getDate()} ${U.pad(d.getHours())}:${U.pad(d.getMinutes())}`; };
    const btn = (email, r, what, label, cls = '', role = '') => `<button class="${cls}" type="button" data-act="acc-decide" data-do="${what}" ${role ? `data-role="${role}"` : ''} data-email="${e(email)}" data-name="${e(r.name || '')}">${label}</button>`;
    return `<section data-dtab="people" class="acc-req">
      <div class="acc-req-head"><h2 class="acc-h">가입 신청 <span class="num">${reqs.length}</span></h2>
        <label class="switch"><input type="checkbox" data-act="acc-approval" ${on ? 'checked' : ''}><span class="switch-ui" aria-hidden="true"></span><span>받아 준 사람만 들어오기</span></label></div>
      <p class="acc-mode">${on ? '지금은 <b>받아 준 계정만</b> 들어올 수 있어요. 처음 온 사람은 로그인한 뒤 가입 신청서를 보내고, 여기서 받아 주면 바로 들어와요.' : '지금은 <b>복지관 계정 누구나</b> 들어올 수 있어요. 켜면 받아 준 사람만 들어오고, 나머지는 가입 신청서를 보내게 돼요. (켤 때 지금 쓰는 사람과 이름이 있는 계정은 자동으로 받아 둬요)'}</p>
      ${reqs.length ? `<ul class="req-list">${reqs.map(([email, r]) => `<li class="req">
          <div class="req-who">
            <p class="req-name"><b>${e(r.name || '')}</b>${r.org ? ` <span class="req-org">${e(r.org)}</span>` : ''}<span class="req-at num">${when(r.at)}</span></p>
            <p class="req-id">${e(idLabel(email))}${r.phone ? ` · <a href="tel:${e(r.phone)}">${e(r.phone)}</a>` : ''}</p>
            ${r.reason || r.note ? `<p class="req-note">${e(r.reason || r.note)}</p>` : ''}
            ${isOut(email) ? '<p class="req-out">바깥 계정 · 받아 주면 업체 정보만 볼 수 있어요. 더 열려면 아래 사람과 권한의 메뉴 권한에서 골라 주세요.</p>' : ''}
          </div>
          <div class="req-acts">${btn(email, r, 'allow', '받아 주기', 'acc-btn primary', 'user')}${btn(email, r, 'reject', '거절', 'acc-btn')}${btn(email, r, 'block', '차단', 'acc-btn danger')}</div>
        </li>`).join('')}</ul>
      <p class="req-after">받아 주면 일반 직원이 되고, 신청한 사람에게 메일이 가요. 관리자 권한은 아래 '사람과 권한'에서 최종 관리자가 줘요.</p>` : '<p class="req-empty">기다리는 가입 신청이 없어요.</p>'}
      ${rejected.length ? `<details class="req-blocked"><summary>거절한 신청 <span class="num">${rejected.length}</span></summary><ul>${rejected.map(([x, r]) => `<li><span>${e(r.name || '')}${r.org ? ` · ${e(r.org)}` : ''} · ${e(idLabel(x))}${r.why ? ` <span class="sub">(${e(r.why)})</span>` : ''}</span>${btn(x, r, 'dismiss', '목록에서 지우기', 'btn-ghost')}</li>`).join('')}</ul></details>` : ''}
      <div class="req-contact"><label for="contactPhone">문의 전화번호 <span class="sub">막힌 화면·거절 화면에 '복지관에 전화하기'로 보여요</span></label><div class="inline"><input class="input sm" id="contactPhone" type="tel" inputmode="tel" value="${e(st.contactPhone || '')}" placeholder="예: 031-000-0000"><button class="btn btn-sm" type="button" data-act="contact-save">저장</button></div></div>
      ${blocked.length ? `<details class="req-blocked"><summary>막은 계정 <span class="num">${blocked.length}</span></summary><ul>${blocked.map(x => `<li><span>${e(accName(x) ? accName(x) + ' · ' : '')}${e(idLabel(x))}</span><button class="btn btn-sm btn-ghost" type="button" data-act="acc-decide" data-do="unblock" data-email="${e(x)}">막기 풀기</button></li>`).join('')}</ul></details>` : ''}
    </section>`;
  }
  /** 관리자 권한을 주고 거둘 수 있는 사람: 최종 관리자(시트 소유자). 소유자를 알 수 없으면 관리자 누구나 (서버와 같은 기준) */
  const canGrant = () => { const a = S.accessInfo(), o = String(a.owner || '').toLowerCase(); return !o || String(a.me || '').toLowerCase() === o; };
  /** 사람과 권한: 시안 '권한 주기'. 사람마다 카드 한 줄, 메뉴 권한은 관리자 누구나 */
  function peoplePanel() {
    const st = S.get().settings, acc = S.accessInfo(), top = canGrant();
    const owner = String(acc.owner || '').toLowerCase();
    const info = (() => { try { return JSON.parse(st.accInfo || '{}') || {}; } catch { return {}; } })();
    const rows = accRows().filter(r => r.email !== owner);
    const person = r => {
      const i = info[r.email] || {}, extra = [i.org, i.phone].filter(Boolean).join(' · ');
      return `<li class="person">
          <div class="person-who">${nameIn(r.email)}
            <p class="person-id">${e(idLabel(r.email))}${r.email === acc.me ? ' (나)' : ''}${isOut(r.email) ? ' <span class="badge outline">바깥 계정</span>' : ''}${extra ? ` · ${e(extra)}` : ''}</p>
            <p class="person-sum">${r.admin ? '모든 메뉴' : e(permSummary(r.email))}</p>
          </div>
          <span class="role ${r.admin ? 'admin' : 'user'}">${r.admin ? '관리자' : '일반 직원'}</span>
          <div class="person-acts">
            ${top ? `<button type="button" class="acc-btn ${r.admin ? '' : 'primary'}" data-act="acc-role" data-email="${e(r.email)}" data-to="${r.admin ? 'user' : 'admin'}">${r.admin ? '관리자 권한 거두기' : '관리자 권한 주기'}</button>` : ''}
            ${r.admin ? '' : `<button type="button" class="acc-btn ${ui.accOpen === r.email ? 'on' : ''}" data-act="acc-perm-open" data-email="${e(r.email)}" aria-expanded="${ui.accOpen === r.email}">메뉴 권한</button>`}
            ${r.admin && !top ? '' : `<button type="button" class="icon-btn" data-act="acc-del" data-email="${e(r.email)}" aria-label="${e(r.email)} 빼기" title="목록에서 빼기">${I.close}</button>`}
          </div>
        </li>${!r.admin && ui.accOpen === r.email ? permPanel(r.email) : ''}`;
    };
    return `<section data-dtab="people" class="acc-req acc-people">
      <h2 class="acc-h">사람과 권한</h2>
      <p class="acc-mode">지금 로그인: <b>${e(acc.me || '(구글이 계정을 알려 주지 않음)')}</b> · ${top && owner ? '최종 관리자' : '관리자'}. 목록에 한 명이라도 있으면 <b>목록에 있는 사람만</b> 들어올 수 있고, 비어 있으면 복지관 계정 누구나 들어와요.</p>
      <ul class="people-list">
        ${owner ? `<li class="person owner">
          <div class="person-who">${nameIn(owner)}<p class="person-id">${e(owner)} · 시트 소유자 · 항상 관리자</p></div>
          <span class="role top">최종 관리자</span>
        </li>` : ''}
        ${rows.map(person).join('')}
        ${rows.length ? '' : '<li class="person empty">아직 추가한 사람이 없어요.</li>'}
      </ul>
      <p class="req-after">${owner ? '최종 관리자만 권한을 주고 거둘 수 있어요.' : '시트 소유자를 알 수 없어 관리자 누구나 권한을 주고 거둘 수 있어요.'}</p>
      <datalist id="accStaffList">${S.staff().map(x => `<option value="${e(x.name)}">`).join('')}</datalist>
      <div class="acc-add"><input class="input acc-name" id="accNewName" list="accStaffList" autocomplete="off" placeholder="이름 (예: 김정배)" aria-label="추가할 사람 이름"><input class="input" id="accNew" type="email" inputmode="email" autocomplete="off" placeholder="추가할 구글 계정 이메일 (예: ardim169@ardim.or.kr)" aria-label="추가할 이메일"><button class="acc-btn primary" type="button" data-act="acc-add">+ 추가</button></div>
    </section>`;
  }
  /* ================= 데이터 관리 = 수납함: 사람·권한 / 연결(API) / 요금·결제 / 백업·정리 / 점검 ================= */
  const DATA_TABS = [['people', '', '사람·권한'], ['connect', '', '연결(API)'], ['cost', '', '요금·결제'], ['backup', '', '백업·정리'], ['check', '', '점검']];
  const cfg = () => window.APP_CONFIG || {};
  const ok = (on, yes = '연결됨', no = '꺼짐') => (on ? `<span class="badge success">${yes}</span>` : `<span class="badge">${no}</span>`);
  const ext = (href, label) => (href ? `<a href="${e(href)}" target="_blank" rel="noopener">${e(label)} ↗</a>` : '');
  /** 어디에 무엇이 연결돼 있나 (열쇠 값은 보여 주지 않고, 어디에 보관돼 있는지만) */
  function connMap() {
    const st = S.get().settings, c = cfg(), web = !!c.clientId, gcp = 'ardim-jobs';
    const rows = [
      ['구글 로그인', '앱에 들어갈 때 (복지관 계정은 바로, 바깥 계정은 가입 신청)', '구글 클라우드 ' + gcp + ' · OAuth 클라이언트 (비밀값 없음)', web ? ok(true, '사용 중') : '<span class="sub">공유 사이트는 구글이 직접</span>', ext(`https://console.cloud.google.com/apis/credentials?project=${gcp}`, '설정')],
      ['팀 구글 시트', '모든 기록 저장 (사업체·연락·일정·실적·이용자…)', '시트 공유 권한 (복지관 계정 편집자)', ok(S.REMOTE, '연결됨', '이 브라우저에만 저장'), c.dbSheet ? ext(`https://docs.google.com/spreadsheets/d/${c.dbSheet}/edit`, '시트 열기') : ''],
      ['Apps Script 서버', '저장·불러오기, AI 대신 호출, 캘린더·메일·백업 자동 작업', 'Apps Script 프로젝트 (AI 키는 여기 "스크립트 속성"에)', ok(S.REMOTE), c.scriptId ? ext(`https://script.google.com/home/projects/${c.scriptId}/edit`, '프로젝트') : ''],
      ['Google Sheets API', '고용공단 → 고용지원 업무판 · 직업평가 기록지', '로그인한 사람 출입증 (따로 키 없음)', web ? ok(true, '사용 중') : '<span class="sub">앱에서만</span>', ext(`https://console.cloud.google.com/apis/library/sheets.googleapis.com?project=${gcp}`, 'API 상태')],
      ['Claude AI', '사업체 기초 조사 · 3줄 요약 · 업무판 AI 초안', S.REMOTE ? 'Apps Script 스크립트 속성 (브라우저에는 없음)' : '이 브라우저', ok(AI.available(), '사용 중'), ext('https://console.anthropic.com', '콘솔')],
      ['브이월드 지도', '지도 배경(한글 지도) · 주소로 위치 찾기', '팀 시트 설정', ok(!!st.vworldKey, '사용 중', '키 없음 (기본 지도)'), ext('https://www.vworld.kr/dev/v4dv_apikey_s001.do', '키 관리')],
      ['구글 캘린더', '일정 보내기·가져오기', '팀 시트 설정 (캘린더 ID)', ok(calOn()), ext('https://calendar.google.com', '캘린더')],
      ['구글 드라이브', '매일 자동 백업 · 달별 정리 파일', '자동 작업을 켠 관리자 계정', ok(st.autoOn === 'Y' || !!st.archiveFolderId, '사용 중'), st.archiveFolderId ? ext(`https://drive.google.com/drive/folders/${st.archiveFolderId}`, '정리 폴더') : ''],
      ['Gmail', '평일 아침 메일 (오늘 일정·재연락)', '자동 작업을 켠 관리자 계정', ok(st.mailOn === 'Y', '켜짐'), ''],
      ['Firebase 호스팅', '앱 주소 ardim-jobs.web.app (휴대폰 설치 앱)', 'GitHub "live" 갈래에 올리면 자동 반영 (열쇠 파일 없이 연동)', web ? ok(true, '사용 중') : '', ext(`https://console.firebase.google.com/project/${gcp}/overview`, '콘솔')],
      ['GitHub', '프로그램 코드 보관 · 자동 올리기', '저장소 (공개 · 개인정보 없음)', ok(true, '사용 중'), ext('https://github.com/ardim170-hub/-', '저장소')],
      ['카카오맵 · 전화 · 문자', '현장 모드 길찾기, 바로 전화', '키 없음 (링크만 열어 줌)', ok(true, '사용 중'), ''],
      ['기본 지도 (오픈스트리트맵·항공사진)', '브이월드 키가 없을 때 지도 배경', '키 없음', ok(true, '사용 중'), ''],
    ];
    return `<section data-dtab="connect" class="panel panel-pad conn-map">
      <h2 class="section-title">연결 지도 <span class="sub">사이트가 바깥 서비스와 어디서 이어지는지 한눈에. 열쇠(키) 값은 여기 보이지 않고, 보관 위치만 적었어요</span></h2>
      <div class="table-wrap"><table class="tbl conn-tbl"><thead><tr><th>연결</th><th>어디에 쓰나</th><th>열쇠·권한 보관</th><th>상태</th><th>관리</th></tr></thead>
      <tbody>${rows.map(r => `<tr><td><b>${e(r[0])}</b></td><td>${e(r[1])}</td><td class="sub">${e(r[2])}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</tbody></table></div>
    </section>`;
  }
  /** 요금·결제: 돈이 나갈 수 있는 곳과 확인하는 곳 */
  function costPanel() {
    const gcp = 'ardim-jobs';
    const rows = [
      ['Claude AI (Anthropic)', '쓴 만큼 유료', 'warn', 'AI 버튼을 누를 때마다 조금씩 (요약 1번에 몇 원~수십 원 수준). <b>돈이 나갈 수 있는 곳은 사실상 여기 하나</b>예요. 콘솔 Billing에서 카드·잔액·월 한도를 관리해요.', 'https://console.anthropic.com/settings/billing', '결제·한도'],
      ['Firebase (앱 주소)', '무료 (Spark 요금제)', 'success', '결제 카드가 연결돼 있지 않아요. 무료 한도(저장 10GB, 하루 전송 360MB)를 넘으면 청구되는 대신 잠시 멈춰요. 지금 앱 크기 약 1MB라 한도의 일부만 써요.', `https://console.firebase.google.com/project/${gcp}/usage`, '사용량'],
      ['구글 클라우드 ardim-jobs', '무료', 'success', '로그인·Apps Script API·Sheets API만 켜져 있고 모두 무료 API예요. 결제 계정을 연결하지 않으면 청구될 일이 없어요.', `https://console.cloud.google.com/billing/linkedaccount?project=${gcp}`, '결제 계정 확인'],
      ['구글 워크스페이스 (시트·Apps Script·캘린더·드라이브·Gmail)', '복지관 계정에 포함', 'success', '추가 요금 없음. 하루 실행 횟수 같은 사용 한도만 있어요.', '', ''],
      ['브이월드', '무료', 'success', '국토교통부 공공 서비스. 하루 사용 한도만 있어요.', '', ''],
      ['GitHub', '무료', 'success', '공개 저장소 · 자동 올리기(Actions)도 무료 범위.', '', ''],
      ['카카오맵 · 오픈스트리트맵', '무료', 'success', '링크·지도 그림만 쓰고 키가 없어요.', '', ''],
    ];
    return `<section data-dtab="cost" class="panel panel-pad cost-panel">
      <h2 class="section-title">요금·결제 <span class="sub">어디서 돈이 나갈 수 있는지, 어디서 확인하는지</span></h2>
      <div class="cost-sum"><b>요약</b> 이 사이트는 거의 무료로 돌아가요. 유료는 <b>Claude AI 하나</b>(쓴 만큼)이고, 나머지는 무료이거나 복지관 구글 계정에 포함돼 있어요.</div>
      <div class="table-wrap"><table class="tbl cost-tbl"><thead><tr><th>서비스</th><th>요금</th><th>설명</th><th>확인</th></tr></thead>
      <tbody>${rows.map(r => `<tr><td><b>${e(r[0])}</b></td><td><span class="badge ${r[2]}">${e(r[1])}</span></td><td class="sub">${r[3]}</td><td>${ext(r[4], r[5])}</td></tr>`).join('')}</tbody></table></div>
      <p class="sub" style="margin:10px 0 0">AI 요금이 걱정되면 Anthropic 콘솔에서 <b>월 사용 한도</b>를 정해 두세요. 한도에 닿으면 AI 버튼만 잠시 멈추고, 나머지 기능은 그대로 돼요.</p>
    </section>`;
  }
  function dataPage() {
    const st = S.get();
    const admin = S.isAdmin();
    const acc = S.accessInfo();
    return `
      <div class="page-head"><div><h1 class="page-title">${(DATA_TABS.find(x => x[0] === ui.dataTab) || [, '', '데이터 관리'])[2]} <span class="badge outline num" title="프로그램 버전">버전 ${e(window.APP_VERSION || '개발용')}</span></h1><div class="page-desc">${S.REMOTE ? '팀 공유 모드입니다. 모든 데이터는 구글 시트에 저장되고 팀원과 함께 봅니다.' : '데이터는 지금 쓰는 브라우저에만 저장됩니다. 정기적으로 엑셀로 백업하세요.'}</div></div></div>
      ${S.REMOTE && !admin ? `<div class="notice">설정(직원 목록, 바로가기, AI 키, 엑셀로 전체 교체 등)은 <b>관리자${acc.owner ? ` (${e(acc.owner)})` : ''}</b>만 바꿀 수 있습니다. 사업체·담당자·실적·명령부 등록과 수정은 그대로 할 수 있어요.<br><span class="sub">내 계정: <b>${e(acc.me || '(구글이 계정을 알려 주지 않음)')}</b> · 관리자가 되어야 한다면 이 주소를 관리자에게 알려 주세요.</span></div>` : ''}
      <div class="data-grid" data-on="${ui.dataTab}">
        ${connMap()}
        ${costPanel()}
        ${calPanel()}
        ${linkPanel()}
        ${S.REMOTE && admin ? accessRequests() : ''}
        ${S.REMOTE && admin ? peoplePanel() : ''}
        <section data-dtab="backup" class="panel panel-pad">
          <h2 class="section-title">현재 데이터</h2>
          <div class="stat-line"><span>사업체 <b>${st.businesses.length}</b></span><span>네트워크 <b>${st.networks.length}</b></span><span>담당자 <b>${st.cards.length}</b></span><span>후기 <b>${(st.reviews || []).length}</b></span><span>활동 기록 <b>${st.activities.length}</b></span><span>일정 <b>${st.events.length}</b></span></div>
          ${st.isDemo ? '<p><span class="badge warn">예시 데이터 사용 중</span> 실제 업무 전에 비우거나 엑셀로 교체하세요.</p>' : ''}
        </section>
        <section data-dtab="backup" class="panel panel-pad arc-panel">
          <h2 class="section-title">구글 드라이브 달별 정리 <span class="sub">현장중심 기록을 분류 폴더 · 달별 파일로 알아서 정리해요</span></h2>
          <div class="arc-tree"><b>아르딤 취업지원 정리</b> › <b>현장중심</b> › <span>사업체 개발</span> · <span>연락이력</span> · <span>실적</span> · <span>일정</span> › <span class="num">2026-10 연락이력</span> 같은 달별 파일</div>
          ${S.REMOTE ? `<p class="sub" style="margin:6px 0 10px">${st.settings.archiveAt ? `마지막 정리 ${(() => { const d = new Date(st.settings.archiveAt); return isNaN(d) ? '' : `${d.getFullYear()}.${U.pad(d.getMonth() + 1)}.${U.pad(d.getDate())} ${U.pad(d.getHours())}:${U.pad(d.getMinutes())}`; })()}${st.settings.archiveBy ? ` · ${U.esc(accName(st.settings.archiveBy) || st.settings.archiveBy)}` : ''}` : '아직 정리한 적 없어요. 아래 "지금까지 전부 정리"를 한 번 눌러 주세요.'} · 자동 정리 <b>${st.settings.archiveAuto === 'N' ? '꺼짐' : '켜짐'}</b> (관리자가 사이트를 열면 하루 한 번 이번 달·지난달 파일을 새로 고쳐요. 같은 파일을 고쳐 쓰니 링크가 그대로예요)</p>
          <div class="inline"><button class="btn btn-primary" type="button" data-act="archive-now" data-all="1">지금까지 전부 정리</button><button class="btn" type="button" data-act="archive-now">이번 달·지난달만 지금 정리</button>${st.settings.archiveFolderId ? `<a class="btn" href="https://drive.google.com/drive/folders/${U.esc(st.settings.archiveFolderId)}" target="_blank" rel="noopener">${I.folder} 폴더 열기</a>` : ''}<button class="btn btn-ghost" type="button" data-act="archive-toggle">자동 정리 ${st.settings.archiveAuto === 'N' ? '켜기' : '끄기'}</button></div>`
          : '<p class="sub" style="margin:6px 0 0">팀 공유 사이트(구글 시트 연결)에서 쓸 수 있어요. 지금 버전에서는 아래 <b>달별 엑셀 정리</b>로 파일을 받아 보관하세요.</p>'}
        </section>
        <section data-dtab="backup" class="panel panel-pad">
          <h2 class="section-title">달별 엑셀 정리 <span class="sub">연락이력·방문 사업체·실적·신규 사업체·일정을 달마다 시트로 나눠 한 파일로</span></h2>
          <div class="inline mx-row"><label>시작 달 <input class="input" type="month" id="mxFrom" value="${U.today().slice(0, 7)}"></label><label>끝 달 <input class="input" type="month" id="mxTo" value="${U.today().slice(0, 7)}"></label>
            <button class="btn btn-primary" type="button" data-act="month-xlsx">시작 달 한 달 파일</button><button class="btn" type="button" data-act="month-xlsx" data-range="1">기간 전체 한 파일 (월별 요약 포함)</button></div>
          <p class="sub" style="margin:8px 0 0">지금 보는 범위(${e(S.scopeLabel())}) 기준이에요. 팀 공유 사이트는 매달 1일 새벽에 지난달 정리 파일이 구글 드라이브 '아르딤 취업지원 월별 정리' 폴더에 자동으로 만들어져요(자동 작업을 켠 경우).</p>
        </section>
        <section data-dtab="people" class="panel panel-pad">
          <h2 class="section-title">담당자 정리 <span class="sub">그만둔 직원·다른 사업 직원의 이름과 담당 기록을 한 번에 지워요</span></h2>
          <div class="inline"><button class="btn" type="button" data-act="staff-clean">담당자 정리하기</button><span class="sub">지울 사람을 고르면 사업체·기관·활동·일정·실적·출장 기록 수를 먼저 보여줘요.</span></div>
        </section>
        <section data-dtab="check" class="panel panel-pad">
          <h2 class="section-title">저장 점검 <span class="sub">입력한 기록이 구글 시트에 제대로 쌓이는지 시트마다 확인해요</span></h2>
          <div class="inline"><button class="btn btn-primary" type="button" data-act="self-test">지금 점검하기</button>${S.REMOTE && S.outboxSize() ? `<button class="btn" type="button" data-act="outbox-flush">못 보낸 기록 ${S.outboxSize()}건 다시 보내기</button>` : ''}<span class="sub">입력은 먼저 이 컴퓨터에 보관한 뒤 구글 시트로 보내요. 인터넷이 끊겨도 지워지지 않고, 연결되면 자동으로 다시 보내요.</span></div>
        </section>
        <section data-dtab="check" class="panel panel-pad">
          <h2 class="section-title">중복 정리 <span class="sub">이름·전화·사업자번호가 같은 것을 묶어서 하나만 남겨요</span></h2>
          <div class="dd-cards">${[['biz', '사업체'], ['net', '기관'], ['card', '담당자']].map(([k, l]) => { const n = S.dupIndex(k).size; return `<div class="dd-card"><span>${l}</span><b class="num ${n ? 'warn' : ''}">${n ? `겹침 ${n}건` : '깔끔함'}</b><button class="btn btn-sm ${n ? 'btn-primary' : ''}" type="button" data-act="dedupe-open" data-kind="${k}" ${n ? '' : 'disabled'}>한 번에 정리</button></div>`; }).join('')}</div>
        </section>
        <section data-dtab="backup" class="panel panel-pad">
          <h2 class="section-title">엑셀로 내보내기</h2>
          <p>사업체·네트워크·담당자·활동기록·일정·후기를 시트별로 담은 엑셀 파일을 받습니다. 팀원과 공유하거나 백업할 때 사용하세요.</p>
          <div class="inline"><button class="btn btn-primary" type="button" data-act="xlsx-export">엑셀 내보내기</button><button class="btn" type="button" data-act="xlsx-template">빈 엑셀 양식 받기</button></div>
        </section>
        ${admin ? `
        <section data-dtab="backup" class="panel panel-pad">
          <h2 class="section-title">엑셀에서 가져오기</h2>
          <p>이 사이트에서 내보낸 엑셀(같은 시트·열 이름)을 올려요. <b>합치기</b>는 지금 데이터는 그대로 두고 파일에만 있는 기록을 더해요(같은 기록은 두 번 들어가지 않아요). <b>전체 교체</b>는 지금 데이터를 모두 지우고 파일 내용으로 바꿔요.</p>
          <input type="file" id="xlsxFile" accept=".xlsx,.xls" hidden>
          <div class="inline"><button class="btn btn-primary" type="button" data-act="xlsx-import" data-mode="merge">엑셀 합치기 (추천)</button><button class="btn" type="button" data-act="xlsx-import" data-mode="replace">엑셀로 전체 교체</button></div>
        </section>
        ` : ''}
        <section data-dtab="backup" class="panel panel-pad">
          <h2 class="section-title">전체 백업 (사진 포함)</h2>
          <p>모든 기록이 담긴 백업 파일(JSON)을 받거나, 백업 파일로 복원합니다.</p>
          <input type="file" id="jsonFile" accept=".json,application/json" hidden>
          <div class="inline"><button class="btn" type="button" data-act="json-export">백업 파일 받기</button>${admin ? '<button class="btn" type="button" data-act="json-import">백업에서 복원</button>' : ''}</div>
        </section>
        ${admin ? `
        <section data-dtab="people" class="panel panel-pad staff-editor">
          <h2 class="section-title">담당 직원과 소속 사업</h2>
          <p>소속이 곧 화면 구역이에요. <b>현장중심</b> = 현장중심직업재활센터(한국장애인개발원), <b>고용공단</b> = 고용지원사업(한국장애인고용공단), <b>장애인일자리</b> = 장애인일자리사업. 직원마다 소속을 꼭 정해 주세요. 소속이 없으면 어느 구역에서도 담당자로 고를 수 없어요.</p>
          <div class="prog-mgr"><b>소속 사업</b>
            ${D.PROGRAMS.map(p => `<span class="prog-chip" style="--c:${p.hex}" title="${e(D.progFull(p.key))}">${e(D.progLabel(p.key))}${p.custom ? `<button type="button" data-act="prog-del" data-key="${e(p.key)}" aria-label="${e(p.key)} 소속 삭제" title="소속 삭제">×</button>` : ''}</span>`).join('')}
            <span class="prog-add"><input class="input sm" id="progNew" placeholder="새 소속 이름" style="width:130px"><button class="btn btn-sm" type="button" data-act="prog-add">+ 소속 추가</button></span>
          </div>
          ${st.settings.staff.some(s => !s.program) ? `<div class="notice">소속이 정해지지 않은 직원이 <b>${st.settings.staff.filter(s => !s.program).length}명</b> 있어요. 소속을 고르고 저장해 주세요.</div>` : ''}
          <div class="staff-rows" id="staffRows">${st.settings.staff.map(s => staffRow(s)).join('')}</div>
          <div class="inline"><button class="btn btn-sm" type="button" data-act="staff-add">+ 직원 추가</button><button class="btn btn-sm btn-primary" type="button" data-act="save-staff">저장</button></div>
        </section>
        ` : ''}
        ${admin ? `
        <section data-dtab="people" class="panel panel-pad">
          <h2 class="section-title">소속별 실적 분류표</h2>
          <p>활동 기록을 어느 실적표(대분류·중분류·세부사업명)로 집계할지 정합니다.</p>
          ${D.PROGRAMS.map(pr => `<div class="inline" style="width:100%"><span style="min-width:96px;font-weight:600" title="${e(D.progFull(pr.key))}">${e(D.progLabel(pr.key))}</span><select class="select" data-perfmap="${e(pr.key)}" style="flex:1">${Object.keys(D.PERF_SETS).map(k => `<option ${st.settings.perfByProgram[pr.key] === k ? 'selected' : ''}>${e(k)}</option>`).join('')}<option value="" ${!st.settings.perfByProgram[pr.key] ? 'selected' : ''}>실적 집계 안 함</option></select></div>`).join('')}
          <button class="btn btn-sm" type="button" data-act="save-perfmap">저장</button>
        </section>
        ` : ''}
        <section data-dtab="people" class="panel panel-pad">
          <h2 class="section-title">이 PC를 쓰는 사람</h2>
          <p>활동 기록을 남길 때 기록한 사람으로 저장됩니다. PC마다 따로 기억합니다.</p>
          <div class="inline" style="width:100%"><select class="select" id="meSel" data-act-change="me-set">${st.settings.staff.map(s => `<option ${s.name === S.me() ? 'selected' : ''}>${e(s.name)}</option>`).join('')}</select></div>
        </section>
        ${admin ? `
        <section data-dtab="connect" class="panel panel-pad staff-editor">
          <h2 class="section-title">대시보드 바로가기</h2>
          <p>취업알선 사이트, 복지관 홈페이지 등 자주 여는 사이트를 대시보드 위쪽 버튼으로 둡니다.</p>
          <div class="staff-rows" id="linkRows">${(st.settings.links || []).map(l => linkRow(l)).join('')}</div>
          <div class="inline"><button class="btn btn-sm" type="button" data-act="link-add">+ 바로가기 추가</button><button class="btn btn-sm btn-primary" type="button" data-act="save-links">저장</button></div>
        </section>
        ` : ''}
        ${admin ? `
        <section data-dtab="connect" class="panel panel-pad">
          <h2 class="section-title">AI 도우미 (기초 조사 · 요약)</h2>
          <p>Claude API 키를 넣으면 사업체 인터넷 기초 조사, 3줄 요약을 쓸 수 있습니다. 키는 <a href="https://console.anthropic.com" target="_blank" rel="noopener">console.anthropic.com</a>에서 발급하고, 쓴 만큼 요금이 나옵니다.</p>
          <p>${S.REMOTE ? '키는 구글 서버(스크립트 속성)에만 저장되고 팀원 브라우저에는 전달되지 않습니다.' : '키는 이 PC 브라우저에만 저장됩니다. 공용 PC라면 쓰지 마세요.'} 사업체 정보·구매 사진이 AI 서비스로 전송되니 기관 개인정보 지침을 확인하세요.</p>
          <div class="inline" style="width:100%"><input class="input" id="aiKeyInput" type="password" autocomplete="off" placeholder="${AI.available() ? '저장됨 · 바꾸려면 새 키 입력' : 'sk-ant-...'}"><button class="btn" type="button" data-act="save-aikey">저장</button>${AI.available() ? '<button class="btn btn-ghost" type="button" data-act="clear-aikey">키 삭제</button>' : ''}</div>
          <p>${AI.available() ? '<span class="badge success">사용 중</span>' : '<span class="badge">꺼짐</span>'}</p>
        </section>
        ` : ''}
        ${admin ? `
        <section data-dtab="connect" class="panel panel-pad">
          <h2 class="section-title">지도 배경: 브이월드 (한국 지도) ${S.get().settings.vworldKey ? '<span class="badge success">사용 중</span>' : '<span class="badge">키 없음</span>'}</h2>
          <p>국토교통부 브이월드 지도는 카카오·네이버처럼 <b>한글 도로명·건물·지명</b>이 자세히 나와요. 무료 키를 넣으면 <b>모든 지도 배경이 브이월드</b>로 바뀌어요(지도 오른쪽 위 버튼에서 항공사진·다른 지도로도 바꿀 수 있어요).</p>
          <ol class="steps-help"><li><a href="https://www.vworld.kr/dev/v4dv_apikey_s001.do" target="_blank" rel="noopener">브이월드 오픈API → 인증키 발급</a> (회원가입 후 무료, 바로 발급)</li><li>활용 API는 <b>WMTS/TMS(2D 지도)</b>와 <b>지오코더(주소 검색)</b>를 고르고, 서비스 URL에 <b>${S.REMOTE ? 'https://script.google.com' : '이 사이트 주소'}</b>를 넣어요</li><li>받은 인증키를 아래에 붙여넣고 저장 → 지도 화면을 다시 열면 브이월드로 나와요</li></ol>
          <div class="inline" style="width:100%"><input class="input" id="vworldKeyInput" value="${e(st.settings.vworldKey || '')}" placeholder="브이월드 인증키 (선택)"><button class="btn" type="button" data-act="save-vworld">저장</button></div>
          ${S.REMOTE ? `<label class="field" style="width:100%"><span>키를 받을 때 등록한 서비스 URL</span><input class="input" id="vworldDomainInput" value="${e(st.settings.vworldDomain || 'https://script.google.com')}" placeholder="https://script.google.com"></label>` : ''}
          ${st.settings.vworldKey ? '<div class="inline"><button class="btn btn-sm" type="button" data-act="vworld-test">주소 찾기 시험</button><button class="btn btn-sm" type="button" data-act="vworld-refind">등록된 곳 위치 브이월드로 다시 찾기</button></div>' : ''}
        </section>
        ` : ''}
        ${admin ? `
        <section data-dtab="connect" class="panel panel-pad">
          <h2 class="section-title">화성시 대시보드 주소</h2>
          <p>지도 화면의 '화성시 대시보드' 탭에 보여줄 화성시 통합 대시보드 공유 링크입니다.</p>
          <div class="inline" style="width:100%"><input class="input" id="cityMapInput" type="url" value="${e(st.settings.cityMapUrl || '')}" placeholder="https://total.hscity.go.kr/..."><button class="btn" type="button" data-act="save-citymap">저장</button></div>
        </section>
        ` : ''}
        ${admin ? `
        <section data-dtab="backup" class="panel panel-pad">
          <h2 class="section-title">처음부터 시작</h2>
          <p>예시 데이터를 지우고 빈 상태로 시작하거나, 예시 데이터를 다시 불러옵니다. 되돌릴 수 없으니 먼저 백업하세요.</p>
          <div class="inline"><button class="btn btn-danger" type="button" data-act="data-clear">모든 데이터 지우기</button><button class="btn" type="button" data-act="data-demo">예시 데이터 불러오기</button></div>
        </section>
        ` : ''}
      </div>`;
  }

  const linkRow = (l = { label: '', url: '' }) => `<div class="staff-row"><input class="input" name="linkLabel" value="${e(l.label)}" placeholder="이름 (예: 고용24)" aria-label="바로가기 이름"><input class="input" name="linkUrl" value="${e(l.url)}" placeholder="https://..." aria-label="주소"><button class="icon-btn" type="button" data-act="staff-del" aria-label="바로가기 삭제">${I.close}</button></div>`;
  const staffRow = (s = { name: '', program: '' }) => `<div class="staff-row"><input class="input" name="staffName" value="${e(s.name)}" placeholder="이름" aria-label="직원 이름"><select class="select" name="staffProg" aria-label="소속 사업"><option value="">소속 미지정</option>${D.PROGRAMS.map(p => `<option value="${e(p.key)}" ${p.key === s.program ? 'selected' : ''}>${e(D.progLabel(p.key))}${p.full ? ` — ${e(p.full)}` : ''}</option>`).join('')}</select><button class="icon-btn" type="button" data-act="staff-del" aria-label="직원 삭제">${I.close}</button></div>`;

  /* ================= 상세 Drawer ================= */
  function drHead(title, badges, actions, canBack) {
    return `<div class="dr-head">
      <div class="dr-top">
        <div class="inline" style="min-width:0;flex-wrap:nowrap">${canBack ? `<button class="icon-btn" type="button" data-act="dr-back" aria-label="뒤로">${I.back}</button>` : ''}<h2 class="dr-title">${title}</h2></div>
        <button class="icon-btn" type="button" data-act="dr-close" aria-label="닫기">${I.close}</button>
      </div>
      ${badges ? `<div class="dr-badges">${badges}</div>` : ''}
      ${actions ? `<div class="dr-actions">${actions}</div>` : ''}
    </div>`;
  }
  const callBtn = c => (tel(c) ? `<a class="btn btn-sm" href="tel:${e(tel(c).replace(/[^0-9+]/g, ''))}">${I.phone}${e(c.name)} 전화</a>` : '');
  const people = (kind, id) => {
    const cs = S.cardsOf(kind, id);
    return `<section class="dr-sec"><h3>담당자 <button class="btn btn-ghost btn-sm" type="button" data-act="new-card" data-link="${kind}:${id}">+ 담당자 추가</button></h3>
      ${cs.length ? `<div class="people">${cs.map(c => `<div class="person"><div style="min-width:0"><div class="pn" data-act="open" data-kind="card" data-id="${c.id}">${e(c.name)} <span class="pm">${e([c.dept, c.title].filter(Boolean).join(' · '))}</span></div>
        <div class="pm">${[c.mobile && `휴대 ${e(c.mobile)}`, c.phone && `사무실 ${e(c.phone)}`, c.email && e(c.email)].filter(Boolean).join(' · ')}</div></div>
        <div class="inline">${tel(c) ? `<a class="icon-btn" href="tel:${e(tel(c).replace(/[^0-9+]/g, ''))}" aria-label="전화">${I.phone}</a>` : ''}${c.email ? `<a class="icon-btn" href="mailto:${e(c.email)}" aria-label="이메일">${I.mail}</a>` : ''}</div></div>`).join('')}</div>`
        : '<p class="sub" style="margin:0">등록된 담당자가 없어요. 담당자를 넣어 두면 여기서 바로 전화할 수 있어요.</p>'}</section>`;
  };
  /* ---------- 후기: 사업체·기관마다 직원이 남기는 별점 + 짧은 글 ---------- */
  const reviewsOf = (kind, id) => (S.get().reviews || []).filter(r => r.targetType === kind && r.targetId === id).sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || '').localeCompare(a.createdAt || ''));
  const stars = (n, cls = '') => `<span class="stars ${cls}" aria-label="별점 ${n}점">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'on' : ''}">★</i>`).join('')}</span>`;
  const reviewAvg = (kind, id) => { const r = reviewsOf(kind, id).filter(x => Number(x.rating) > 0); return r.length ? { avg: r.reduce((t, x) => t + Number(x.rating), 0) / r.length, n: r.length } : null; };
  const reviewBadge = (kind, id) => { const a = reviewAvg(kind, id); return a ? `<span class="badge rv-badge">★ ${a.avg.toFixed(1)} <small>후기 ${a.n}</small></span>` : ''; };
  const reviewsSec = (kind, id) => {
    const list = reviewsOf(kind, id), a = reviewAvg(kind, id);
    return `<section class="dr-sec rv-sec"><h3>후기 ${a ? `<span class="rv-avg">${stars(Math.round(a.avg))}<b class="num">${a.avg.toFixed(1)}</b><span class="sub">${a.n}건</span></span>` : ''}</h3>
      <form class="rv-form" data-rv="${kind}:${id}">
        <div class="rv-pick" role="radiogroup" aria-label="별점">${[5, 4, 3, 2, 1].map(i => `<label><input type="radio" name="rating" value="${i}"><i>★</i></label>`).join('')}</div>
        <textarea class="textarea" name="content" rows="2" placeholder="${kind === 'biz' ? '예: 인사팀장님이 친절하고 현장 견학을 흔쾌히 허락해 주셨어요. 포장 직무는 서서 하는 일이 많아요.' : '예: 리플릿 비치에 협조적이에요. 담당 선생님 바뀜.'}" aria-label="후기 내용"></textarea>
        <div class="rv-foot"><span class="sub">${e(S.me() || '')} · ${U.today()}</span><button class="btn btn-sm btn-primary" type="submit">후기 남기기</button></div>
      </form>
      ${list.length ? `<ul class="rv-list">${list.map(r => `<li><div class="rv-top">${stars(Number(r.rating) || 0, 'sm')}<span class="sub">${e(r.date || '')}${r.staff ? ` · ${staffDot(r.staff)}${e(r.staff)}` : ''}</span><button class="icon-btn rv-del" type="button" data-act="rv-del" data-id="${r.id}" aria-label="후기 지우기">${I.close}</button></div><p>${e(r.content || '')}</p></li>`).join('')}</ul>` : '<p class="sub" style="margin:0">아직 후기가 없어요. 방문·연계해 본 느낌을 한두 줄 남겨 두면 다음 사람이 참고할 수 있어요.</p>'}
    </section>`;
  };
  const eventsSec = (kind, id) => {
    const evs = S.eventsOf(kind, id).filter(x => !x.done);
    return `<section class="dr-sec"><h3>다가오는 일정 <button class="btn btn-ghost btn-sm" type="button" data-act="new-event" data-target="${kind}:${id}">+ 일정</button></h3>
      ${evs.length ? `<div class="people">${evs.map(x => `<div class="person"><div><div style="font-weight:600">${e(x.title)}</div><div class="pm">${U.dateKo(x.date)} ${e(x.time || '')} · ${e(x.type)}</div></div>
        <div class="inline"><span class="badge ${U.dday(x.date).tone} num">${U.dday(x.date).label}</span><input type="checkbox" aria-label="완료 표시" data-act="ev-toggle" data-id="${x.id}" style="width:18px;height:18px"></div></div>`).join('')}</div>` : '<p class="sub" style="margin:0">예정된 일정이 없습니다.</p>'}</section>`;
  };
  /** 활동 기록 입력 칸 아래의 실적 선택 (이 PC 사용자의 실적 분류표) */
  const perfSelect = (kind, id) => {
    const set = S.perfSetOf(S.me());
    const def = D.PERF_SETS[set];
    if (!def) return '';
    const tg = S.find(kind, id), first = kind === 'biz' ? S.bizFirst(tg) : '';
    const auto = D.suggestPerf(set, { targetType: kind, type: '전화', content: '' }, tg, !!first && U.today().slice(0, 7) > first.slice(0, 7));
    return `<div class="quick-perf"><span class="sub">실적</span>
      <select class="select" name="perf" aria-label="실적 세부사업"><option value="">자동${auto ? ` (${e(auto)})` : ' (실적 아님)'}</option>${def.items.map(i => `<option>${e(i)}</option>`).join('')}<option value="제외">실적 아님</option></select>
      <input class="input" type="number" min="0" name="people" placeholder="참여인원" aria-label="참여인원"></div>`;
  };
  const actsSec = (kind, id) => {
    const acts = S.actsOf(kind, id);
    return `<section class="dr-sec"><h3>활동 기록</h3>
      <form class="quick-log" data-form="quick-log" data-kind="${kind}" data-id="${id}">
        <input class="input" type="date" name="date" value="${U.today()}" aria-label="날짜" required>
        <select class="select" name="type" aria-label="유형">${opts(D.ACT_TYPES.filter(t => t !== '발굴'), '전화')}</select>
        <input class="input grow" name="content" id="quickLogContent" placeholder="예: 인사팀장 통화, 다음 주 방문 약속" aria-label="내용" required>
        <button class="btn btn-primary" type="submit">기록</button>
        <input type="hidden" name="staff" value="${e(S.me())}">
      </form>
      ${acts.length ? `<ul class="timeline">${acts.map(a => `<li class="sc-li" style="--sc:${staffColor(a.staff)}"><span class="d">${U.dateDot(a.date)}</span><span><span class="type">${e(a.type)}</span>${e(a.content)}${R.jobLink(a.jobUrl) ? ` <a class="btn-job-inline" href="${e(R.jobLink(a.jobUrl))}" target="_blank" rel="noopener">구인공고 · ${e(R.siteName(a.jobUrl))}</a>` : ''}${a.staff ? ` <span class="sub">· ${staffDot(a.staff)}${e(a.staff)}</span>${progBadge(S.programOf(a.staff))}` : ''}${(() => { const p = S.perfOf(a); return p ? ` <span class="perf-tag" title="${e(p.set)}">${e(p.item)}${a.people ? ` ${a.people}명` : ''}</span>` : ''; })()}</span><button class="icon-btn" type="button" aria-label="기록 삭제" data-act="act-del" data-id="${a.id}" style="width:28px;height:28px">${I.close}</button></li>`).join('')}</ul>` : '<p class="sub" style="margin:0">아직 기록이 없습니다.</p>'}</section>`;
  };
  const locSec = x => `<section class="dr-sec"><h3>위치 ${M.hasPos(x) ? `<span class="inline"><a class="btn btn-ghost btn-sm" href="${M.kakaoLink(x)}" target="_blank" rel="noopener">카카오맵</a><a class="btn btn-ghost btn-sm" href="${M.naverSearch(x)}" target="_blank" rel="noopener">네이버지도</a></span>` : ''}</h3>
    <div class="sub" style="margin-bottom:8px">${e(x.address || '주소 미입력')}${x.approx ? ' · 읍면동 중심의 대략적 위치' : ''}</div>
    ${M.hasPos(x) ? '<div class="mini-map" id="miniMap"></div>' : `<div class="nopos-bar on" style="cursor:default">${I.map} 위치가 없어 지도에 안 나와요. <button class="btn btn-sm btn-primary" type="button" data-act="edit-loc" data-kind="${x.category !== undefined ? 'net' : 'biz'}" data-id="${x.id}">위치 지정</button></div>`}</section>`;
  /** 글 속 인터넷 주소를 누를 수 있는 링크로 */
  const linkify = t => e(t).replace(/https?:\/\/[^\s<)\]]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
  const kv = pairs => `<dl class="kv">${pairs.filter(([, v]) => v !== undefined).map(([k, v]) => `<dt>${e(k)}</dt><dd>${v === '' || v == null ? '<span class="sub">-</span>' : v}</dd>`).join('')}</dl>`;

  /** 지도에서 보기 (위치가 없으면 위치 지정) */
  const mapBtn = (kind, x) => (M.hasPos(x) ? `<button class="btn btn-sm btn-map" type="button" data-act="map-show" data-kind="${kind}" data-id="${x.id}">${I.map} 지도에서 보기</button>` : `<button class="btn btn-sm nopos-btn" type="button" data-act="edit-loc" data-kind="${kind}" data-id="${x.id}">${I.map} 위치 지정</button>`);
  function detailBiz(b, canBack) {
    const st = D.STAGE[b.stage];
    const mand = D.mandatoryCount(b.employees);
    const la = S.lastAct('biz', b.id);
    const pc = primaryContact('biz', b.id);
    const steps = D.STAGES.filter(s => s.key !== '보류');
    return {
      html: drHead(e(b.name),
        `${stageBadge(b.stage)}<span class="badge outline">${e(b.industry || '업종 미입력')}</span><span class="badge outline">${e(b.area || '지역 미지정')}</span>${mand ? '<span class="badge navy">의무고용 대상</span>' : ''}${b.staff ? `<span class="badge outline">담당 ${e(b.staff)}</span>${progBadge(S.programOf(b.staff))}` : ''}${reviewBadge('biz', b.id)}`,
        `${callBtn(pc)}<button class="btn btn-sm" type="button" data-act="focus-log">활동 기록</button><button class="btn btn-sm" type="button" data-act="new-event" data-target="biz:${b.id}">일정 추가</button>${mapBtn('biz', b)}<button class="btn btn-sm" type="button" data-act="edit" data-kind="biz" data-id="${b.id}">${I.edit}수정</button>`, canBack) +
        `<div class="dr-body">
          <section class="dr-sec"><h3>진행 단계 <button class="btn btn-ghost btn-sm" type="button" data-act="stage-set" data-id="${b.id}" data-stage="${b.stage === '보류' ? '접촉' : '보류'}">${b.stage === '보류' ? '보류 해제' : '보류로 변경'}</button></h3>
            <div class="stepper">${steps.map(s => `<button type="button" class="step ${s.key === b.stage ? 'cur' : st.i > s.i && b.stage !== '보류' ? 'past' : ''}" style="--c:${s.color}" data-act="stage-set" data-id="${b.id}" data-stage="${s.key}" title="${e(s.desc)}">${s.key}</button>`).join('')}</div>
            ${b.stage === '보류' ? '<p class="sub" style="margin:8px 0 0">현재 보류 상태입니다. 단계를 누르면 다시 진행합니다.</p>' : ''}
          </section>
          <section class="dr-sec"><h3>진행 사업 <span class="sub">누르면 바로 바뀌어요</span></h3>
            <div class="sup-pick">${D.SUPPORT_TYPES.map(t => { const on = (b.support || []).includes(t); return `<button type="button" class="sup-opt sup-${t === '지원고용' ? 'employ' : 'training'} ${on ? 'on' : ''}" data-act="sup-toggle" data-id="${b.id}" data-type="${t}" aria-pressed="${on}"><span>${on ? '✓ ' : ''}${D.SUPPORT_LABEL[t]}</span></button>`; }).join('')}</div>
            ${S.supportOf(b).auto ? `<p class="sub" style="margin:6px 0 0">출장 명령부·활동 기록에서 <b>${e(S.supportOf(b).types.filter(t => !(b.support || []).includes(t)).join('·'))}</b> 기록을 찾아 지도에 같이 표시하고 있어요.</p>` : ''}
          </section>
          <div class="summary">
            <div><div class="l">상시근로자</div><div class="v">${b.employees ? U.num(b.employees) : '-'}<small>명</small></div></div>
            <div><div class="l">의무고용 인원</div><div class="v">${mand ? mand + '<small>명</small>' : '<small>대상 아님</small>'}</div></div>
            <div><div class="l">채용 연계</div><div class="v">${Number(b.placements) || 0}<small>명</small></div></div>
            <div><div class="l">최근 연락</div><div class="v" style="font-size:16px">${la ? U.ago(la.date) : '-'}</div></div>
          </div>
          <section class="dr-sec summary-sec"><h3>요약 ${AI.available() ? `<button class="btn btn-ghost btn-sm" type="button" data-act="ai-summary" data-id="${b.id}">${b.aiSummary ? 'AI 요약 다시 하기' : 'AI로 3줄 요약'}</button>` : ''}</h3>
            <p class="one-line">${e(bizLine(b))}</p>
            ${b.aiSummary ? `<div class="ai-box"><span class="ai-tag">AI 요약</span><div>${e(b.aiSummary)}</div></div>` : ''}
          </section>
          ${dupSec('biz', b)}
          ${b.memo ? `<div class="memo-box">${e(b.memo)}</div>` : ''}
          ${people('biz', b.id)}
          ${reviewsSec('biz', b.id)}
          ${eventsSec('biz', b.id)}
          ${actsSec('biz', b.id)}
          <section class="dr-sec"><h3>기초 조사</h3>
            ${SV.section(b)}
            <h4 class="sub-h">인터넷 조사 메모 ${b.researchAt ? `<span class="sub">${U.dateDot(b.researchAt)} 조사</span>` : ''}</h4>
            ${b.research ? `<div class="memo-box research">${linkify(b.research)}</div>` : '<p class="sub" style="margin:0 0 8px">아직 조사 내용이 없습니다. 아래 버튼으로 인터넷 검색 결과를 확인하고 정리해 두세요.</p>'}
            <div class="inline research-actions">
              ${AI.available() ? `<button class="btn btn-sm btn-primary" type="button" data-act="ai-research" data-id="${b.id}">AI로 인터넷 조사</button>` : ''}
              <button class="btn btn-sm" type="button" data-act="edit-research" data-id="${b.id}">${b.research ? '조사 내용 고치기' : '직접 작성'}</button>
              <span class="sub">검색:</span>${SEARCH_SITES.map(([l, fn]) => `<a class="btn btn-ghost btn-sm" href="${fn(b.name + (b.area ? ' ' + b.area : ''))}" target="_blank" rel="noopener">${l}</a>`).join('')}
            </div>
          </section>
          <section class="dr-sec"><h3>채용 정보</h3>${kv([['최근 구인공고', (() => { const a = S.actsOf('biz', b.id).find(x => R.jobLink(x.jobUrl)); return a ? `<a class="btn btn-sm btn-job" href="${e(R.jobLink(a.jobUrl))}" target="_blank" rel="noopener">공고 보기 · ${e(R.siteName(a.jobUrl))}</a> <span class="sub">${U.dateDot(a.date)} 연락 기록</span>` : ''; })()], ['가능 직무', e(b.jobs)], ['근무 조건', e(b.workConditions)], ['편의시설·고려사항', e(b.accessibility)]])}</section>
          ${locSec(b)}
          <section class="dr-sec"><h3>기본 정보</h3>${kv([['사업자등록번호', e(b.bizNo)], ['대표자', e(b.ceo)], ['대표 전화', b.phone ? `<a href="tel:${e(b.phone.replace(/[^0-9+]/g, ''))}">${e(b.phone)}</a>` : ''], ['홈페이지', b.homepage ? `<a href="${e(/^https?:/.test(b.homepage) ? b.homepage : 'https://' + b.homepage)}" target="_blank" rel="noopener">${e(b.homepage)}</a>` : ''], ['주소', e(b.address)], ['발굴 경로', e(b.source)], ['발굴일', U.dateDot(b.discoveredAt)], ['실적 진행도', e(R.progressOf(b))], ['복리후생', e(b.welfare)], ['담당 직원', staffTag(b.staff)]])}</section>
          <div><button class="btn btn-ghost btn-sm" type="button" data-act="delete" data-kind="biz" data-id="${b.id}" style="color:var(--danger)">이 사업체 삭제</button></div>
        </div>`,
      after: () => miniMap(b, 'biz'),
    };
  }

  function detailNet(n, canBack) {
    const la = S.lastAct('net', n.id);
    const pc = primaryContact('net', n.id);
    return {
      html: drHead(e(n.name), `<span class="badge navy">${e(n.category)}</span>${statusBadge(n.status)}<span class="badge outline">${e(n.area || '지역 미지정')}</span>${n.staff ? `<span class="badge outline">담당 ${e(n.staff)}</span>${progBadge(S.programOf(n.staff))}` : ''}${reviewBadge('net', n.id)}`,
        `${callBtn(pc)}<button class="btn btn-sm" type="button" data-act="focus-log">활동 기록</button><button class="btn btn-sm" type="button" data-act="new-event" data-target="net:${n.id}">일정 추가</button>${mapBtn('net', n)}<button class="btn btn-sm" type="button" data-act="edit" data-kind="net" data-id="${n.id}">${I.edit}수정</button>`, canBack) +
        `<div class="dr-body">
          <div class="summary">
            <div><div class="l">협력 시작</div><div class="v" style="font-size:16px">${n.since ? U.dateDot(n.since) : '-'}</div></div>
            <div><div class="l">최근 활동</div><div class="v" style="font-size:16px">${la ? U.ago(la.date) : '-'}</div></div>
            <div><div class="l">활동 기록</div><div class="v">${S.actsOf('net', n.id).length}<small>건</small></div></div>
            <div><div class="l">후기</div><div class="v">${reviewsOf('net', n.id).length}<small>건</small></div></div>
          </div>
          ${dupSec('net', n)}
          ${n.memo ? `<div class="memo-box">${e(n.memo)}</div>` : ''}
          <section class="dr-sec"><h3>협력 · 홍보</h3>${kv([['협력 내용', e(n.relation)], ['홍보 방식', e(n.promo)], ['관계 상태', e(n.status)], ['담당 직원', staffTag(n.staff)]])}</section>
          ${people('net', n.id)}
          ${reviewsSec('net', n.id)}
          ${eventsSec('net', n.id)}
          ${actsSec('net', n.id)}
          ${locSec(n)}
          <div><button class="btn btn-ghost btn-sm" type="button" data-act="delete" data-kind="net" data-id="${n.id}" style="color:var(--danger)">이 기관 삭제</button></div>
        </div>`,
      after: () => miniMap(n, 'net'),
    };
  }

  function detailCard(c, canBack) {
    const link = S.linkOf(c);
    const copy = v => v ? `<span class="inline" style="gap:4px"><span class="num">${e(v)}</span><button class="icon-btn" type="button" style="width:30px;height:30px" aria-label="복사" data-act="copy" data-v="${e(v)}">${I.copy}</button></span>` : '';
    return {
      html: drHead(`${e(c.name)} <span class="sub" style="font-size:14px;font-weight:500">${e(c.title || '')}</span>`,
        `${c.linkType === 'biz' && link ? stageBadge(link.stage) : ''}${c.linkType === 'net' ? '<span class="badge navy">네트워크 기관</span>' : ''}${(c.tags || []).map(t => `<span class="badge outline">${e(t)}</span>`).join('')}`,
        `${tel(c) ? `<a class="btn btn-sm btn-primary" href="tel:${e(tel(c).replace(/[^0-9+]/g, ''))}">${I.phone}전화</a>` : ''}${c.mobile ? `<a class="btn btn-sm" href="sms:${e(c.mobile.replace(/[^0-9+]/g, ''))}">문자</a>` : ''}${c.email ? `<a class="btn btn-sm" href="mailto:${e(c.email)}">${I.mail}이메일</a>` : ''}<button class="btn btn-sm" type="button" data-act="vcard" data-id="${c.id}">연락처 파일(vcf)</button>${link ? mapBtn(c.linkType, link) : ''}<button class="btn btn-sm" type="button" data-act="edit" data-kind="card" data-id="${c.id}">${I.edit}수정</button>`, canBack) +
        `<div class="dr-body">
          ${dupSec('card', c)}
          <section class="dr-sec"><h3>연락처</h3>${kv([['소속', e(c.org)], ['부서', e(c.dept)], ['휴대전화', copy(c.mobile)], ['사무실 전화', copy(c.phone)], ['이메일', copy(c.email)], ['주소', e(c.address)]])}</section>
          <section class="dr-sec"><h3>연결된 곳</h3>${link ? `<div class="people"><div class="person"><div><div class="pn" data-act="open" data-kind="${c.linkType}" data-id="${link.id}">${e(link.name)}</div><div class="pm">${c.linkType === 'biz' ? `사업체 개발 · ${e(link.stage)}` : `네트워크 · ${e(link.category)}`}</div></div><button class="btn btn-sm" type="button" data-act="open" data-kind="${c.linkType}" data-id="${link.id}">열기</button></div></div>` : '<p class="sub" style="margin:0">연결된 사업체나 기관이 없어요. 수정에서 연결할 곳을 고를 수 있어요.</p>'}</section>
          ${c.memo ? `<section class="dr-sec"><h3>메모</h3><div class="memo-box">${e(c.memo)}</div></section>` : ''}
          <div><button class="btn btn-ghost btn-sm" type="button" data-act="delete" data-kind="card" data-id="${c.id}" style="color:var(--danger)">이 담당자 삭제</button></div>
        </div>`,
    };
  }

  function miniMap(x, kind) {
    const el = document.getElementById('miniMap');
    if (!el || !M.hasPos(x)) return;
    const map = M.create(el, { center: [x.lat, x.lng], zoom: x.approx ? 13 : 15, scroll: false });
    if (!map) return;
    (kind === 'biz' ? M.bizMarker(x) : M.netMarker(x)).addTo(map);
    // 주변 1.5km 이내 다른 곳도 흐리게 표시
    const st = S.view();
    [...st.businesses.map(b => ['biz', b]), ...st.networks.map(n => ['net', n]), ...S.get().networks.filter(n => S.isHome(n) && !st.networks.includes(n)).map(n => ['net', n])].forEach(([k, o]) => {
      if (o.id === x.id || !M.hasPos(o)) return;
      if (Math.abs(o.lat - x.lat) < .014 && Math.abs(o.lng - x.lng) < .017) {
        const m = (k === 'biz' ? M.bizMarker(o) : M.netMarker(o)).addTo(map);
        if (m.setStyle) m.setStyle({ fillOpacity: .45 }); else m.setOpacity(.5);
        m.bindTooltip(o.name);
      }
    });
  }

  return { isOut, canGrant, permBase, permOf, staffColor, staffDot, accName, accNames, idLabel, I, ui, HUB, hubTabsInner, perfPage, perfResults, perfTsv, dashCal, monthLabel, linkRow, SEARCH_SITES, bizLine, inPeriod, inArea, areaOptions, progBadge, staffRow, dashboard, overviewPage, overviewList, ovChips, bindOverview, bizPage, bizResults, netPage, netResults, mapPage, mapItems, mapList, mapFolder, routePanel, routeEnd, soloBar, accRows, schedPage, evList, calendar, dataPage, detailBiz, detailNet, detailCard, drHead, stageBadge, opts };
})();
