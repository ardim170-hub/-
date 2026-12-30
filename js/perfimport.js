/* 파일로 실적 한꺼번에 넣기.
 * 파일 이름("직업상담 - 홍길동")에서 세부사업·참여자·날짜를 읽고, 서류 글(한글·PDF·워드·엑셀)에서 날짜·담당을 확인한다.
 * AI(유료) 확인은 꺼 둔다(아래 USE_AI). 켜면 Claude가 서류 내용까지 읽어 한 번 더 확인한다. 저장하기 전에 미리보기에서 고친다.
 * 현장중심·고용공단 실적을 한 번에 넣을 수 있다. */
window.PFI = (() => {
  const e = U.esc;
  // 유료 AI(코인) 확인은 나중에 쓰기로 함. true로 바꾸면 켜진다 (데이터 관리에 Claude API 키가 있어야 함)
  const USE_AI = false;
  const ACCEPT = '.hwp,.hwpx,.docx,.pdf,.xlsx,.xls,.csv,.txt,.jpg,.jpeg,.png,.webp';
  const FIELD = '현장중심직업재활센터', EMP = '고용지원사업';
  const setLabel = s => (s === FIELD ? '현장중심' : s === EMP ? '고용공단' : s);
  const allSets = () => Object.keys(D.PERF_SETS);
  const progOfSet = set => (Object.entries(S.get().settings.perfByProgram || {}).find(([, v]) => v === set) || [''])[0];
  const staffOf = set => S.staff().filter(s => S.perfSetOf(s.name) === set).map(s => s.name);
  const isStaff = n => S.staff().some(s => s.name === n);
  const noPeople = item => !!item && S.NO_PEOPLE.has(item);
  const split = v => String(v || '').split(/[,，、/·;\n]+/).map(x => x.trim()).filter(Boolean);
  const stem = name => String(name || '').replace(/\.[a-z0-9]{1,5}$/i, '');

  /* ---------- 세부사업 ---------- */
  const baseOf = item => String(item || '').replace('(현장중심)', '').replace(/^현장중심\s*/, '').trim();
  const itemFor = (set, base) => (base ? ((D.PERF_SETS[set] || {}).items || []).find(i => i === base || baseOf(i) === base) || '' : '');
  const allBases = () => [...new Set(allSets().flatMap(s => D.PERF_SETS[s].items.map(baseOf)))];
  // 긴 말·좁은 말부터 (취업알선·적응지도가 '취업'보다 먼저)
  const WORDS = [
    ['취업후적응지도', /취업후적응|적응지도/], ['취업자자조모임', /자조모임/], ['취업확정', /취업확정/], ['취업알선', /알선/],
    ['사업체개발', /사업체(개발|발굴)/], ['사업체관리', /사업체관리/], ['고용자원개발', /고용자원/], ['고용네트워크', /네트워크/],
    ['직업평가', /직업평가|평가(서|지|기록|보고)/], ['직업훈련', /직업훈련|현장훈련|훈련일지/], ['사후관리', /사후관리/],
    ['직업상담', /직업상담|구직상담|상담/], ['취업', /취업/],
  ];
  function itemIn(text) {
    const t = String(text || '').replace(/\s/g, '');
    if (!t) return '';
    // 대시보드에서 더한 세부사업은 이름 그대로 (긴 이름부터)
    const own = allBases().filter(b => !WORDS.some(w => w[0] === b)).sort((a, b) => b.length - a.length).find(b => t.includes(b.replace(/\s/g, '')));
    if (own) return own;
    if (/과정상담/.test(t) && !/사후관리|적응지도|알선/.test(t)) return ''; // 과정상담은 어느 실적인지 직접 고른다
    const hit = WORDS.find(([, re]) => re.test(t));
    return hit ? hit[0] : '';
  }
  const setIn = text => { const t = String(text || '').replace(/\s/g, ''); return /현장중심|개발원/.test(t) ? FIELD : /고용공단|고용지원/.test(t) ? EMP : ''; };

  /* ---------- 날짜 ---------- */
  const mkDate = (y, m, d) => { const x = new Date(y, m - 1, d); return x.getFullYear() === y && x.getMonth() === m - 1 && x.getDate() === d ? `${y}-${U.pad(m)}-${U.pad(d)}` : ''; };
  const validDate = s => U.isDate(s) && mkDate(+s.slice(0, 4), +s.slice(5, 7), +s.slice(8, 10)) === s;
  /** 글에서 날짜. 연도가 없으면 올해, 그 날이 한 달 넘게 앞이면 작년 */
  function dateIn(text) {
    const s = String(text || '');
    let m = s.match(/(20\d{2})\s*[.\-/년_]\s*(\d{1,2})\s*[.\-/월_]\s*(\d{1,2})/) || s.match(/(?:^|\D)(20\d{2})(\d{2})(\d{2})(?!\d)/);
    if (m) return mkDate(+m[1], +m[2], +m[3]);
    m = s.match(/(?:^|\D)(2\d)\s*[.\-]\s*(\d{1,2})\s*[.\-]\s*(\d{1,2})(?!\d)/) || s.match(/(?:^|\D)(2\d)(\d{2})(\d{2})(?!\d)/);
    if (m && mkDate(2000 + +m[1], +m[2], +m[3])) return mkDate(2000 + +m[1], +m[2], +m[3]);
    m = s.match(/(\d{1,2})\s*월\s*(\d{1,2})\s*일/) || s.match(/(?:^|[^\d.])(\d{1,2})\.(\d{1,2})(?!\.?\d)/);
    if (!m) return '';
    const y = +U.today().slice(0, 4), d = mkDate(y, +m[1], +m[2]);
    return d && d > U.addDays(U.today(), 31) ? mkDate(y - 1, +m[1], +m[2]) : d;
  }

  /* ---------- 사람 이름 ---------- */
  const SURNAMES = '김이박최정강조윤장임한오서신권황안송전홍유류고문양손배백허남심노하곽성차주우구라민진지나엄채원천방공현함변염여추도소석선설마길연위표명기반왕금옥육인맹제모탁국어은편용예봉경사부';
  // 이름처럼 보이지만 서류에 흔한 말
  const DOC_WORDS = ['기록지', '기록부', '기록', '일지', '계획서', '결과서', '결과', '보고서', '보고', '양식', '사본', '최종본', '최종', '수정본', '수정', '초안', '서류', '파일', '복사본', '스캔본', '스캔', '사진', '분석지', '평가서', '평가지', '평가', '신청서', '신청', '동의서', '접수지', '면접지', '초기면접', '면접', '상담지', '상담', '직업상담', '구직상담', '직업', '구직', '과정', '사례', '회의록', '회의', '이용자', '참여자', '훈련생', '대상자', '내담자', '성명', '이름', '담당자', '담당', '직업훈련', '현장훈련', '훈련', '취업알선', '알선', '취업확정', '취업', '확정', '적응지도', '지도', '사후관리', '관리', '사업체개발', '사업체', '개발', '발굴', '고용', '네트워크', '자조모임', '현장중심', '현장', '중심', '고용공단', '공단', '개발원', '지원', '사업', '장애인', '복지관', '아르딤', '화성시', '화성', '문서', '안내', '서식', '서명', '서약', '정리', '요약', '추가', '신규', '기존', '월간', '주간', '분기', '상반기', '하반기', '합계', '전체', '명단', '목록', '대장', '현황', '통계', '내용', '업무', '교육', '참석', '비고', '관련', '첨부', '원본', '확인', '확인서', '오늘', '이번', '지난', '작성', '완료', '한글', '연락', '방문', '전화', '모집', '구인', '소견', '소개', '변경', '임시', '공지', '보관', '장려', '선생님', '선생', '직원', '조치', '남성', '여성', '방안', '진행', '결재', '예정', '처리', '접수', '발급', '제출', '증빙', '영수', '지급', '현재', '최근', '계획', '상세', '성과', '지출', '구매', '인수', '인계', '정보', '소속', '주소', '연락처', '전화번호', '우선', '안전', '위생', '지역', '연계', '기관', '학교', '센터', '회사', '공장', '마트', '병원', '카페', '식당'];
  const DOC = new Set(DOC_WORDS);
  // 회사·기관처럼 끝나는 말은 사람 이름으로 보지 않는다
  const ORG_END = /(테크|식품|산업|상사|전자|화학|물산|기업|병원|센터|마트|카페|학교|공장|유통|건설|금속|기계|정밀|푸드|랜드|상회|기공|제과|제빵|약국|교회|농장)$/;
  const looksName = t => t.length >= 2 && t.length <= 4 && !DOC.has(t) && !ORG_END.test(t) && SURNAMES.includes(t[0]);
  function knownPeople() {
    const st = S.get(), out = new Set((st.clients || []).map(c => c.name));
    st.perfs.concat(st.activities).forEach(r => S.pplOf(r).forEach(n => out.add(n)));
    return out;
  }
  /** 붙여 쓴 말에서 앞뒤의 서류 말을 뗀다 ('직업상담기록지홍길동' → '홍길동'). 4글자 이하는 이름일 수 있어 그대로 둔다 */
  function peel(t) {
    const words = [...DOC_WORDS].sort((a, b) => b.length - a.length);
    for (let i = 0; i < 6 && t.length > 4; i++) {
      const w = words.find(x => t.startsWith(x) && t.length > x.length) || words.find(x => t.endsWith(x) && t.length > x.length);
      if (!w) break;
      t = t.startsWith(w) ? t.slice(w.length) : t.slice(0, -w.length);
    }
    return t;
  }
  function namesIn(text) {
    const known = knownPeople();
    const out = [];
    String(text || '').split(/[^가-힣]+/).forEach(raw => {
      let t = peel(raw).replace(/(선생님|님|씨|쌤)$/, '');
      if (!t || DOC.has(t)) return;
      if (known.has(t) || isStaff(t) || (looksName(t) && !knownPlace(t))) out.push(t);
    });
    return [...new Set(out)];
  }
  /** 파일 이름 읽기: "직업상담 - 홍길동 (12.15).hwp" → 세부사업·참여자·날짜·사업 */
  function fromName(fileName) {
    const s = stem(fileName);
    const noDate = s.replace(/20\d{2}\s*[.\-_년]\s*\d{1,2}\s*[.\-_월]\s*\d{1,2}일?|\d{6,8}|\d{1,2}\s*월\s*\d{1,2}\s*일|\d{2}[.\-]\d{1,2}[.\-]\d{1,2}|\d{1,2}\.\d{1,2}/g, ' ');
    const item = itemIn(s);
    const all = namesIn(noDate);
    const staff = all.find(isStaff) || '';
    const place = noDate.split(/[\s_\-,·+&[\]]+/).filter(t => t && !/^\(?\d*\)?\.?$/.test(t) && !DOC.has(t) && itemIn(t) !== item && !setIn(t)).join(' ').trim();
    return { item, set: setIn(s), date: dateIn(s), ppl: all.filter(n => !isStaff(n)), staff, place, org: place.split(' ').map(knownPlace).find(Boolean) || '' };
  }

  /* ---------- 서류 글에서 항목 찾기 ---------- */
  const spaced = w => w.split('').join('\\s*');
  const SEP = '[\\s|:：)\\]]*';
  function labelled(t, labels, value, ok) {
    for (const l of labels) {
      const re = new RegExp(spaced(l) + SEP + value, 'g');
      let m;
      while ((m = re.exec(t))) {
        const before = t.slice(Math.max(0, m.index - 6), m.index);
        const v = ok(m[1], before);
        if (v) return v;
      }
    }
    return '';
  }
  function fromText(text) {
    const t = String(text || '');
    const staffNames = S.staff().map(s => s.name);
    const date = labelled(t, ['상담일자', '상담일시', '상담일', '실시일자', '실시일', '방문일자', '방문일', '평가일자', '평가일', '훈련일자', '훈련일', '알선일', '지도일', '관리일', '작성일자', '작성일', '일자', '일시', '날짜'],
      '([^\\n]{0,30})', (v, before) => (/등록|생년|출생|발급/.test(before) ? '' : dateIn(v)));
    const name = labelled(t, ['이용자명', '참여자명', '훈련생명', '내담자', '대상자', '성명', '이용자', '참여자', '훈련생', '구직자'],
      '([가-힣]{2,4})(?![가-힣])', (v, before) => (/보호자|담당|상담자|작성/.test(before) || staffNames.includes(v) || !looksName(v) ? '' : v));
    let staff = labelled(t, ['상담자', '상담원', '작성자', '담당자', '지도자', '평가자', '담당'], '([가-힣]{2,4})', v => staffNames.find(n => v.startsWith(n)) || '');
    if (!staff) { const found = staffNames.filter(n => n && t.includes(n)); if (found.length === 1) staff = found[0]; }
    return { date, ppl: name ? [name] : [], staff, item: itemIn(t.slice(0, 80)), set: setIn(t) };
  }

  /* ---------- 파일 내용 읽기 ---------- */
  async function inflate(bytes) {
    return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
  }
  /** zip(hwpx·docx)에서 이름이 맞는 항목을 글로 */
  async function unzip(buf, want) {
    const b = new Uint8Array(buf), u16 = o => b[o] | (b[o + 1] << 8), u32 = o => (u16(o) | (u16(o + 2) << 16)) >>> 0;
    let end = b.length - 22;
    while (end >= 0 && u32(end) !== 0x06054b50) end--;
    if (end < 0) throw new Error('파일이 손상되어 내용을 못 읽었어요.');
    const out = [];
    for (let k = 0, o = u32(end + 16); k < u16(end + 10) && o + 46 <= b.length; k++) {
      const method = u16(o + 10), size = u32(o + 20), nl = u16(o + 28), lo = u32(o + 42);
      const name = new TextDecoder().decode(b.subarray(o + 46, o + 46 + nl));
      if (want.test(name)) {
        const start = lo + 30 + u16(lo + 26) + u16(lo + 28), data = b.subarray(start, start + size);
        out.push([name, new TextDecoder().decode(method === 0 ? data : await inflate(data))]);
      }
      o += 46 + nl + u16(o + 30) + u16(o + 32);
    }
    return out.sort((x, y) => x[0].localeCompare(y[0], undefined, { numeric: true }));
  }
  /** hwpx·docx 본문 XML → 문단마다 한 줄 */
  function xmlText(xml) {
    const lines = [];
    [...new DOMParser().parseFromString(xml, 'application/xml').getElementsByTagName('*')].forEach(p => {
      if (p.localName !== 'p') return;
      let s = '';
      [...p.children].forEach(run => { if (run.localName === 'run' || run.localName === 'r') [...run.children].forEach(t => { if (t.localName === 't') s += t.textContent; }); });
      if (s.trim()) lines.push(s.trim());
    });
    return lines.join('\n');
  }
  const decodeText = buf => { try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch { return new TextDecoder('euc-kr').decode(buf); } };
  const dataUrlOf = file => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(new Error('파일을 읽지 못했어요.')); r.readAsDataURL(file); });
  async function shrinkImage(file) {
    let bmp;
    try { bmp = await createImageBitmap(file); } catch { throw new Error('이 사진 형식은 읽을 수 없어요. JPG나 PNG로 저장해 넣어 주세요.'); }
    const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', .85);
  }
  /** 표에 날짜 칸과 이름(또는 사업체) 칸이 있으면 한 줄 = 실적 한 건 */
  function listRows(sheet) {
    const nh = v => String(v ?? '').replace(/\s/g, '');
    const DATE = /^(날짜|일자|실적일|사업날짜|상담일|상담일자|실시일)$/, WHO = /^(성명|이름|참여자|이용자|대상자)$/, BIZ = /^(사업체|사업체명|기관|기관명|업체명)$/;
    const h = sheet.rows.slice(0, 10).findIndex(r => r.some(c => DATE.test(nh(c))) && r.some(c => WHO.test(nh(c)) || BIZ.test(nh(c))));
    if (h < 0) return [];
    const head = sheet.rows[h].map(nh), col = re => head.findIndex(x => re.test(x));
    const iD = col(DATE), iN = col(WHO), iB = col(BIZ), iI = col(/^(세부사업|세부사업명|실적|구분|항목)$/), iS = col(/^(담당|담당자|상담자|작성자|담당직원)$/), iM = col(/^(비고|내용|메모)$/);
    return sheet.rows.slice(h + 1).map(r => {
      const g = i => (i >= 0 ? String(r[i] ?? '').trim() : '');
      const raw = r[iD];
      const date = typeof raw === 'number' && raw > 20000 ? U.toDateStr(raw) : dateIn(g(iD));
      return { date, item: itemIn(g(iI)), set: setIn(g(iI)) || setIn(sheet.name), ppl: split(g(iN)), place: g(iB), staff: g(iS), note: g(iM) };
    }).filter(x => x.date && (x.ppl.length || x.place));
  }
  function readSheet(buf, ext) {
    const wb = ext === 'csv' ? XLSX.read(decodeText(buf), { type: 'string', raw: true }) : XLSX.read(new Uint8Array(buf));
    const list = wb.SheetNames.flatMap(n => listRows({ name: n, rows: XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: '' }) }));
    if (list.length) return { list };
    return { text: wb.SheetNames.map(n => XLSX.utils.sheet_to_csv(wb.Sheets[n], { FS: ' | ', blankrows: false }).replace(/( \| )+/g, ' | ')).join('\n') };
  }
  async function readDoc(file) {
    const ext = (file.name.match(/\.([a-z0-9]+)$/i) || ['', ''])[1].toLowerCase();
    const buf = await file.arrayBuffer();
    const head = new Uint8Array(buf.slice(0, 600));
    if (String.fromCharCode(...head.subarray(0, 8)) === 'BMS Docu' || U.drmOf(head)) throw new Error('보안(DRM)이 걸린 파일이라 내용은 못 읽었어요.');
    if (ext === 'hwp') return { text: await HWP.readText(buf) };
    if (ext === 'hwpx') return { text: (await unzip(buf, /^Contents\/section\d+\.xml$/)).map(x => xmlText(x[1])).join('\n') };
    if (ext === 'docx') return { text: (await unzip(buf, /^word\/document\.xml$/)).map(x => xmlText(x[1])).join('\n') };
    if (ext === 'pdf') {
      let text = '';
      try { text = await DT.pdfText(file); } catch { /* 스캔본이거나 PDF 도구를 못 불러옴 */ }
      if (text.replace(/\s/g, '').length >= 60) return { text };
      if (!USE_AI) return { text, photo: true };
      if (file.size > 5e6) throw new Error('스캔 PDF가 5MB보다 커서 내용은 못 읽었어요.');
      return { text, media: await dataUrlOf(file) };
    }
    if (['jpg', 'jpeg', 'png', 'webp'].includes(ext)) return USE_AI ? { text: '', media: await shrinkImage(file) } : { text: '', photo: true };
    if (['xlsx', 'xls', 'csv'].includes(ext)) return readSheet(buf, ext);
    if (ext === 'txt') return { text: decodeText(buf) };
    throw new Error('내용은 읽을 수 없는 파일 형식이에요.');
  }

  /* ---------- AI 확인 ---------- */
  const PRICE = { 'claude-opus-5-5': [4, 20] }; // 100만 토큰당 달러 (입력, 출력)
  /** 서류를 보내기 전에 주민등록번호·전화번호·메일은 지운다 */
  const redact = t => String(t || '')
    .replace(/\d{6}\s*[-–]?\s*[1-8]\d{6}/g, '[주민번호]')
    .replace(/0\d{1,2}[\s.\-)]?\s?\d{3,4}[\s.\-]?\d{4}/g, '[전화번호]')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[메일]');
  async function askAI(state, fileName, doc) {
    const staff = S.staff().filter(s => s.name);
    const str = d => ({ type: 'string', description: d });
    const obj = p => ({ type: 'object', additionalProperties: false, required: Object.keys(p), properties: p });
    const schema = obj({
      entries: { type: 'array', items: obj({
        date: str('서비스를 실제로 한 날 YYYY-MM-DD. 모르면 빈 문자열'),
        item: { type: 'string', enum: [...allBases(), ''] },
        program: { type: 'string', enum: ['현장중심', '고용공단', ''] },
        participants: { type: 'array', items: { type: 'string' } },
        place: str('사업체·기관 이름. 없으면 빈 문자열'),
        staff: { type: 'string', enum: [...staff.map(s => s.name), ''] },
      }) },
      unsure: str('확실하지 않은 점을 짧게 한 줄. 없으면 빈 문자열'),
    });
    const prompt = `화성시아르딤복지관 직업지원팀(장애인 취업지원)의 실적 입력을 돕습니다. 파일 하나에서 실적 줄을 뽑아 주세요.

파일 이름: ${fileName}
우리 팀 직원: ${staff.map(s => `${s.name}(${setLabel(S.perfSetOf(s.name)) || '소속 없음'})`).join(', ')}
세부사업: ${allSets().map(k => `${setLabel(k)} = ${D.PERF_SETS[k].items.map(baseOf).join(', ')}`).join(' / ')}

규칙
- 파일 이름과 서류에 있는 것만 적고, 없으면 빈 값으로 둡니다. 짐작하지 않습니다.
- date: 서비스를 한 날(상담일·실시일·방문일, 없으면 작성일). 생년월일·장애등록일은 아닙니다.
- participants: 서비스를 받은 사람(성명·내담자·이용자·훈련생). 직원과 보호자는 넣지 않습니다.
- staff: 서비스를 한 우리 직원(상담자·작성자).
- 파일 이름의 사람 이름이 직원 목록에 있으면 staff, 없으면 participants로 봅니다.
- program: 서류나 파일 이름에 현장중심(장애인개발원) 또는 고용공단 표시가 있을 때만.
- 보통 파일 하나가 한 줄입니다. 날짜가 다른 기록이 여러 번 적힌 일지면 날짜마다 한 줄입니다.`;
    const content = [];
    if (doc.media) {
      const [, type, data] = doc.media.match(/^data:([^;]+);base64,(.*)$/) || [];
      content.push({ type: type === 'application/pdf' ? 'document' : 'image', source: { type: 'base64', media_type: type, data } });
    }
    content.push({ type: 'text', text: doc.text ? `${prompt}\n\n[서류 내용]\n${redact(doc.text).slice(0, 8000)}` : prompt });
    const msg = await AI.run({ max_tokens: 8000, output_config: { effort: 'medium', format: { type: 'json_schema', schema } }, messages: [{ role: 'user', content }] });
    const u = msg.usage || {};
    state.usage.in += (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0);
    state.usage.out += u.output_tokens || 0;
    if (msg.stop_reason === 'max_tokens') throw new Error('AI 답이 너무 길어 끊겼어요.');
    return JSON.parse(AI.textOf(msg));
  }
  const cost = state => { const [i, o] = PRICE[AI.MODEL] || PRICE['claude-opus-5-5']; return (state.usage.in * i + state.usage.out * o) / 1e6; };

  /* ---------- 줄 만들기 ---------- */
  function pickStaff(set, found) {
    const list = staffOf(set), me = S.me();
    return found && list.includes(found) ? found : list.includes(me) ? me : list[0] || '';
  }
  /** 참여자가 가장 최근에 실적을 받은 사업 */
  function lastSetOf(names) {
    if (!names.length) return '';
    const st = S.get(), hit = [];
    st.perfs.forEach(p => { if (S.pplOf(p).some(n => names.includes(n))) hit.push([p.date, p.set]); });
    st.activities.forEach(a => { const p = S.perfOf(a); if (p && S.pplOf(a).some(n => names.includes(n))) hit.push([a.date, p.set]); });
    return (hit.sort((a, b) => String(b[0]).localeCompare(String(a[0])))[0] || [])[1] || '';
  }
  function resolveSet(base, hints, current) {
    const can = base ? allSets().filter(s => itemFor(s, base)) : allSets();
    return hints.find(s => s && can.includes(s)) || (can.includes(current) ? current : can[0]) || current;
  }
  const knownPlace = name => {
    const k = U.orgKey(name);
    if (!k) return '';
    const hit = S.get().businesses.find(x => U.orgKey(x.name) === k) || S.get().networks.find(x => !S.isHome(x) && U.orgKey(x.name) === k);
    return hit ? hit.name : '';
  };
  let rid = 0;
  function makeRow(state, o) {
    const notes = o.notes || [];
    const set = resolveSet(o.base, o.hints, state.current);
    const item = itemFor(set, o.base);
    let date = validDate(o.date) ? o.date : '';
    if (!date) { date = U.today(); notes.push({ k: 'date', t: '날짜를 못 찾아 오늘로 뒀어요' }); }
    const staff = pickStaff(set, o.staff);
    if (staff && staff !== o.staff && staffOf(set).length > 1) notes.push({ k: 'staff', t: o.staff ? `'${o.staff}'은(는) 이 사업 직원이 아니라 ${staff}(으)로 뒀어요` : `담당은 서류에 없어 ${staff}(으)로 뒀어요` });
    return { rid: 'r' + (++rid), on: true, touched: false, dup: '', date, set, item, ppl: o.ppl.join(', '), place: o.place || '', staff, note: o.note || '', notes };
  }
  function buildRows(state, fileName, ng, tg, ai) {
    const entries = ai && ai.entries && ai.entries.length ? ai.entries.slice(0, 100) : [null];
    return entries.map(x => {
      const notes = [];
      const base = ng.item || (x && x.item) || tg.item || '';
      if (x && x.item && ng.item && x.item !== ng.item) notes.push({ k: 'item', t: `서류는 '${x.item}'(으)로 보여요. 파일 이름대로 '${ng.item}'(으)로 뒀어요` });
      const found = x ? x.participants.map(n => n.replace(/\s/g, '')).filter(n => n && !isStaff(n)) : tg.ppl;
      // 파일 이름의 이름이 먼저. 서류의 이름과 다르면 알려 준다
      const ppl = ng.ppl.length ? ng.ppl : found;
      if (ng.ppl.length && found.length && !found.some(n => ng.ppl.includes(n))) notes.push({ k: 'ppl', t: `파일 이름(${ng.ppl.join(', ')})과 서류(${found.join(', ')})의 이름이 달라요` });
      const date = (x && validDate(x.date) && x.date) || tg.date || ng.date;
      if (date && ng.date && date !== ng.date) notes.push({ k: 'date', t: `파일 이름의 날짜(${ng.date})와 달라 서류 날짜로 뒀어요` });
      // 담당도 파일 이름에 직원 이름이 있으면 그 사람 ("파일 이름대로")
      const docStaff = (x && x.staff) || tg.staff;
      const staff = ng.staff || docStaff;
      if (ng.staff && docStaff && docStaff !== ng.staff) notes.push({ k: 'staff', t: `서류의 담당은 ${docStaff}인데 파일 이름대로 ${ng.staff}(으)로 뒀어요` });
      const aiSet = x && x.program === '현장중심' ? FIELD : x && x.program === '고용공단' ? EMP : '';
      const item = itemFor(resolveSet(base, [ng.set, aiSet, staff && S.perfSetOf(staff), lastSetOf(ppl), tg.set], state.current), base);
      const counted = !noPeople(item);
      if (!ng.ppl.length && ng.staff && !found.length && counted) notes.push({ k: 'ppl', t: `파일 이름의 '${ng.staff}'은(는) 직원이라 담당에 뒀어요. 참여자면 옮겨 주세요` });
      return makeRow(state, {
        base, hints: [ng.set, aiSet, staff && S.perfSetOf(staff), lastSetOf(ppl), tg.set],
        date, staff, ppl: counted ? ppl : [], place: counted ? knownPlace(x && x.place) || ng.org : knownPlace((x && x.place) || ng.place) || (x && x.place) || ng.place,
        note: stem(fileName), notes,
      });
    });
  }
  function listToRows(state, fileName, ng, list) {
    return list.map(x => makeRow(state, {
      base: x.item || ng.item, hints: [x.set, ng.set, isStaff(x.staff) && S.perfSetOf(x.staff), lastSetOf(x.ppl)],
      date: x.date, staff: x.staff, ppl: x.ppl, place: x.place, note: x.note || stem(fileName),
    }));
  }

  /* ---------- 중복 ---------- */
  const who = (ppl, place) => split(ppl).sort().join(',') || U.orgKey(place);
  const keyOf = (date, set, item, w) => `${date}|${set}|${item}|${w}`;
  function refreshDup(state) {
    const st = S.get(), have = new Set(), batch = new Set();
    st.perfs.forEach(p => have.add(keyOf(p.date, p.set, p.item, who(p.ppl, p.place))));
    st.activities.forEach(a => { const p = S.perfOf(a); if (!p) return; const t = S.targetOf(a); have.add(keyOf(S.perfDate(a, t), p.set, p.item, who(a.ppl, t ? t.name : ''))); });
    state.files.forEach(f => f.rows.forEach(r => {
      const k = r.date && r.item ? keyOf(r.date, r.set, r.item, who(r.ppl, r.place)) : '';
      r.dup = !k ? '' : have.has(k) ? '같은 날 같은 실적이 이미 있어요' : batch.has(k) ? '이번에 넣는 것 중에 같은 줄이 있어요' : '';
      if (k) batch.add(k);
      if (!r.touched) r.on = !r.dup;
    }));
  }
  function issues(r) {
    const out = [];
    if (!r.item) out.push(['block', '세부사업을 골라 주세요']);
    if (!r.date) out.push(['block', '날짜를 넣어 주세요']);
    if (!r.staff) out.push(['block', `${setLabel(r.set)} 담당자가 없어요. 실적 화면의 '담당자'에서 먼저 추가해 주세요`]);
    if (r.item && !noPeople(r.item) && !split(r.ppl).length) out.push(['warn', '참여자 이름이 없어요']);
    if (noPeople(r.item) && !r.place.trim()) out.push(['warn', '사업체·기관 이름이 없어요']);
    if (r.dup) out.push(['warn', r.dup]);
    r.notes.forEach(n => out.push(['warn', n.t]));
    return out;
  }
  const blocked = r => !r.item || !r.date || !r.staff;
  const rowsOf = state => state.files.flatMap(f => f.rows);
  const ready = state => rowsOf(state).filter(r => r.on && !blocked(r));

  /* ---------- 화면 ---------- */
  const newState = current => ({ current: current || EMP, files: [], useAI: true, running: 0, usage: { in: 0, out: 0 }, saved: null });
  const opt = (v, label, cur) => `<option value="${e(v)}" ${v === cur ? 'selected' : ''}>${e(label)}</option>`;
  // 사업 칸에 현장중심·고용공단이 있으므로 이름은 짧게 보여 준다 (저장은 원래 이름)
  const itemOpts = r => `<option value="">골라 주세요</option>${D.PERF_SETS[r.set].items.map(i => opt(i, baseOf(i), r.item)).join('')}`;
  const staffOpts = r => (staffOf(r.set).length ? staffOf(r.set).map(n => opt(n, n, r.staff)).join('') : '<option value="">담당자 없음</option>');
  const warnHtml = r => issues(r).map(([lv, t]) => `<li class="${lv}">${e(t)}</li>`).join('');
  function rowHtml(r) {
    return `<div class="pfi-row ${blocked(r) ? 'need' : ''} ${r.on ? '' : 'off'}" data-r="${r.rid}">
      <input type="checkbox" class="pfi-on" data-k="on" ${r.on ? 'checked' : ''} aria-label="이 줄 넣기">
      <div class="pfi-fields">
        <label>날짜<input class="input sm" type="date" data-k="date" value="${e(r.date)}"></label>
        <label>사업<select class="select sm" data-k="set">${allSets().map(s => opt(s, setLabel(s), r.set)).join('')}</select></label>
        <label>세부사업<select class="select sm" data-k="item">${itemOpts(r)}</select></label>
        <label>참여자<input class="input sm" data-k="ppl" value="${e(r.ppl)}" list="pfiPeople" placeholder="이름 (여러 명은 쉼표)"></label>
        <label>사업체·기관<input class="input sm" data-k="place" value="${e(r.place)}" list="pfiPlaces" placeholder="비워도 돼요"></label>
        <label>담당<select class="select sm" data-k="staff">${staffOpts(r)}</select></label>
        <label>내용·비고<input class="input sm" data-k="note" value="${e(r.note)}"></label>
      </div>
      <ul class="pfi-warn">${warnHtml(r)}</ul>
    </div>`;
  }
  function fileHtml(f, i) {
    const badge = f.status === 'reading' ? '<span class="badge">읽는 중…</span>' : f.ai ? '<span class="badge accent">AI 확인</span>' : '<span class="badge">파일 이름·글자로 읽음</span>';
    return `<section class="pfi-file" data-f="${i}"><div class="pfi-fhead"><b>${e(f.name)}</b>${badge}<button class="icon-btn" type="button" data-pfi="drop" aria-label="${e(f.name)} 빼기" title="이 파일 빼기">${V.I.close}</button></div>
      ${f.msg ? `<p class="pfi-msg">${e(f.msg)}</p>` : ''}${f.rows.map(rowHtml).join('')}</section>`;
  }
  function footHtml(state) {
    const rows = rowsOf(state), on = rows.filter(r => r.on), ok = ready(state);
    const busy = state.files.filter(f => f.status === 'reading').length;
    const sum = busy ? `읽는 중 ${state.files.length - busy}/${state.files.length}…` : rows.length ? `${rows.length}줄 중 ${ok.length}줄을 넣어요${on.length > ok.length ? ` · ${on.length - ok.length}줄은 빈칸을 채워 주세요` : ''}` : '';
    return `<span class="pfi-sum sub">${sum}${state.usage.in ? ` · AI 사용 약 $${cost(state).toFixed(3)}` : ''}</span>
      <button class="btn" type="button" data-act="dr-close">취소</button><button class="btn btn-primary" type="button" data-act="pfi-commit" ${ok.length && !busy ? '' : 'disabled'}>${ok.length}줄 실적에 넣기</button>`;
  }
  function doneHtml(state) {
    const s = state.saved;
    const count = (key, label) => Object.entries(s.rows.reduce((a, r) => ((a[r[key]] = (a[r[key]] || 0) + 1), a), {})).sort().map(([k, n]) => `${label(k)} ${n}줄`).join(' · ');
    return `<div class="dr-body"><div class="pfi-done">${V.I.check}<h3>${s.rows.length}줄을 실적에 넣었어요</h3><p>${count('set', setLabel)}</p><p>${count('month', m => `${+m.slice(0, 4)}년 ${+m.slice(5)}월`)}</p>
      <p class="sub">실적 화면은 현장중심·고용공단, 달마다 따로 보여요.</p></div></div>
      <div class="dr-foot">${S.can('perf', 3) ? '<button class="btn btn-ghost pfi-sum" type="button" data-act="pfi-undo">방금 넣은 것 되돌리기</button>' : '<span class="pfi-sum"></span>'}<button class="btn" type="button" data-act="pfi-more">더 넣기</button><button class="btn btn-primary" type="button" data-act="dr-close">닫기</button></div>`;
  }
  function html(state) {
    const head = `<div class="dr-head"><div class="dr-top"><h2 class="dr-title">파일로 실적 넣기</h2><button class="icon-btn" type="button" data-act="dr-close" aria-label="닫기">${V.I.close}</button></div>
      <p class="sub" style="margin:0"><b>파일 이름</b>(예: 직업상담 - 홍길동)으로 세부사업과 참여자를 읽고, 서류 내용으로 날짜·담당을 확인해요.</p></div>`;
    if (state.saved) return head + doneHtml(state);
    const places = [...new Set([...S.get().businesses.map(x => x.name), ...S.get().networks.map(x => x.name)])];
    return `${head}<div class="dr-body pfi">
      <label class="pfi-drop"><input type="file" multiple accept="${ACCEPT}" data-pfi="file"><b>${V.I.folder}파일 고르기 · 끌어다 놓기</b><span class="sub">여러 개 한 번에 · 한글(hwp·hwpx) · PDF · 워드 · 엑셀 · 사진</span></label>
      <div class="pfi-ai">${!USE_AI ? '<p class="sub">파일은 이 브라우저 안에서만 읽고, 서류 자체는 어디에도 보내거나 저장하지 않아요.</p>'
        : AI.available() ? `<label class="check"><input type="checkbox" data-pfi="ai" ${state.useAI ? 'checked' : ''}>AI(Claude)로 서류 내용까지 확인 (파일마다 요금이 들어요)</label>
        <p class="sub">주민등록번호·전화번호·메일은 지우고 보내요. 사진과 스캔 PDF는 그대로 보내요.</p>`
        : '<p class="sub">AI 키가 없어 파일 이름과 서류의 글자로만 읽어요(사진·스캔본은 못 읽어요). 데이터 관리 → 연결(API) → AI 도우미에 키를 넣으면 더 정확해져요.</p>'}</div>
      <div class="pfi-list">${state.files.map(fileHtml).join('')}</div>
      <datalist id="pfiPlaces">${places.map(n => `<option value="${e(n)}">`).join('')}</datalist>
      <datalist id="pfiPeople">${[...knownPeople()].filter(Boolean).map(n => `<option value="${e(n)}">`).join('')}</datalist>
    </div><div class="dr-foot">${footHtml(state)}</div>`;
  }

  /* ---------- 동작 ---------- */
  const alive = (inner, state) => inner.pfiState === state && !!inner.querySelector('.pfi');
  function redraw(inner, state) {
    refreshDup(state);
    const all = rowsOf(state);
    inner.querySelectorAll('.pfi-row').forEach(el => {
      const r = all.find(x => x.rid === el.dataset.r);
      if (!r) return;
      el.classList.toggle('need', blocked(r)); el.classList.toggle('off', !r.on);
      el.querySelector('.pfi-on').checked = r.on;
      el.querySelector('.pfi-warn').innerHTML = warnHtml(r);
    });
    inner.querySelector('.dr-foot').innerHTML = footHtml(state);
  }
  function redrawList(inner, state) {
    refreshDup(state);
    inner.querySelector('.pfi-list').innerHTML = state.files.map(fileHtml).join('');
    redraw(inner, state);
  }
  async function readOne(state, f) {
    const ng = fromName(f.name);
    let doc = {};
    try { doc = await readDoc(f.file); } catch (err) { f.msg = err.message || '내용을 읽지 못했어요.'; }
    if (doc.list) { f.rows = listToRows(state, f.name, ng, doc.list); return; }
    let ai = null;
    if (USE_AI && state.useAI && AI.available() && (doc.text || doc.media)) {
      try { ai = await askAI(state, f.name, doc); f.ai = true; if (ai.unsure) f.msg = `AI: ${ai.unsure}`; }
      catch (err) { console.warn(err); f.msg = `AI 확인을 못 해서 파일 이름·글자로 채웠어요. (${err.message || err})`; }
    }
    f.rows = buildRows(state, f.name, ng, fromText(doc.text), ai);
    if (!f.msg && (doc.photo || doc.media) && !ai) f.msg = '사진·스캔본은 내용을 읽지 않고 파일 이름으로만 채웠어요. 날짜·담당을 확인해 주세요.';
  }
  function pump(inner, state) {
    while (state.running < 3) {
      const f = state.files.find(x => x.status === 'reading' && !x.started);
      if (!f) return;
      f.started = true; state.running++;
      readOne(state, f)
        .catch(err => { console.error(err); f.msg = '읽지 못했어요: ' + (err.message || err); })
        .finally(() => { state.running--; f.status = 'done'; delete f.file; if (alive(inner, state)) redrawList(inner, state); pump(inner, state); });
    }
  }
  function add(inner, state, files) {
    if (!files.length) return;
    files.forEach(file => state.files.push({ name: file.name, file, status: 'reading', rows: [], msg: '' }));
    redrawList(inner, state);
    pump(inner, state);
  }
  /** 창을 그린 뒤 연결. onDirty: 쓰던 내용이 생기면 닫을 때 한 번 더 묻게 */
  function bind(inner, state, onDirty) {
    inner.pfiState = state;
    const box = inner.querySelector('.pfi');
    if (!box) return;
    const file = box.querySelector('[data-pfi="file"]');
    file.onchange = () => { add(inner, state, [...file.files]); file.value = ''; onDirty(); };
    const drop = box.querySelector('.pfi-drop');
    box.ondragover = ev => { ev.preventDefault(); drop.classList.add('over'); };
    box.ondragleave = ev => { if (!box.contains(ev.relatedTarget)) drop.classList.remove('over'); };
    box.ondrop = ev => { ev.preventDefault(); drop.classList.remove('over'); add(inner, state, [...ev.dataTransfer.files]); onDirty(); };
    box.addEventListener('change', ev => {
      if (ev.target.dataset.pfi === 'ai') { state.useAI = ev.target.checked; return; }
      const el = ev.target.closest('.pfi-row'), k = ev.target.dataset.k;
      const r = el && rowsOf(state).find(x => x.rid === el.dataset.r);
      if (!r || !k) return;
      if (k === 'on') { r.on = ev.target.checked; r.touched = true; }
      else {
        r[k] = ev.target.value;
        r.notes = r.notes.filter(n => n.k !== k);
        if (k === 'set') {
          r.item = itemFor(r.set, baseOf(r.item)); r.staff = pickStaff(r.set, r.staff);
          el.querySelector('[data-k="item"]').innerHTML = itemOpts(r);
          el.querySelector('[data-k="staff"]').innerHTML = staffOpts(r);
        }
      }
      redraw(inner, state);
    });
    box.addEventListener('click', ev => {
      const b = ev.target.closest('[data-pfi="drop"]');
      if (!b) return;
      state.files.splice(+b.closest('.pfi-file').dataset.f, 1);
      redrawList(inner, state);
    });
  }

  /* ---------- 저장 ---------- */
  /** 실적 화면의 '실적 입력'과 같은 방식으로 넣는다. 사업체·기관이 있는 곳이면 그 곳 기록으로 */
  function commit(state) {
    const rows = ready(state).sort((a, b) => a.date.localeCompare(b.date));
    const made = { perf: [], act: [], biz: [] };
    const perfs = [], acts = [];
    rows.forEach(r => {
      const item = r.item, name = r.place.trim(), k = U.orgKey(name), prog = progOfSet(r.set);
      const same = x => U.orgKey(x.name) === k;
      let b = name ? S.get().businesses.find(x => same(x) && S.programsOf(x).includes(prog)) || S.get().businesses.find(x => same(x) && !S.programsOf(x).length) : null;
      if (b && prog && !S.programsOf(b).length && (S.can('biz', 2) || S.can('contacts', 2))) b = S.upsert('biz', { id: b.id, programs: [prog] });
      if (b && S.isPending(b) && item === '사업체개발') b = S.upsert('biz', { id: b.id, pending: '' });
      const n = !b && name ? S.get().networks.find(same) : null;
      if (!b && !n && name && item === '사업체개발') {
        b = S.upsert('biz', { name, stage: '발굴', discoveredAt: r.date, staff: r.staff, source: '실적 입력', placements: 0, phone: '', address: '', programs: prog ? [prog] : [] });
        made.biz.push(b.id);
      }
      const ppl = split(r.ppl).join(', '), note = r.note.trim();
      if (b || n) acts.push({ targetType: b ? 'biz' : 'net', targetId: (b || n).id, date: r.date, type: '방문', content: note || `${item} 실적`, staff: r.staff, perf: item, people: '', ppl, fromPerf: 'Y' });
      else perfs.push({ date: r.date, set: r.set, item, people: '', newPeople: '', round: '', place: name, note, staff: r.staff, ppl });
    });
    if (perfs.length) made.perf = S.upsertMany('perf', perfs).map(x => x.id);
    if (acts.length) made.act = S.upsertMany('act', acts).map(x => x.id);
    state.saved = { made, rows: rows.map(r => ({ set: r.set, month: r.date.slice(0, 7) })) };
    return state.saved;
  }
  function undo(state) {
    const m = state.saved && state.saved.made;
    if (!m) return;
    if (m.perf.length) S.removeMany('perf', m.perf);
    if (m.act.length) S.removeMany('act', m.act);
    if (S.can('biz', 3)) m.biz.forEach(id => S.remove('biz', id));
    state.saved = null;
    state.files.forEach(f => f.rows.forEach(r => { r.touched = false; }));
    refreshDup(state);
  }

  return { newState, html, bind, commit, undo, fromName, fromText, dateIn, itemIn, redact };
})();
