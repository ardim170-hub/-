/* 데이터 저장소: 모든 화면은 이 한 곳의 데이터에서 계산한다.
   - 파일로 열면(로컬 모드): 이 브라우저의 IndexedDB에 저장
   - 구글 Apps Script 웹 앱으로 열면(공유 모드): 구글 시트에 저장하고 팀원과 함께 본다 */
window.S = (() => {
  const DB_NAME = 'ardim-jobs-crm';
  const KEY = 'state';
  const REMOTE = !!(window.google && google.script && google.script.run);
  let state = null;
  const listeners = new Set();

  /* ---------- 시트/엑셀 열 정의 (공유 모드의 구글 시트와 엑셀 내보내기가 같은 양식을 쓴다) ---------- */
  const SHEETS = {
    businesses: ['사업체', [['id', '사업체ID'], ['name', '사업체명'], ['industry', '업종'], ['stage', '진행 단계'], ['bizNo', '사업자등록번호'], ['ceo', '대표자'], ['phone', '대표 전화'], ['homepage', '홈페이지'], ['employees', '상시근로자 수'], ['address', '주소'], ['area', '읍면동'], ['lat', '위도'], ['lng', '경도'], ['approx', '대략 위치(Y)'], ['jobs', '가능 직무'], ['workConditions', '근무 조건'], ['accessibility', '편의시설·고려사항'], ['placements', '채용 연계 인원'], ['source', '발굴 경로'], ['discoveredAt', '발굴일'], ['staff', '담당 직원'], ['memo', '메모'], ['research', '기초 조사'], ['researchAt', '조사일'], ['aiSummary', '요약'], ['survey', '사업체정보지(JSON)'], ['jobAnalyses', '직무분석지(JSON)'], ['welfare', '복리후생(기타)'], ['progress', '실적 진행도'], ['support', '진행 사업(지원고용·현장훈련)'], ['programs', '사업 구분(지도)'], ['createdAt', '등록일'], ['updatedAt', '수정일'], ['pending', '미등록(연락만 Y)']]],
    networks: ['네트워크', [['id', '기관ID'], ['name', '기관명'], ['category', '분류'], ['status', '관계 상태'], ['address', '주소'], ['area', '읍면동'], ['lat', '위도'], ['lng', '경도'], ['approx', '대략 위치(Y)'], ['relation', '협력 내용'], ['phone', '대표 전화'], ['promo', '홍보 방식'], ['since', '협력 시작일'], ['staff', '담당 직원'], ['memo', '메모'], ['programs', '사업 구분(지도)'], ['createdAt', '등록일'], ['updatedAt', '수정일'], ['info', '세부 정보'], ['etc', '기타(홍보·방문)']]],
    cards: ['명함', [['id', '명함ID'], ['name', '이름'], ['org', '소속'], ['dept', '부서'], ['title', '직함'], ['mobile', '휴대전화'], ['phone', '사무실 전화'], ['email', '이메일'], ['address', '주소'], ['area', '읍면동'], ['lat', '위도'], ['lng', '경도'], ['linkType', '연결 구분(biz/net)'], ['linkId', '연결ID'], ['tags', '태그'], ['metAt', '받은 날'], ['metWhere', '받은 곳'], ['memo', '메모'], ['photo', '사진(Y)'], ['createdAt', '등록일'], ['updatedAt', '수정일']]],
    activities: ['활동기록', [['id', '활동ID'], ['targetType', '대상 구분(biz/net)'], ['targetId', '대상ID'], ['date', '날짜'], ['type', '유형'], ['content', '내용'], ['staff', '담당 직원'], ['perf', '실적 세부사업(비우면 자동)'], ['people', '참여인원'], ['contactName', '담당자'], ['jobType', '직종'], ['result', '연락결과'], ['status', '상태'], ['training', '현장훈련 유/무'], ['procedure', '절차'], ['jobUrl', '구인공고 주소'], ['ppl', '참여자'], ['outcome', '진행 결과(완료/진행중/실패)'], ['fromPerf', '실적 화면 입력(Y)']]],
    events: ['일정', [['id', '일정ID'], ['date', '날짜'], ['time', '시간'], ['type', '유형'], ['title', '제목'], ['targetType', '대상 구분(biz/net)'], ['targetId', '대상ID'], ['done', '완료(Y/N)'], ['memo', '메모'], ['staff', '담당 직원'], ['src', '출처']]],
  };
  SHEETS.perfs = ['실적입력', [['id', '실적ID'], ['date', '사업날짜'], ['set', '사업'], ['item', '세부사업명'], ['people', '참여인원'], ['newPeople', '참여인원(신규)'], ['round', '회차'], ['note', '비고'], ['staff', '입력한 직원'], ['place', '사업체·기관'], ['ppl', '참여자']]];
  SHEETS.trips = ['출장특근', [['id', '명령ID'], ['kind', '구분(출장/특근)'], ['date', '일자'], ['staff', '성명'], ['place', '출장지'], ['purpose', '용무·업무내용'], ['method', '방법'], ['time', '시간'], ['report', '출장복명'], ['dept', '부서명'], ['note', '비고'], ['actId', '활동ID'], ['zone', '관내·관외'], ['km', '왕복거리(km)'], ['fuelPrice', '유가(원/L)'], ['fuelEff', '연비(km/L)'], ['toll', '통행료'], ['parking', '주차료'], ['fare', '운임'], ['lodging', '숙박비'], ['lodgeRegion', '숙박지역'], ['lodgeNights', '숙박일수'], ['meal', '식비']]];
  // 장애인일자리 출석부: 참여자 명단 + 참여자별 월 기록(days = {"1":"3","2":"휴","3":"3|병"} 글자로 저장). pid '_'는 그 달 설정(공휴일·기준일수)
  SHEETS.jobPeople = ['일자리참여자', [['id', '참여자ID'], ['no', '번호'], ['name', '성명'], ['type', '구분'], ['sub', '유형'], ['birth', '생년월일'], ['start', '참여시작일'], ['end', '참여종료일'], ['pattern', '요일별 시간(월~금)'], ['place', '근무처'], ['staff', '담당 직원'], ['memo', '메모'], ['src', '불러온 자료'], ['createdAt', '등록일'], ['updatedAt', '수정일']]];
  SHEETS.attends = ['출석부', [['id', '기록ID'], ['pid', '참여자ID'], ['month', '월'], ['days', '날짜별 기록'], ['src', '불러온 자료']]];
  SHEETS.trainPlans = ['훈련일정', [['id', '칸ID'], ['date', '날짜'], ['slot', '시간대(오전/오후/종일/라벨/안내)'], ['cat', '훈련 구분'], ['content', '내용'], ['color', '칸 색'], ['fmt', '서식(글씨·체크)'], ['cls', '반'], ['src', '불러온 자료']]];
  // 이용자 관리(현장중심): 복지관 시트 '이용자입력'의 이용자번호·이름 + 우리가 적는 과정 단계·직업욕구. 생년월일·장애정보는 저장하지 않고 그때그때 불러온다
  // 구매·지출: 한 줄 = 한 번 산 것 (품목·사진은 JSON). 사진 원본은 명함사진 시트에 'pp_…' 이름으로 나눠 담는다
  SHEETS.purchases = ['구매기록', [['id', '구매ID'], ['date', '구매일'], ['store', '구매처'], ['buyer', '구매자'], ['prog', '사업(소속)'], ['purpose', '용도'], ['items', '품목(JSON)'], ['shipping', '배송비'], ['discount', '할인'], ['total', '결제금액'], ['pay', '결제수단'], ['orderNo', '주문번호'], ['memo', '메모'], ['photos', '사진(JSON)'], ['staff', '등록한 직원'], ['createdAt', '등록일'], ['updatedAt', '고친 날']]];
  // 후기: 사업체·기관마다 직원이 남기는 짧은 후기 (별점 1~5)
  SHEETS.reviews = ['후기', [['id', '후기ID'], ['targetType', '대상 구분(biz/net)'], ['targetId', '대상ID'], ['date', '날짜'], ['rating', '별점(1~5)'], ['content', '내용'], ['staff', '쓴 직원'], ['createdAt', '등록일'], ['updatedAt', '수정일']]];
  SHEETS.clients = ['이용자관리', [['id', '이용자관리ID'], ['no', '이용자번호'], ['name', '이름'], ['stage', '현재 단계'], ['stages', '단계별 날짜'], ['biz', '연결 사업체'], ['bizId', '연결 사업체ID'], ['log', '지난 기록'], ['job', '희망 직종'], ['area', '희망 근무지역'], ['hours', '근무 시간'], ['pay', '희망 급여'], ['move', '이동 수단'], ['cert', '자격·경력'], ['memo', '메모'], ['staff', '담당'], ['createdAt', '등록일'], ['updatedAt', '고친 날']]];
  const STAFF_SHEET = ['직원', [['name', '이름'], ['program', '소속 사업']]];
  const DATE_KEYS = new Set(['discoveredAt', 'since', 'metAt', 'date', 'createdAt', 'updatedAt', 'researchAt']);
  const NUM_KEYS = new Set(['rating', 'employees', 'placements', 'lat', 'lng', 'people', 'newPeople', 'shipping', 'discount', 'total']);
  const JSON_KEYS = new Set(['survey', 'jobAnalyses', 'fmt', 'info', 'stages', 'log', 'items', 'photos']);
  const COLS = Object.keys(SHEETS);

  function toRow(col, x) {
    return Object.fromEntries(SHEETS[col][1].map(([k, h]) => {
      let v = x[k];
      if (k === 'tags' || k === 'report' || k === 'support' || k === 'programs') v = (v || []).join(', ');
      else if (k === 'done' || k === 'approx') v = v ? 'Y' : (k === 'done' ? 'N' : '');
      else if (k === 'photo') v = v ? 'Y' : '';
      else if (JSON_KEYS.has(k)) v = v && (Array.isArray(v) ? v.length : Object.keys(v).length) ? JSON.stringify(v) : '';
      return [h, v ?? ''];
    }));
  }
  function fromRow(col, r) {
    const o = {};
    for (const [k, h] of SHEETS[col][1]) {
      let v = r[h];
      if (v === undefined) continue;
      if (DATE_KEYS.has(k)) v = U.toDateStr(v);
      else if (NUM_KEYS.has(k)) v = v === '' || v == null ? (k === 'lat' || k === 'lng' ? null : 0) : Number(v);
      else if (k === 'tags' || k === 'report' || k === 'support' || k === 'programs') v = String(v || '').split(',').map(t => t.trim()).filter(Boolean);
      else if (k === 'done' || k === 'approx') v = /^(y|yes|o|완료|true|1)$/i.test(String(v).trim());
      else if (k === 'photo') v = /^y$/i.test(String(v).trim()) ? 'Y' : null;
      else if (JSON_KEYS.has(k)) { try { v = v ? JSON.parse(v) : (k === 'jobAnalyses' ? [] : null); } catch { v = k === 'jobAnalyses' ? [] : null; } }
      else v = v == null ? '' : String(v).trim();
      o[k] = v;
    }
    if (!o.id) o.id = U.uid(col[0].toUpperCase());
    return o;
  }
  const keepRow = (col, o) => (col === 'reviews' ? o.targetId && (o.content || o.rating) : col === 'purchases' ? o.date || o.store || o.total : col === 'activities' ? o.content || o.type : col === 'events' ? o.title || o.date : col === 'perfs' ? o.item : col === 'trips' ? o.date : col === 'attends' ? o.pid && o.month : col === 'trainPlans' ? o.date && o.slot : o.name);
  function normalize(next) {
    for (const k of COLS) next[k] ||= [];
    next.settings ||= {};
    next.settings.orgName ||= '화성시아르딤복지관 직업지원팀';
    if (next.settings.cityMapUrl == null) next.settings.cityMapUrl = D.CITY_DASHBOARD_URL;
    next.settings.staff = (next.settings.staff || []).map(s => (typeof s === 'string' ? { name: s, program: '' } : { name: String(s.name || '').trim(), program: s.program || '' })).filter(s => s.name);
    if (!next.settings.staff.length) next.settings.staff = [{ name: '김정배', program: '' }];
    if (typeof next.settings.links === 'string') { try { next.settings.links = JSON.parse(next.settings.links); } catch { next.settings.links = null; } }
    if (!Array.isArray(next.settings.links)) next.settings.links = D.DEFAULT_LINKS.map(l => ({ ...l }));
    if (typeof next.settings.perfByProgram === 'string') { try { next.settings.perfByProgram = JSON.parse(next.settings.perfByProgram); } catch { next.settings.perfByProgram = null; } }
    next.settings.perfByProgram = { ...D.DEFAULT_PERF_BY_PROGRAM, ...(next.settings.perfByProgram || {}) };
    if (typeof next.settings.programs === 'string') { try { next.settings.programs = JSON.parse(next.settings.programs); } catch { next.settings.programs = []; } }
    if (!Array.isArray(next.settings.programs)) next.settings.programs = [];
    D.setCustomPrograms(next.settings.programs);
    // 대시보드에서 더한 세부사업(실적 명목)
    if (typeof next.settings.perfItems === 'string') { try { next.settings.perfItems = JSON.parse(next.settings.perfItems); } catch { next.settings.perfItems = {}; } }
    if (!next.settings.perfItems || typeof next.settings.perfItems !== 'object') next.settings.perfItems = {};
    D.setCustomItems(next.settings.perfItems);
    NO_PEOPLE.clear(); BASE_NO_PEOPLE.forEach(x => NO_PEOPLE.add(x));
    Object.values(next.settings.perfItems).flat().forEach(x => { if (x && x.countOnly && x.name) NO_PEOPLE.add(x.name); });
    next.cards.forEach(c => place(c));
    next.businesses.forEach(b => { if (!D.STAGE[b.stage]) b.stage = '발굴'; place(b); });
    next.networks.forEach(n => { if (!D.NET_STATUS.includes(n.status)) n.status = '보통'; place(n); });
    return next;
  }

  /** 좌표가 없으면 주소에서 읍·면·동을 찾아 그 중심에 대략 표시 */
  function place(x) {
    const has = x.lat != null && x.lng != null && x.lat !== '' && !isNaN(x.lat) && !isNaN(x.lng);
    if (!x.area && has) x.area = D.areaAt(+x.lat, +x.lng);
    if (!x.area && x.address) x.area = D.detectArea(x.address);
    if (!has && D.AREA_BY_NAME[x.area]) { x.lat = D.AREA_BY_NAME[x.area].lat; x.lng = D.AREA_BY_NAME[x.area].lng; x.approx = true; }
    return x;
  }

  /* ---------- 로컬 저장 (IndexedDB) ---------- */
  function openDb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB_NAME, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function readRaw() {
    try {
      const db = await openDb();
      return await new Promise((res, rej) => {
        const q = db.transaction('kv').objectStore('kv').get(KEY);
        q.onsuccess = () => res(q.result || null);
        q.onerror = () => rej(q.error);
      });
    } catch (e) {
      try { return JSON.parse(localStorage.getItem(DB_NAME) || 'null'); } catch { return null; }
    }
  }
  async function writeRaw(v) {
    try {
      const db = await openDb();
      await new Promise((res, rej) => {
        const t = db.transaction('kv', 'readwrite');
        t.objectStore('kv').put(v, KEY);
        t.oncomplete = res; t.onerror = () => rej(t.error);
      });
    } catch (e) {
      localStorage.setItem(DB_NAME, JSON.stringify(v));
    }
  }
  let saveTimer = null;
  function persistLocal() {
    if (REMOTE) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      try { await writeRaw(state); }
      catch (e) { App.toast('저장하지 못했습니다. 저장 공간이 부족할 수 있어요. 명함 사진을 줄이거나 엑셀로 백업하세요.', 'error'); }
    }, 150);
  }

  /* ---------- 공유 모드 (구글 Apps Script) ---------- */
  const sync = { status: REMOTE ? 'loading' : 'local', at: null, error: null };
  const syncListeners = new Set();
  const setSync = (status, error = null) => { sync.status = status; sync.error = error; if (status === 'saved') sync.at = new Date(); syncListeners.forEach(fn => fn(sync)); };
  const call = (fn, ...args) => new Promise((res, rej) => google.script.run.withSuccessHandler(res).withFailureHandler(rej)[fn](...args));
  let pending = 0;
  let calWarnAt = 0;
  function send(fn, ...args) {
    if (!REMOTE) return Promise.resolve();
    const quiet = args.length && args[args.length - 1] && args[args.length - 1].quiet === true ? (args.pop(), true) : false;
    pending++;
    setSync('saving');
    return call(fn, ...args)
      .then(r => {
        if (--pending === 0) setSync('saved');
        // 일정은 저장됐지만 구글 캘린더 반영이 안 된 경우 (1분에 한 번만 알림)
        if (r && r.calErr && Date.now() - calWarnAt > 60000) { calWarnAt = Date.now(); App.toast('일정은 저장했지만 구글 캘린더에는 못 넣었어요: ' + r.calErr, 'error'); }
        return r;
      })
      .catch(err => {
        pending--;
        setSync('error', err);
        if (!quiet) App.toast('구글 시트에 저장하지 못했습니다. 인터넷 연결을 확인하고 새로고침하세요. (' + (err && err.message || err) + ')', 'error');
        throw err;
      });
  }
  /* ---------- 보낼 기록 보관함 ----------
   * 등록·수정·삭제는 먼저 이 컴퓨터(보관함)에 적어 두고 구글 시트로 보낸다.
   * 인터넷이 끊기거나 서버가 잠깐 막혀도 지워지지 않고, 다시 연결되면 자동으로 다시 보낸다 */
  const OUTBOX = 'ardim.outbox.v1';
  let outbox = []; try { outbox = JSON.parse(localStorage.getItem(OUTBOX) || '[]') || []; } catch { outbox = []; }
  const saveOutbox = () => { try { localStorage.setItem(OUTBOX, JSON.stringify(outbox)); } catch {} };
  let flushing = false, retryT = null, tries = 0, warned = false;
  const PERMANENT = /권한이 없습니다|사용자 명단|데이터 관리 화면에서만|관리자만/;
  function queueApply(ops) {
    if (!REMOTE || !ops.length) return Promise.resolve();
    outbox.push({ ops, at: Date.now() });
    saveOutbox();
    flush();
    return Promise.resolve();
  }
  async function flush() {
    if (!REMOTE || flushing || !outbox.length) return;
    flushing = true; clearTimeout(retryT);
    while (outbox.length) {
      // 쌓인 것은 한 번에 묶어 보낸다 (최대 300줄)
      let n = 0, ops = [];
      while (n < outbox.length && ops.length + outbox[n].ops.length <= 300) { ops = ops.concat(outbox[n].ops); n++; }
      if (!n) { n = 1; ops = outbox[0].ops; }
      try {
        await send('api_apply', ops, { quiet: true });
        outbox.splice(0, n); saveOutbox(); tries = 0;
        if (warned) { warned = false; App.toast('보관해 둔 기록을 구글 시트에 모두 저장했어요.'); }
      } catch (err) {
        const msg = String(err && err.message || err);
        if (PERMANENT.test(msg)) {
          // 권한 문제는 다시 보내도 안 되므로 빼고 알린다 (묶음이면 하나씩 다시 시도)
          if (n > 1) { const one = outbox.splice(0, n); outbox.unshift(...one.map(x => ({ ...x, solo: true }))); saveOutbox(); continue; }
          outbox.shift(); saveOutbox();
          App.toast('저장하지 못한 기록이 있어요: ' + msg, 'error');
          continue;
        }
        tries++;
        if (!warned) { warned = true; App.toast(`구글 시트에 아직 저장하지 못했어요. 기록은 이 컴퓨터에 보관해 두었고 자동으로 다시 보낼게요. (${msg})`, 'error'); }
        retryT = setTimeout(flush, Math.min(60000, 4000 * 2 ** Math.min(tries, 4)));
        break;
      }
    }
    flushing = false;
    if (!outbox.length && !pending) setSync('saved');
    else if (outbox.length) setSync('error', new Error(`저장 대기 ${outboxSize()}건`));
  }
  const outboxSize = () => outbox.reduce((a, x) => a + x.ops.length, 0);
  /** 받아 온 시트 내용 위에 아직 못 보낸 기록을 덮어 화면에서 사라지지 않게 한다 */
  const SHEET_COL = () => Object.fromEntries(COLS.map(c => [SHEETS[c][0], c]));
  function applyOutbox(next) {
    if (!outbox.length) return next;
    const sc = SHEET_COL();
    outbox.forEach(({ ops }) => ops.forEach(o => {
      const col = sc[o.sheet]; if (!col || !next[col]) return;
      if (o.op === 'del') { next[col] = next[col].filter(x => x.id !== o.id); return; }
      const rec = fromRow(col, o.row || {}); rec.id = o.id;
      const i = next[col].findIndex(x => x.id === o.id);
      if (i >= 0) next[col][i] = { ...next[col][i], ...rec }; else next[col].push(rec);
    }));
    return next;
  }
  const opPut = (col, x) => ({ sheet: SHEETS[col][0], op: 'put', id: x.id, row: toRow(col, x) });
  const opDel = (col, id) => ({ sheet: SHEETS[col][0], op: 'del', id });
  const schema = () => Object.fromEntries([...COLS.map(c => [SHEETS[c][0], SHEETS[c][1].map(x => x[1])]), [STAFF_SHEET[0], STAFF_SHEET[1].map(x => x[1])]]);

  function fromServer(res) {
    const next = { version: 1 };
    for (const col of COLS) next[col] = (res.sheets[SHEETS[col][0]] || []).map(r => fromRow(col, r)).filter(o => keepRow(col, o));
    const st = res.settings || {};
    // 설정 시트의 항목을 모두 읽는다 (유류비·특근비 단가·실적 목표·소속·계정 이름 등). JSON 항목은 normalize에서 풀어 쓴다
    const { isDemo: _demo, ...rest } = st;
    next.settings = {
      ...rest,
      orgName: st.orgName || '', cityMapUrl: st.cityMapUrl ?? null, links: st.links || null, vworldKey: st.vworldKey || '', vworldDomain: st.vworldDomain || '', perfByProgram: st.perfByProgram || null,
      admins: st.admins || '', members: st.members || '', perms: st.perms || '',
      staff: (res.sheets[STAFF_SHEET[0]] || []).map(r => ({ name: r['이름'], program: r['소속 사업'] || '' })),
    };
    next.isDemo = st.isDemo === 'Y';
    aiServer = !!res.ai;
    if (res.access) access = { me: res.access.me || '', owner: res.access.owner || '', admin: !!res.access.admin, perms: res.access.perms || {} };
    return normalize(next);
  }
  function serverPayload(s) {
    const sheets = {};
    for (const col of COLS) sheets[SHEETS[col][0]] = s[col].map(x => toRow(col, x));
    sheets[STAFF_SHEET[0]] = s.settings.staff.map(x => ({ '이름': x.name, '소속 사업': x.program || '' }));
    // 설정은 항목을 빠짐없이 보낸다 (직원은 따로 '직원' 시트). 글자가 아닌 값은 JSON 글자로
    const settings = {};
    Object.entries(s.settings).forEach(([k, v]) => { if (k === 'staff' || v === undefined) return; settings[k] = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v); });
    settings.cityMapUrl = s.settings.cityMapUrl || '';
    settings.isDemo = s.isDemo ? 'Y' : '';
    if (!access.admin) { delete settings.admins; delete settings.members; delete settings.perms; }
    return { sheets, settings };
  }
  /** 팀 공유 모드의 사용 권한. 파일 버전은 늘 관리자 */
  let access = { me: '', owner: '', admin: true, perms: {} };
  const isAdmin = () => !REMOTE || access.admin;
  /** 이 사람의 메뉴 권한 (0 숨김 · 1 보기만 · 2 등록·수정 · 3 삭제까지). 파일 버전·관리자·정하지 않은 메뉴는 3 */
  const level = menu => (isAdmin() ? 3 : D.PERM_RANK[(access.perms || {})[menu]] ?? 3);
  const can = (menu, need) => level(menu) >= need;
  const accessInfo = () => ({ ...access });

  let lastSig = '';
  let aiServer = false;
  let writeSeq = 0, refreshT = null; // 이 컴퓨터에서 바꿀 때마다 1씩 는다
  async function refresh(first) {
    if (!REMOTE || (pending && !first)) return;
    const seq = writeSeq;
    try {
      const res = await call('api_load', schema());
      cacheWrite(res);
      // 불러오는 사이에 이 컴퓨터에서 입력·저장이 있었으면, 받은 내용은 그 전 것이라 버리고 잠시 뒤 다시 받는다
      if (pending || seq !== writeSeq || outbox.length) { clearTimeout(refreshT); refreshT = setTimeout(refresh, 4000); return; }
      const before = JSON.stringify(access);
      const next = applyOutbox(fromServer(res));
      const sig = JSON.stringify(next);
      if (before !== JSON.stringify(access)) lastSig = ''; // 내 권한이 바뀌면 화면을 다시 그린다
      if (sig !== lastSig) { lastSig = sig; state = next; notify(); }
      setSync('saved');
    } catch (err) {
      // 쓰던 중에 권한이 빠지거나 막히면: 저장해 둔 화면을 지우고 다시 열어 권한 요청 화면으로
      if (/사이트를 쓸 권한이 없습니다/.test(String(err && err.message || err))) { await clearCache(); location.reload(); return; }
      setSync('error', err);
    }
  }

  /** 현재 접속자 알리기·받기 (공유 모드에서만) */
  const presence = info => (REMOTE ? call('api_presence', info).catch(() => null) : Promise.resolve(null));
  /** 보내는 중인 저장이 모두 끝날 때까지 기다린다 (최대 20초) */
  async function whenSaved() {
    flush();
    for (let i = 0; i < 200 && (pending > 0 || (outbox.length && flushing)); i++) await new Promise(r => setTimeout(r, 100));
    return pending === 0 && !outbox.length;
  }
  /** 저장·새로고침 버튼: 내 저장을 끝낸 뒤 구글 시트에서 최신 내용을 다시 받아 화면을 새로 그린다 */
  async function reload() {
    if (!REMOTE) { persistLocal(); notify(); return { remote: false, saved: true }; }
    const saved = await whenSaved();
    lastSig = '';
    await refresh();
    if (sync.status === 'error') throw sync.error || new Error('불러오지 못했습니다');
    return { remote: true, saved };
  }

  /* ---------- 초기화 ---------- */
  /* ---------- 빠른 시작: 지난번에 받은 데이터를 이 기기에 두었다가 먼저 보여 주고, 최신 내용은 뒤에서 받아 바꾼다 ---------- */
  const CACHE_KEY = 'remoteCache';
  async function cacheRead() {
    try { const db = await openDb(); return await new Promise(res => { const q = db.transaction('kv').objectStore('kv').get(CACHE_KEY); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); } catch { return null; }
  }
  let cacheT = null;
  function cacheWrite(res) {
    clearTimeout(cacheT);
    cacheT = setTimeout(async () => { try { const db = await openDb(); db.transaction('kv', 'readwrite').objectStore('kv').put({ at: Date.now(), res }, CACHE_KEY); } catch {} }, 1500);
  }
  async function clearCache() {
    try { const db = await openDb(); await new Promise(res => { const t = db.transaction('kv', 'readwrite'); t.objectStore('kv').delete(CACHE_KEY); t.oncomplete = res; t.onerror = res; }); } catch {}
  }

  async function init() {
    if (REMOTE) {
      const cached = await cacheRead();
      if (cached && cached.res && cached.res.sheets) {
        // 저장해 둔 것으로 바로 화면을 연다 (위쪽에 '불러오는 중'). 받은 최신 내용이 다르면 화면을 바꾼다
        state = applyOutbox(fromServer(cached.res));
        lastSig = JSON.stringify(state);
        setSync('loading');
        setTimeout(() => refresh(true), 0);
      } else {
        const res = await call('api_load', schema());
        state = applyOutbox(fromServer(res));
        lastSig = JSON.stringify(state);
        cacheWrite(res);
        setSync('saved');
      }
      if (outbox.length) setTimeout(flush, 500); // 지난번에 못 보낸 기록부터 보낸다
      setInterval(refresh, 30000);
      window.addEventListener('online', flush);
      window.addEventListener('focus', () => { flush(); refresh(); });
      document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
      return state;
    }
    const raw = await readRaw();
    state = normalize(raw && raw.version ? raw : D.demo());
    if (!raw) persistLocal();
    return state;
  }

  const get = () => state;
  function notify() { listeners.forEach(fn => fn()); }
  function commit() { writeSeq++; persistLocal(); if (REMOTE) lastSig = JSON.stringify(state); notify(); }
  const subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn); };
  async function replace(next) {
    next = normalize(next);
    if (REMOTE) {
      // 사진은 시트 밖에서 따로 올린다
      const photos = next.cards.filter(c => typeof c.photo === 'string' && c.photo.startsWith('data:'));
      photos.forEach(c => { photoCache.set(c.id, c.photo); c.photo = 'Y'; });
      await send('api_replaceAll', serverPayload(next));
      for (const c of photos) await send('api_putPhoto', c.id, photoCache.get(c.id));
    }
    state = next; commit();
  }
  /** 엑셀 합치기: 지금 데이터는 그대로 두고, 파일에만 있는 줄(ID 기준)을 더한다. 직원 이름도 없는 사람만 더한다 */
  async function mergeIn(next) {
    next = normalize(next);
    const added = {}, ops = [];
    for (const col of COLS) {
      const have = new Set(state[col].map(x => x.id));
      const fresh = (next[col] || []).filter(x => x.id && !have.has(x.id));
      if (col === 'cards') fresh.forEach(c => { if (c.photo === 'Y') c.photo = null; }); // 사진은 파일에 없으므로 비운다
      if (!fresh.length) continue;
      state[col].push(...fresh);
      added[col] = fresh.length;
      fresh.forEach(x => ops.push(opPut(col, x)));
    }
    const names = new Set(state.settings.staff.map(x => x.name));
    const newStaff = (next.settings.staff || []).filter(x => x.name && !names.has(x.name));
    commit();
    if (REMOTE) {
      for (let i = 0; i < ops.length; i += 300) queueApply(ops.slice(i, i + 300));
      if (newStaff.length) await saveSettings({ staff: [...state.settings.staff, ...newStaff] });
    } else if (newStaff.length) await saveSettings({ staff: [...state.settings.staff, ...newStaff] });
    return { added, staff: newStaff.length, total: ops.length };
  }
  /** 예전 직접 입력 실적: 비고에 '사업체 · 내용'으로 붙여 넣던 것을 사업체·기관 칸으로 나눈다 (사업체개발은 비고 전체가 이름) */
  function splitPerfPlaces() {
    const fix = state.perfs.filter(p => !p.place && p.note).map(p => {
      const i = p.note.indexOf(' · ');
      if (i > 0) return { id: p.id, place: p.note.slice(0, i), note: p.note.slice(i + 3) };
      if (p.item === '사업체개발' && p.note.length <= 40 && !/\n/.test(p.note)) return { id: p.id, place: p.note, note: '' };
      if (p.note.length <= 15 && !/\s/.test(p.note.trim())) return { id: p.id, place: p.note.trim(), note: '' }; // 띄어쓰기 없는 짧은 이름 (예: 이항섭)
      return null;
    }).filter(Boolean);
    if (fix.length) putMany('perf', fix);
    return fix.length;
  }
  async function saveSettings(patch) {
    Object.assign(state.settings, patch);
    normalize(state);
    commit();
    if (REMOTE) await send('api_saveSettings', serverPayload(state).settings, serverPayload(state).sheets[STAFF_SHEET[0]]);
  }

  /* ---------- CRUD ---------- */
  const COL = { biz: 'businesses', net: 'networks', card: 'cards', act: 'activities', ev: 'events', perf: 'perfs', trip: 'trips', jp: 'jobPeople', att: 'attends', tp: 'trainPlans', cl: 'clients', pur: 'purchases', rev: 'reviews' };
  const PREFIX = { biz: 'B', net: 'N', card: 'C', act: 'A', ev: 'E', perf: 'P', trip: 'T', jp: 'J', att: 'W', tp: 'R', cl: 'L', rev: 'V' };
  const find = (kind, id) => state[COL[kind]].find(x => x.id === id);
  const photoCache = new Map();
  let section = ''; // 지금 열어 둔 구역의 사업 (종합·업무도구·데이터 관리에서는 '')

  /** 새로 만드는 사업체는 지금 열어 둔 구역의 것으로 (직접 고른 구분이 있으면 그대로). 기관은 구역이 없다 */
  const tagSection = (kind, rec) => { if (kind === 'biz' && section && !(rec.programs && rec.programs.length)) rec.programs = [section]; };

  function upsert(kind, obj) {
    const col = COL[kind];
    const list = state[col];
    if (!obj.id) obj.id = U.uid(PREFIX[kind]);
    Object.keys(obj).forEach(k => obj[k] === undefined && delete obj[k]);
    const i = list.findIndex(x => x.id === obj.id);
    const before = i >= 0 ? list[i] : null;
    if (!before) tagSection(kind, obj);
    if (!['act', 'ev', 'perf', 'trip'].includes(kind)) { obj.updatedAt = U.today(); if (!before) obj.createdAt = U.today(); }
    let photoOp = null;
    if (REMOTE && kind === 'card' && 'photo' in obj) {
      if (typeof obj.photo === 'string' && obj.photo.startsWith('data:')) { photoCache.set(obj.id, obj.photo); photoOp = ['api_putPhoto', obj.id, obj.photo]; obj.photo = 'Y'; }
      else if (!obj.photo && before && before.photo) { photoCache.delete(obj.id); photoOp = ['api_delPhoto', obj.id]; obj.photo = null; }
    }
    const rec = before ? { ...before, ...obj } : obj;
    if (kind === 'biz' || kind === 'net' || kind === 'card') place(rec);
    if (i >= 0) list[i] = rec; else list.push(rec);
    commit();
    if ((kind === 'biz' || kind === 'net' || kind === 'card') && rec.address && (rec.approx || rec.lat == null) && (!before || before.address !== rec.address || before.lat == null)) refine(kind, rec.id);
    if (REMOTE) {
      queueApply([opPut(col, rec)]);
      if (photoOp) send(...photoOp).catch(() => {});
    }
    return rec;
  }

  /** 주소로 정확한 좌표를 찾아 대략 위치를 바꾼다 (인터넷 필요, 실패하면 그대로 둔다) */
  const refining = new Map(); // 같은 곳을 동시에 두 번 찾지 않게
  function refine(kind, id) {
    const k = kind + id;
    if (!refining.has(k)) refining.set(k, refineOnce(kind, id).finally(() => refining.delete(k)));
    return refining.get(k);
  }
  async function refineOnce(kind, id) {
    if (!window.M || !M.geocode) return;
    const x = find(kind, id);
    if (!x || !x.address) return;
    try {
      const r = await M.geocode(x.address);
      if (!r || r.lat < 36.9 || r.lat > 37.4 || r.lng < 126.5 || r.lng > 127.25) return false; // 화성시 밖이면 무시
      const cur = find(kind, id);
      if (cur && (cur.approx || cur.lat == null)) upsert(kind, { id, lat: r.lat, lng: r.lng, approx: !!r.approx, area: D.areaAt(r.lat, r.lng) || cur.area || '' });
      return true;
    } catch { return false; /* 오프라인 등 */ }
  }

  /** 여러 건을 한 번에 추가 (파일로 일괄 등록) */
  function upsertMany(kind, objs) {
    const col = COL[kind];
    const recs = objs.map(o => {
      const rec = { ...o, id: o.id || U.uid(PREFIX[kind]) };
      if (kind !== 'act' && kind !== 'ev') { rec.createdAt = rec.createdAt || U.today(); rec.updatedAt = U.today(); }
      if (kind === 'biz' || kind === 'net' || kind === 'card') place(rec);
      tagSection(kind, rec);
      state[col].push(rec);
      return rec;
    });
    commit();
    if (REMOTE && recs.length) queueApply(recs.map(r => opPut(col, r)));
    return recs;
  }

  /** 여러 건을 한 번에 저장(있으면 고치고 없으면 추가). 출석부처럼 칸을 여러 개 바꿀 때 한 번만 보낸다 */
  function putMany(kind, objs) {
    const col = COL[kind];
    const list = state[col];
    const recs = objs.map(o => {
      const id = o.id || U.uid(PREFIX[kind]);
      const i = list.findIndex(x => x.id === id);
      const rec = i >= 0 ? { ...list[i], ...o, id } : { ...o, id };
      if (i >= 0) list[i] = rec; else list.push(rec);
      return rec;
    });
    commit();
    if (REMOTE && recs.length) queueApply(recs.map(r => opPut(col, r)));
    return recs;
  }
  /** 여러 건 삭제 (되돌리기 가능) */
  function removeMany(kind, ids) {
    const col = COL[kind];
    const set = new Set(ids);
    const gone = state[col].filter(x => set.has(x.id));
    if (!gone.length) return null;
    state[col] = state[col].filter(x => !set.has(x.id));
    commit();
    if (REMOTE) queueApply(gone.map(x => opDel(col, x.id)));
    return () => putMany(kind, gone);
  }

  function remove(kind, id) {
    const col = COL[kind];
    const list = state[col];
    const i = list.findIndex(x => x.id === id);
    if (i < 0) return null;
    const [gone] = list.splice(i, 1);
    const removed = { acts: [], evs: [], cards: [], revs: [] };
    if (kind === 'biz' || kind === 'net') {
      removed.acts = state.activities.filter(a => a.targetType === kind && a.targetId === id);
      removed.revs = state.reviews.filter(r => r.targetType === kind && r.targetId === id);
      state.reviews = state.reviews.filter(r => !removed.revs.includes(r));
      removed.evs = state.events.filter(e => e.targetType === kind && e.targetId === id);
      state.activities = state.activities.filter(a => !(a.targetType === kind && a.targetId === id));
      state.events = state.events.filter(e => !(e.targetType === kind && e.targetId === id));
      state.cards.forEach(c => { if (c.linkType === kind && c.linkId === id) { removed.cards.push(c); c.linkType = ''; c.linkId = ''; } });
    }
    commit();
    if (REMOTE) {
      queueApply([opDel(col, id), ...removed.acts.map(a => opDel('activities', a.id)), ...removed.evs.map(e => opDel('events', e.id)), ...removed.revs.map(r => opDel('reviews', r.id)), ...removed.cards.map(c => opPut('cards', c))]);
      if (kind === 'card' && gone.photo) send('api_delPhoto', id).catch(() => {}); // 되돌리기 시 사진은 복구되지 않음
    }
    return () => { // 되돌리기
      list.splice(Math.min(i, list.length), 0, gone);
      state.activities.push(...removed.acts);
      state.events.push(...removed.evs);
      state.reviews.push(...removed.revs);
      removed.cards.forEach(c => { c.linkType = kind; c.linkId = id; });
      if (kind === 'card' && REMOTE && gone.photo) gone.photo = photoCache.has(id) ? gone.photo : null;
      commit();
      if (REMOTE) {
        queueApply([opPut(col, gone), ...removed.acts.map(a => opPut('activities', a)), ...removed.evs.map(e => opPut('events', e)), ...removed.revs.map(r => opPut('reviews', r)), ...removed.cards.map(c => opPut('cards', c))]);
        if (kind === 'card' && photoCache.has(id)) send('api_putPhoto', id, photoCache.get(id)).catch(() => {});
      }
    };
  }

  /* ---------- 중복 찾기 · 합치기 ---------- */
  const orgKey = U.orgKey;
  const digits = s => String(s || '').replace(/\D/g, '');
  /** 같은 곳·같은 사람으로 볼 열쇠들. 열쇠 하나라도 같으면 중복 의심 */
  function dupKeys(kind, x) {
    const k = [];
    if (kind === 'card') {
      if (digits(x.mobile).length >= 10) k.push(['m' + digits(x.mobile), '휴대전화 같음']);
      if (x.email && x.email.includes('@')) k.push(['e' + x.email.trim().toLowerCase(), '이메일 같음']);
      if (U.norm(x.name) && orgKey(x.org)) k.push(['o' + U.norm(x.name) + '|' + orgKey(x.org), '이름·소속 같음']);
    } else {
      if (orgKey(x.name).length >= 2) k.push(['n' + orgKey(x.name), '이름 같음']);
      if (kind === 'biz' && digits(x.bizNo).length === 10) k.push(['b' + digits(x.bizNo), '사업자번호 같음']);
      if (digits(x.phone).length >= 9) k.push(['p' + digits(x.phone), '대표 전화 같음']);
    }
    return k;
  }
  /** 중복을 따질 때의 구역: 사업체와, 사업체에 연결된 담당자만 구역이 있다 */
  const dupOwner = (kind, x) => (kind === 'biz' ? x : kind === 'card' && x.linkType === 'biz' ? find('biz', x.linkId) : null);
  const apart = (a, b) => !!a && !!b && !sameSection(a, b);
  /** kind 전체에서 중복 의심 묶음: id → [{ x, why }] */
  function dupIndex(kind) {
    const list = state[COL[kind]];
    const bucket = new Map();
    list.forEach(x => dupKeys(kind, x).forEach(([key, why]) => { if (!bucket.has(key)) bucket.set(key, []); bucket.get(key).push([x, why]); }));
    const out = new Map();
    bucket.forEach(group => {
      if (group.length < 2) return;
      group.forEach(([x]) => group.forEach(([y, why]) => {
        if (x.id === y.id || apart(dupOwner(kind, x), dupOwner(kind, y))) return;
        const arr = out.get(x.id) || out.set(x.id, []).get(x.id);
        const hit = arr.find(d => d.x.id === y.id);
        if (hit) { if (!hit.why.includes(why)) hit.why.push(why); } else arr.push({ x: y, why: [why] });
      }));
    });
    return out;
  }
  /** 새로 등록하려는 것과 겹치는 기존 항목 */
  function dupesOf(kind, obj) {
    const keys = new Map(dupKeys(kind, obj));
    const out = [];
    state[COL[kind]].forEach(y => {
      if (y.id === obj.id || isPending(y)) return; // 미등록(연락만 한 곳)은 중복으로 보지 않는다
      if (apart(dupOwner(kind, obj), dupOwner(kind, y))) return; // 다른 구역에 같은 사업체가 있는 것은 따로 등록하는 것
      const why = dupKeys(kind, y).filter(([k]) => keys.has(k)).map(([, w]) => w);
      if (why.length) out.push({ x: y, why });
    });
    return out;
  }
  /** dropId를 keepId에 합친다: 빈 칸 채우기, 활동·일정·명함 연결 옮기기, dropId 삭제 */
  function merge(kind, keepId, dropId) {
    const col = COL[kind];
    let keep = find(kind, keepId), drop = find(kind, dropId);
    if (!keep || !drop || keep === drop) return null;
    if (kind === 'card' && !keep.photo && drop.photo) [keep, drop] = [drop, keep]; // 사진 있는 쪽을 남긴다
    const patch = { id: keep.id };
    const empty = v => v == null || v === '' || v === 0 || (Array.isArray(v) && !v.length) || (typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length);
    Object.keys(drop).forEach(k => {
      if (['id', 'createdAt', 'updatedAt', 'photo', 'lat', 'lng', 'approx', 'area'].includes(k)) return;
      const kv = keep[k], dv = drop[k];
      if (empty(dv)) return;
      if (k === 'jobAnalyses') patch[k] = [...(kv || []), ...dv.filter(j => !(kv || []).some(o => o.id === j.id))];
      else if (Array.isArray(dv)) patch[k] = [...new Set([...(kv || []), ...dv])];
      else if (k === 'memo' && kv && !String(kv).includes(dv)) patch[k] = `${kv}\n${dv}`;
      else if (empty(kv)) patch[k] = dv;
    });
    if (kind !== 'card' ? (keep.approx || keep.lat == null) && drop.lat != null && !drop.approx : keep.lat == null && drop.lat != null) Object.assign(patch, { lat: drop.lat, lng: drop.lng, approx: !!drop.approx, area: drop.area || keep.area });
    if (kind === 'biz' && D.STAGE[drop.stage] && D.STAGE[keep.stage] && drop.stage !== '보류' && (keep.stage === '보류' || D.STAGE[drop.stage].i > D.STAGE[keep.stage].i)) patch.stage = drop.stage;
    if (kind === 'biz') patch.placements = Math.max(Number(keep.placements) || 0, Number(drop.placements) || 0);
    const moved = [];
    if (kind !== 'card') {
      state.activities.forEach(a => { if (a.targetType === kind && a.targetId === drop.id) { a.targetId = keep.id; moved.push(['activities', a]); } });
      state.events.forEach(v => { if (v.targetType === kind && v.targetId === drop.id) { v.targetId = keep.id; moved.push(['events', v]); } });
      state.reviews.forEach(r => { if (r.targetType === kind && r.targetId === drop.id) { r.targetId = keep.id; moved.push(['reviews', r]); } });
      state.cards.forEach(c => { if (c.linkType === kind && c.linkId === drop.id) { c.linkId = keep.id; moved.push(['cards', c]); } });
    }
    state[col] = state[col].filter(x => x.id !== drop.id);
    upsert(kind, patch); // commit + 저장
    if (REMOTE) {
      queueApply([...moved.map(([c, r]) => opPut(c, r)), opDel(col, drop.id)]);
      if (kind === 'card' && drop.photo) send('api_delPhoto', drop.id).catch(() => {});
    }
    return keep.id;
  }


  /** 명함 사진: 로컬 모드는 data URL, 공유 모드는 필요할 때 시트에서 불러온다 */
  /** 구매·지출 사진: 이름(id)으로 저장·불러오기. 팀 공유면 서버 사진 시트에, 혼자 쓰면 기록 안에 그대로 둔다 */
  const imgLoading = new Set();
  function img(id) {
    if (!id) return null;
    if (photoCache.has(id)) return photoCache.get(id);
    if (REMOTE && !imgLoading.has(id)) {
      imgLoading.add(id);
      call('api_getPhoto', id).then(d => { photoCache.set(id, d || null); notify(); }).catch(() => {}).finally(() => imgLoading.delete(id));
    }
    return null;
  }
  /** 사진 한 장을 확실히 받아 온다 (PDF 만들 때) */
  async function imgAsync(id) {
    if (photoCache.has(id) && photoCache.get(id)) return photoCache.get(id);
    if (!REMOTE) return null;
    const d = await call('api_getPhoto', id).catch(() => null);
    photoCache.set(id, d || null);
    return d || null;
  }
  async function putImg(id, dataUrl) { photoCache.set(id, dataUrl); if (REMOTE) await send('api_putPhoto', id, dataUrl); }
  function delImg(id) { photoCache.delete(id); if (REMOTE) send('api_delPhoto', id).catch(() => {}); }
  const photoLoading = new Set();
  function photo(c) {
    if (!c || !c.photo) return null;
    if (typeof c.photo === 'string' && c.photo.startsWith('data:')) return c.photo;
    if (!REMOTE) return null;
    if (photoCache.has(c.id)) return photoCache.get(c.id);
    if (!photoLoading.has(c.id)) {
      photoLoading.add(c.id);
      call('api_getPhoto', c.id).then(d => { photoCache.set(c.id, d || null); notify(); }).catch(() => {}).finally(() => photoLoading.delete(c.id));
    }
    return null;
  }

  /* ---------- 직원 · 소속 · 보기 범위 ---------- */
  const staff = () => state.settings.staff;
  const programOf = name => (staff().find(s => s.name === name) || {}).program || '';
  /** 사업체·기관이 어느 사업 지도에 나오는지: 직접 고른 사업, 없으면 담당 직원의 소속 사업 */
  const programsOf = x => ((x && x.programs && x.programs.length) ? x.programs : [programOf(x && x.staff)].filter(Boolean));
  /* ---------- 구역 (현장중심 · 고용공단) ----------
   * 사업체·기관은 등록한 구역의 것이고 그 구역 탭에서만 보인다. 구역은 '사업 구분' 칸에 남고, 비어 있으면 담당 직원의 소속을 따른다 */
  const setSection = v => { section = v && D.PROGRAM[v] && D.PROGRAM[v].map ? v : ''; };
  const getSection = () => section;
  /** 지금 구역(또는 prog)의 것인가. 구역이 없으면 모두 */
  const inSection = (x, prog = section) => !prog || programsOf(x).includes(prog);
  /** 두 사업체가 같은 구역인가 (어느 한쪽이 미지정이면 같다고 본다). 사업체 중복 확인은 같은 구역 안에서만 한다 */
  const sameSection = (a, b) => { const x = programsOf(a), y = programsOf(b); return !x.length || !y.length || x.some(k => y.includes(k)); };
  /* 이름으로 찾아 기록을 이어 붙일 때: 다른 구역의 같은 이름은 건드리지 않는다 (구역마다 따로 등록).
     구분이 아직 없는 곳은 쓸 수 있고, 거기에 기록을 남기면 지금 구역 것으로 정해진다 */
  const isHere = x => inSection(x) || !programsOf(x).length;
  const pickHere = (list, match) => list.find(x => match(x) && inSection(x)) || list.find(x => match(x) && isHere(x));
  /* 저장 권한이 없으면 그대로 둔다 (서버가 저장 묶음 전체를 거절하지 않게) */
  const claim = x => (x && section && !programsOf(x).length && (can('biz', 2) || can('contacts', 2)) ? upsert('biz', { id: x.id, programs: [section] }) : x);
  const lsGet = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch { /* 저장 불가 환경 */ } };
  let scope = lsGet('ardim.scope') || 'all';
  const getScope = () => scope;
  function setScope(v) { scope = v; lsSet('ardim.scope', v); notify(); }
  /** 이 PC를 쓰는 사람: 고른 사람이 지금 보는 구역(예: 현장중심) 직원이면 그 사람, 아니면 로그인한 계정의 이름, 그것도 아니면 구역의 첫 직원.
   *  (다른 구역 직원 이름으로 저장되면 지금 화면에 안 보이는 일을 막는다) */
  function me() {
    const m = lsGet('ardim.me'), here = staffHere(), inHere = n => here.some(s => s.name === n);
    if (m && staff().some(s => s.name === m) && inHere(m)) return m;
    let names = {}; try { const v = state.settings.accNames; names = (v && typeof v === 'object') ? v : JSON.parse(v || '{}') || {}; } catch { names = {}; }
    const acc = names[String(access.me || '').toLowerCase()];
    if (acc && inHere(acc)) return acc;
    return (here[0] || staff()[0] || {}).name || '';
  }
  function setMe(v) { lsSet('ardim.me', v); notify(); }
  function staffInScope(name, sc = scope) {
    if (sc === 'all') return true;
    if (sc.startsWith('p:')) return programOf(name) === sc.slice(2); // 구역(현장중심·고용공단 등)은 그 소속 직원 것만. 서로 섞이지 않게
    if (sc.startsWith('s:')) return name === sc.slice(2);
    return true;
  }
  /** 지금 보는 범위의 직원 (현장중심이면 장애인개발원 소속만) */
  /** 지금 보는 구역(소속)의 직원만. 구역에 직원이 없으면 빈 목록 (다른 구역 직원으로 저장되지 않게) */
  const staffHere = () => (scope === 'all' ? staff() : staff().filter(x => staffInScope(x.name)));
  const inScope = (name, sc = scope) => staffInScope(name, sc);
  function scopeLabel() {
    if (scope.startsWith('p:')) return D.progLabel(scope.slice(2));
    if (scope.startsWith('s:')) return scope.slice(2) + ' 담당';
    return '전체 팀';
  }
  /** 현재 보기 범위(전체 팀/소속/직원)에 해당하는 데이터 */
  /** 연락이력에만 있는 곳(미등록)은 사업체·지도·대시보드에 안 나온다. 연락이력에서 '등록'을 눌러야 나온다 */
  const isPending = b => !!b && b.pending === 'Y';
  function view(sc = scope) {
    if (sc === 'all') return { ...state, businesses: state.businesses.filter(b => !isPending(b)) };
    const inSc = n => staffInScope(n, sc);
    // 구역(현장중심·고용공단)은 사업체의 '사업 구분'으로, 한 사람 보기는 담당 직원으로 거른다
    // 기관(네트워크)은 두 구역이 함께 쓰는 것이라 구역 화면에는 없고 종합에서만 보인다
    const inSec = sc.startsWith('p:');
    const biz = state.businesses.filter(b => (inSec ? programsOf(b).includes(sc.slice(2)) : inSc(b.staff)) && !isPending(b));
    const net = inSec ? [] : state.networks.filter(n => inSc(n.staff));
    const ids = new Set([...biz.map(b => 'biz' + b.id), ...net.map(n => 'net' + n.id)]);
    const inT = x => !x.targetType || (inSec && x.targetType === 'net') || ids.has(x.targetType + x.targetId);
    return {
      ...state,
      businesses: biz, networks: net,
      cards: state.cards.filter(c => !c.linkType || ids.has(c.linkType + c.linkId)),
      activities: state.activities.filter(a => inSc(a.staff) || (a.targetType && ids.has(a.targetType + a.targetId))),
      events: state.events.filter(x => (x.staff ? inSc(x.staff) : inT(x))),
      perfs: state.perfs.filter(p => inSc(p.staff)),
      trips: state.trips.filter(t => inSc(t.staff)),
      clients: state.clients.filter(c => inSc(c.staff)),
    };
  }


  /* ---------- 파생 조회 ---------- */
  const actsOf = (kind, id) => state.activities.filter(a => a.targetType === kind && a.targetId === id).sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const eventsOf = (kind, id) => state.events.filter(e => e.targetType === kind && e.targetId === id).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const cardsOf = (kind, id) => state.cards.filter(c => c.linkType === kind && c.linkId === id);
  const lastAct = (kind, id) => actsOf(kind, id)[0] || null;
  const nextEvent = (kind, id) => eventsOf(kind, id).find(e => !e.done) || null;
  const targetOf = x => (x.targetType && x.targetId ? find(x.targetType, x.targetId) : null);
  const linkOf = c => (c.linkType && c.linkId ? find(c.linkType, c.linkId) : null);

  function stats(v = view()) {
    const ym = U.today().slice(0, 7);
    const b = v.businesses;
    const byStage = Object.fromEntries(D.STAGES.map(s => [s.key, 0]));
    b.forEach(x => { byStage[x.stage] = (byStage[x.stage] || 0) + 1; });
    const placedPeople = b.reduce((s, x) => s + (Number(x.placements) || 0), 0);
    const newThisMonth = b.filter(x => (x.discoveredAt || '').startsWith(ym)).length;
    const active = D.ACTIVE_STAGES.reduce((s, k) => s + (byStage[k] || 0), 0);
    const mandatoryBiz = b.filter(x => D.mandatoryCount(x.employees) > 0).length;
    const netActive = v.networks.filter(n => n.status === '활발').length;
    const ids = new Set([...b.map(x => 'biz' + x.id), ...v.networks.map(x => 'net' + x.id)]);
    const revs = (state.reviews || []).filter(r => ids.has(r.targetType + r.targetId));
    const rated = revs.filter(r => Number(r.rating) > 0);
    const reviewAvg = rated.length ? (rated.reduce((t, r) => t + Number(r.rating), 0) / rated.length).toFixed(1) : '';
    const reviewsThisMonth = revs.filter(r => (r.date || '').startsWith(ym)).length;
    return { total: b.length, byStage, placedPeople, newThisMonth, active, mandatoryBiz, netTotal: v.networks.length, netActive, reviewTotal: revs.length, reviewAvg, reviewsThisMonth, placedBiz: byStage['채용연계'] || 0 };
  }

  /** 직원별·소속별 실적 (전체 팀 기준, prog를 주면 그 구역 사업체·기관만) */
  function staffStats(prog = '') {
    const ym = U.today().slice(0, 7);
    const bizAll = state.businesses.filter(x => inSection(x, prog)), netAll = state.networks;
    const row = name => {
      const b = bizAll.filter(x => x.staff === name);
      return {
        biz: b.length,
        active: b.filter(x => D.ACTIVE_STAGES.includes(x.stage)).length,
        placedBiz: b.filter(x => x.stage === '채용연계').length,
        placed: b.reduce((s, x) => s + (Number(x.placements) || 0), 0),
        net: netAll.filter(x => x.staff === name).length,
        actsMonth: state.activities.filter(a => a.staff === name && a.date.startsWith(ym)).length,
      };
    };
    const people = staff().map(s => ({ ...s, ...row(s.name) }));
    const sum = list => list.reduce((t, r) => { for (const k of ['biz', 'active', 'placedBiz', 'placed', 'net', 'actsMonth']) t[k] = (t[k] || 0) + r[k]; return t; }, {});
    const groups = [...D.PROGRAMS.map(p => p.key), ''].map(key => ({ key, people: people.filter(p => (p.program || '') === key) })).filter(g => g.people.length).map(g => ({ ...g, total: sum(g.people) }));
    const known = new Set(staff().map(s => s.name));
    const orphan = bizAll.filter(b => !known.has(b.staff)).length;
    return { groups, total: sum(people), orphan };
  }

  /* ---------- 실적 ---------- */
  /** 직원의 실적 분류표 이름 (현장중심직업재활센터 / 고용지원사업) */
  const perfSetOf = staffName => state.settings.perfByProgram[programOf(staffName)] || '';
  /** 사업체 최초 등록일: 발굴일과 첫 연락 기록 중 이른 날 (오늘 입력해도 처음 만난 날이 9월이면 9월) */
  function bizFirst(b) {
    if (!b) return '';
    const ds = [b.discoveredAt, ...state.activities.filter(a => a.targetType === 'biz' && a.targetId === b.id && a.type !== '발굴').map(a => a.date)].filter(U.isDate);
    return ds.sort()[0] || '';
  }
  /** 실적에 쓰는 날짜: 발굴(사업체 등록) 기록은 입력한 날이 아니라 사업체의 최초 등록일 */
  function perfDate(a, t = targetOf(a)) {
    if (a.type === '발굴' && a.targetType === 'biz' && t) return bizFirst(t) || a.date;
    return a.date;
  }
  /** 활동 기록의 실적 분류: {set, big, mid, item} 또는 null */
  /** 활동 기록의 실적 분류: {set, big, mid, item} 또는 null.
   *  실적은 '실적' 화면에서 넣은 것만 센다 (연락이력·사업체 개발·상세 화면 기록은 실적이 아님) */
  const isPerfEntry = a => !!a && a.fromPerf === 'Y';
  function perfOf(a) {
    if (!isPerfEntry(a) || !a.perf || a.perf === '제외') return null;
    const set = perfSetOf(a.staff);
    const def = D.PERF_SETS[set];
    if (!def || !def.items.includes(a.perf)) return null;
    return { set, big: def.big, mid: def.mid, item: a.perf };
  }
  /** 기간(YYYY-MM) 안의 실적 기록. d = 실적 날짜(발굴 기록은 최초 등록일) */
  function perfRows(month, v = view()) {
    return v.activities.map(a => { const t = targetOf(a); return { a, t, d: perfDate(a, t) }; }).filter(r => r.d.startsWith(month))
      .map(r => ({ ...r, p: perfOf(r.a) })).filter(r => r.p)
      .sort((x, y) => x.d.localeCompare(y.d) || x.p.item.localeCompare(y.p.item));
  }
  /** 이 달 연락 중 실적에 자동으로 안 들어간 것 (이미 개발한 사업체에 다시 연락 등). 골라서 넣을 수 있다 */
  function perfLeft() { return []; }


  /* ---------- 연인원 / 실인원 / 횟수 ----------
     한 사람이 한 번 받으면 1/1/1, 같은 사람이 두 번이면 2/1/2.
     현장중심 직업훈련은 (훈련받은 날 수의 합 / 훈련 인원 / 훈련한 날짜 수): 1명이 한 달 20일 나가면 20/1/20.
     사업체개발처럼 사람을 세지 않는 항목은 횟수만. */
  const pplOf = r => String((r && r.ppl) || '').split(/[,，、/·;\n]+/).map(x => x.trim()).filter(Boolean);
  const BASE_NO_PEOPLE = ['사업체개발', '고용자원개발', '사업체관리', '고용네트워크'];
  const NO_PEOPLE = new Set(BASE_NO_PEOPLE); // + 대시보드에서 '횟수만'으로 더한 세부사업
  const isTrain = item => /훈련/.test(item || '');
  /** lines: [{ item, d, ppl: [이름], n: 이름이 없을 때 인원, key: 이름이 없을 때 같은 사람으로 볼 사업체·기관 }] → { yeon, sil, cnt } (사람을 안 세는 항목은 yeon·sil = null) */
  function perfCount(lines, item) {
    const L = item ? lines.filter(l => l.item === item) : lines;
    if (item && NO_PEOPLE.has(item)) return { yeon: null, sil: null, cnt: L.length };
    // 이름이 없는 줄은 같은 사업체·기관(또는 '사업체·기관·이름' 칸에 적은 이름)이면 같은 사람으로 본다
    const names = new Set(), keys = new Map();
    let yeon = 0, unnamed = 0;
    L.forEach(l => {
      const ppl = l.ppl || [];
      if (ppl.length) { yeon += ppl.length; ppl.forEach(x => names.add(x)); return; }
      const k = Number(l.n) || 1; yeon += k;
      if (l.key) keys.set(l.key, Math.max(keys.get(l.key) || 0, k)); else unnamed += k;
    });
    return { yeon, sil: names.size + unnamed + [...keys.values()].reduce((a, b) => a + b, 0), cnt: isTrain(item) ? new Set(L.map(l => l.d)).size : yeon };
  }
  /** 실적 표 (구글 시트 '실적(기타)' 열 순서). 직접 입력한 실적 + 활동 기록 자동 집계(날짜·세부사업별 한 줄) */
  function perfTable(month, set, withActs = true, v = view()) {
    const def = D.PERF_SETS[set];
    if (!def) return [];
    // 참여자 이름이 있으면 그 해 처음 나온 사람 = 신규, 몇 번째인지 = 회차
    const seen = new Map();
    const yearRecs = [...v.perfs.filter(p => p.set === set), ...v.activities.filter(a => a.perf && a.perf !== '제외')]
      .filter(r => (r.date || '').slice(0, 4) === month.slice(0, 4) && pplOf(r).length).sort((a, b) => (a.date || '').localeCompare(b.date || '') || String(a.id).localeCompare(String(b.id)));
    const info = new Map();
    yearRecs.forEach(r => { const item = r.item || r.perf; let fresh = 0, round = 0; pplOf(r).forEach(x => { const k = item + '|' + x, c = (seen.get(k) || 0) + 1; seen.set(k, c); if (c === 1) fresh++; round = c; }); info.set(r.id, { fresh, round: pplOf(r).length === 1 ? round : '' }); });
    const rows = v.perfs.filter(p => p.set === set && (p.date || '').startsWith(month)).map(p => {
      const ppl = pplOf(p), inf = info.get(p.id);
      return {
        kind: 'manual', id: p.id, date: p.date, big: def.big, mid: def.mid, item: p.item,
        people: ppl.length || p.people || '', newPeople: inf ? inf.fresh : p.newPeople || '', round: inf ? inf.round : p.round || '', note: [p.place, ppl.join(', '), p.note].filter(Boolean).join(' · '), src: `직접 입력 · ${p.staff || ''}`,
      };
    });
    if (withActs) {
      const groups = new Map();
      perfRows(month, v).filter(r => r.p.set === set).forEach(({ a, p, t, d }) => {
        const k = d + '|' + p.item;
        const g = groups.get(k) || { kind: 'auto', date: d, big: def.big, mid: def.mid, item: p.item, people: 0, targets: new Map(), n: 0 };
        g.n++; g.people += pplOf(a).length || Number(a.people) || 0;
        const inf = info.get(a.id); if (inf) g.fresh = (g.fresh || 0) + inf.fresh;
        if (t) g.targets.set(t.id, t.name);
        groups.set(k, g);
      });
      groups.forEach(g => rows.push({ ...g, people: g.people || '', newPeople: g.fresh || '', round: '', note: g.targets.size || g.n, src: `활동 ${g.n}건: ${[...g.targets.values()].join(', ')}` }));
    }
    return rows.sort((x, y) => x.date.localeCompare(y.date) || def.items.indexOf(x.item) - def.items.indexOf(y.item));
  }

  /** 최근 12개월: 신규 발굴 수, 채용연계 활동 수 */
  function monthly(v = view()) {
    const T = U.parse(U.today());
    const months = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date(T.getFullYear(), T.getMonth() - i, 1);
      months.push({ key: `${d.getFullYear()}-${U.pad(d.getMonth() + 1)}`, label: `${d.getMonth() + 1}월`, discovered: 0, placed: 0 });
    }
    const idx = Object.fromEntries(months.map((m, i) => [m.key, i]));
    v.businesses.forEach(b => { const i = idx[(b.discoveredAt || '').slice(0, 7)]; if (i != null) months[i].discovered++; });
    v.activities.forEach(a => { if (a.type === '채용연계') { const i = idx[a.date.slice(0, 7)]; if (i != null) months[i].placed++; } });
    return months;
  }

  /** 오늘 확인할 일: 지난 미완료 일정, 7일 내 일정, 연락 공백이 긴 진행 중 사업체 */
  function priorities(v = view()) {
    const T = U.today();
    const out = [];
    v.events.filter(e => !e.done && U.diffDays(T, e.date) <= 7).forEach(e => {
      const t = targetOf(e);
      out.push({ kind: 'ev', id: e.id, date: e.date, name: t ? t.name : e.title, why: t ? `${e.type}${e.time ? ' · ' + e.time : ''}` : e.type, staff: t?.staff || '', target: t ? { kind: e.targetType, id: t.id } : null, sort: U.diffDays(T, e.date) });
    });
    v.businesses.filter(b => D.ACTIVE_STAGES.includes(b.stage) && !nextEvent('biz', b.id)).forEach(b => {
      const la = lastAct('biz', b.id);
      const gap = la ? U.diffDays(la.date, T) : 999;
      if (gap >= 21) out.push({ kind: 'gap', id: b.id, date: la?.date, name: b.name, why: `${b.stage} 단계 · 마지막 연락 ${gap}일 전`, staff: b.staff, gap, target: { kind: 'biz', id: b.id }, sort: 8 + (60 - Math.min(gap, 60)) / 100 });
    });
    return out.sort((a, b) => a.sort - b.sort);
  }

  function recentActs(n = 8, v = view()) {
    return [...v.activities].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).slice(0, n);
  }

  /* ---------- 검색 (보기 범위와 관계없이 팀 전체) ---------- */
  function search(q) {
    const nq = U.norm(q);
    if (!nq) return { biz: [], net: [], card: [] };
    const hit = (...vals) => U.match(q, ...vals);
    const v = view(); // 지금 구역 안에서만 찾는다 (현장중심에서 고용공단 자료가 안 나오게)
    const biz = v.businesses.filter(b => hit(b.name, b.industry, b.ceo, b.address, b.area, b.bizNo, b.jobs, b.memo, b.staff, b.phone) || cardsOf('biz', b.id).some(c => hit(c.name, c.mobile, c.phone, c.email)));
    const net = v.networks.filter(n => hit(n.name, n.category, n.address, n.area, n.relation, n.memo, n.staff) || cardsOf('net', n.id).some(c => hit(c.name, c.mobile, c.phone, c.email)));
    const card = v.cards.filter(c => hit(c.name, c.org, c.title, c.dept, c.phone, c.mobile, c.email, (c.tags || []).join(' '), c.memo));
    return { biz: can('biz', 1) ? biz.slice(0, 8) : [], net: can('network', 1) ? net.slice(0, 6) : [], card: can('cards', 1) ? card.slice(0, 8) : [] };
  }

  /* ---------- 엑셀 ---------- */
  function exportXlsx() {
    const wb = XLSX.utils.book_new();
    for (const col of COLS) {
      const [sheet, cols] = SHEETS[col];
      const ws = XLSX.utils.json_to_sheet(state[col].map(x => toRow(col, x)), { header: cols.map(c => c[1]) });
      ws['!cols'] = cols.map(([k]) => ({ wch: ['name', 'address', 'memo', 'content', 'relation', 'jobs', 'accessibility', 'title', 'org'].includes(k) ? 28 : 13 }));
      XLSX.utils.book_append_sheet(wb, ws, sheet);
    }
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.settings.staff.map(s => ({ '이름': s.name, '소속 사업': s.program })), { header: ['이름', '소속 사업'] }), STAFF_SHEET[0]);
    XLSX.writeFile(wb, `아르딤_취업지원_${U.today()}.xlsx`);
  }

  function parseXlsx(buf) {
    const wb = XLSX.read(buf, { type: 'array', cellDates: true });
    const next = D.empty();
    next.settings = { ...state.settings };
    const found = [];
    for (const col of COLS) {
      const ws = wb.Sheets[SHEETS[col][0]];
      if (!ws) continue;
      found.push(SHEETS[col][0]);
      next[col] = XLSX.utils.sheet_to_json(ws, { defval: '' }).map(r => fromRow(col, r)).filter(o => keepRow(col, o));
    }
    const sw = wb.Sheets[STAFF_SHEET[0]];
    if (sw) {
      const list = XLSX.utils.sheet_to_json(sw, { defval: '' }).map(r => ({ name: String(r['이름'] || '').trim(), program: String(r['소속 사업'] || '').trim() })).filter(s => s.name);
      if (list.length) { next.settings.staff = list; found.push(STAFF_SHEET[0]); }
    }
    // 사진은 엑셀에 없으므로 같은 ID의 기존 사진을 유지
    const old = Object.fromEntries(state.cards.filter(c => c.photo).map(c => [c.id, c.photo]));
    next.cards.forEach(c => { c.photo = old[c.id] || null; });
    return { next: normalize(next), found };
  }

  function download(name, blob) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  function exportJson() {
    const copy = { ...state, cards: state.cards.map(c => ({ ...c, photo: photo(c) || (REMOTE ? null : c.photo) })) };
    download(`아르딤_취업지원_백업_${U.today()}.json`, new Blob([JSON.stringify(copy)], { type: 'application/json' }));
  }
  function templateXlsx() {
    const wb = XLSX.utils.book_new();
    for (const col of COLS) XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([SHEETS[col][1].map(c => c[1])]), SHEETS[col][0]);
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['이름', '소속 사업']]), STAFF_SHEET[0]);
    XLSX.writeFile(wb, '아르딤_취업지원_엑셀양식.xlsx');
  }

  /** 지원고용·현장훈련 진행 여부: 직접 체크한 것 + 활동 기록(현장훈련 유, 내용)·출장 명령부에서 찾은 것 */
  function supportOf(b) {
    const set = new Set((b.support || []).filter(t => D.SUPPORT_TYPES.includes(t)));
    const found = new Set();
    const scan = txt => { if (/현장\s*훈련/.test(txt || '')) found.add('현장훈련'); if (/지원\s*고용/.test(txt || '')) found.add('지원고용'); };
    actsOf('biz', b.id).forEach(a => { if (a.training === '유') found.add('현장훈련'); scan(a.content); });
    const key = U.orgKey(b.name).replace(/점$/, '');
    if (key.length >= 2) state.trips.forEach(t => { const p = U.orgKey(t.place || '').replace(/점$/, ''); if (p && (p.includes(key) || key.includes(p)) && p.length >= 2) scan(t.purpose); });
    found.forEach(t => set.add(t));
    return { types: D.SUPPORT_TYPES.filter(t => set.has(t)), auto: [...found].some(t => !(b.support || []).includes(t)) };
  }
  /** 사업체 종류 색: 취업 연계(채용연계 단계이거나 채용 인원이 있음) > 지원고용 > 현장훈련 > 사업체 개발 */
  const bizTone = b => {
    if (!b) return 'biz';
    if (b.stage === '채용연계' || Number(b.placements) > 0) return 'placed';
    const t = supportOf(b).types;
    return t.includes('지원고용') ? 'employ' : t.includes('현장훈련') ? 'training' : 'biz';
  };
  /** 지도에 별로 표시할 우리 복지관 (네트워크에 '아르딤'이 들어간 기관) */
  const isHome = n => /아르딤/.test(n.name || '');

  return { img, imgAsync, putImg, delImg,
    REMOTE, isAdmin, level, can, accessInfo, supportOf, bizTone, isHome, dupIndex, dupesOf, merge, init, get, commit, subscribe, replace, mergeIn, splitPerfPlaces, saveSettings, reload, whenSaved, presence, find, upsert, upsertMany, putMany, removeMany, remove, photo, refine,
    get aiServer() { return aiServer; }, call: (fn, ...a) => call(fn, ...a),
    staff, staffHere, inScope, programOf, programsOf, setSection, getSection, inSection, sameSection, isHere, pickHere, claim, perfSetOf, perfOf, isPerfEntry, isPending, perfRows, pplOf, perfCount, NO_PEOPLE, perfLeft, bizFirst, perfDate, perfTable, getScope, setScope, scopeLabel, me, setMe, view,
    clearCache,
    actsOf, eventsOf, cardsOf, lastAct, nextEvent, targetOf, linkOf, stats, staffStats, monthly, priorities, recentActs, search,
    exportXlsx, parseXlsx, exportJson, templateXlsx, refresh, SHEETS,
    sync, outboxSize, flush, onSync: fn => { syncListeners.add(fn); return () => syncListeners.delete(fn); },
  };
})();
