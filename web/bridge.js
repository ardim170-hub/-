/* 앱(Firebase) 버전에서 구글 시트와 이어 주는 통로.
 * 지금 사이트(구글 Apps Script 웹 앱)에서는 화면이 google.script.run 으로 서버 함수(api_load 등)를 부른다.
 * 앱 버전은 구글 주소 밖에서 열리므로, 구글 계정으로 로그인해 받은 출입증(토큰)으로
 * Apps Script API(scripts.run)를 통해 '같은 서버 함수'를 부른다. 그래서 화면 코드는 하나도 바꾸지 않는다.
 * 권한은 지금과 같다: 서버 함수는 로그인한 사람의 계정으로 돌고, 시트를 공유받지 않은 사람은 데이터를 못 본다. */
(function () {
  var C = window.APP_CONFIG || {};
  var TOKEN_KEY = 'ardim.app.token', HINT_KEY = 'ardim.app.email', RET_KEY = 'ardim.app.ret', STATE_KEY = 'ardim.app.state', RUN_KEY = 'ardim.app.runId';
  // 서버(Code.gs)가 쓰는 구글 서비스: 시트·드라이브(백업)·캘린더·메일(아침 알림)·외부 주소 찾기·자동 실행 예약·내 메일 주소
  var SCOPES = C.scopes || [
    'https://www.googleapis.com/auth/spreadsheets',
    'https://www.googleapis.com/auth/drive',
    'https://www.googleapis.com/auth/calendar',
    'https://www.googleapis.com/auth/script.send_mail',
    'https://www.googleapis.com/auth/script.external_request',
    'https://www.googleapis.com/auth/script.scriptapp',
    'https://www.googleapis.com/auth/userinfo.email',
  ];
  var ls = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  var ss = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { sessionStorage.removeItem(k); } catch (e) {} },
  };
  // 새 방식(B): config.js 에 webApp(서버 웹 앱 주소)이 있으면 구글·카카오 로그인 + 서버 출입증으로 동작한다
  // newLoginForAll 이면 모두 새 방식. 기기마다 ?newlogin=0 이면 예전 방식, ?newlogin=1 이면 새 방식으로 기억한다 (문제 생겼을 때 돌아갈 길)
  var NL_KEY = 'ardim.app.newlogin';
  if (/[?&]newlogin=1/.test(location.search)) ls.set(NL_KEY, '1');
  if (/[?&]newlogin=0/.test(location.search)) ls.set(NL_KEY, '0');
  var WEBAPP = C.webApp || '', NL = ls.get(NL_KEY), SESSION = !!WEBAPP && (C.newLoginForAll === true ? NL !== '0' : NL === '1');
  var configured = SESSION ? !!C.clientId : !!(C.clientId && (C.scriptId || C.deployId));
  var KEEP_KEY = 'ardim.app.keep';
  window.APP_MODE = 'app';
  /** 로그인 상태 유지: 켜 두면 출입증을 이 기기에 두고(앱을 닫아도 유지), 1시간마다 자동으로 새로 받는다.
   *  끄면 앱(창)을 닫을 때 로그아웃된다. 처음엔 켜짐 */
  function keep() { return ls.get(KEEP_KEY) !== '0'; }
  var box = function () { return keep() ? ls : ss; };

  /* ---------- 1) 구글 로그인에서 돌아왔으면 출입증을 꺼내 저장 ---------- */
  var h = location.hash || '';
  if (!SESSION && /access_token=|error=/.test(h)) {
    var q = {};
    h.slice(1).split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) q[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); });
    var okState = q.state && q.state === ss.get(STATE_KEY);
    ss.del(STATE_KEY);
    if (q.access_token && okState) {
      ls.del(TOKEN_KEY); ss.del(TOKEN_KEY);
      box().set(TOKEN_KEY, JSON.stringify({ t: q.access_token, exp: Date.now() + (Number(q.expires_in) || 3600) * 1000 - 60000 }));
    } else if (q.error) {
      window.__loginError = q.error === 'access_denied' ? '로그인 화면에서 "허용"을 누르지 않아 로그인하지 못했어요. 다시 눌러 모두 허용해 주세요.'
        : q.error === 'interaction_required' || q.error === 'login_required' ? '' : '구글 로그인 오류: ' + q.error;
      if (q.error === 'interaction_required' || q.error === 'login_required') ls.set('ardim.app.needClick', '1');
    }
    var ret = ss.get(RET_KEY) || '#/';
    ss.del(RET_KEY);
    history.replaceState(null, '', location.pathname + location.search + (ret === '#/' ? '' : ret));
  }

  function tokenInfo() {
    try { return JSON.parse(ls.get(TOKEN_KEY) || ss.get(TOKEN_KEY) || 'null'); } catch (e) { return null; }
  }
  function token() { var o = tokenInfo(); return o && o.exp > Date.now() ? o.t : ''; }
  /** 구글 확인 화면으로 갔다가 이 주소로 돌아온다 (지금 보던 화면은 기억해 둔다).
   *  이미 허용했고 구글에 로그인돼 있으면 사람이 누를 것 없이 바로 돌아온다 */
  function login(choose, silent) {
    var st = Math.random().toString(36).slice(2) + Date.now().toString(36);
    ss.set(STATE_KEY, st);
    ss.set(RET_KEY, location.hash || '#/');
    var p = {
      client_id: C.clientId,
      redirect_uri: location.origin + location.pathname.replace(/index\.html$/, ''),
      response_type: 'token',
      scope: SCOPES.join(' '),
      include_granted_scopes: 'true',
      state: st,
    };
    if (C.domain) p.hd = C.domain; // 복지관 계정만 고를 수 있게
    var hint = ls.get(HINT_KEY);
    if (choose) p.prompt = 'select_account';
    else if (hint) p.login_hint = hint;
    if (silent) splash('로그인 확인 중…');
    location.href = 'https://accounts.google.com/o/oauth2/v2/auth?' + Object.keys(p).map(function (k) { return k + '=' + encodeURIComponent(p[k]); }).join('&');
  }
  function logout() {
    var t = token();
    ls.del(TOKEN_KEY); ss.del(TOKEN_KEY); ls.del(HINT_KEY); ls.del(RUN_KEY);
    if (t) { try { fetch('https://oauth2.googleapis.com/revoke?token=' + encodeURIComponent(t), { method: 'POST' }); } catch (e) {} }
    // 이 기기에 저장해 둔 데이터(빠른 시작용)도 지운다
    Promise.resolve(window.S && S.clearCache ? S.clearCache() : null).then(function () { location.replace(location.pathname); });
  }
  window.AppAuth = { login: login, logout: logout, token: token, keep: keep, email: function () { return ls.get(HINT_KEY) || ''; }, needLogin: function () { needLogin(); } };
  if (SESSION) window.AppAuth = { mode: 'session', login: function () { sessGate('', true); }, logout: sessLogout, token: function () { return ''; }, keep: keep,
    email: function () { var o = sess(); return o ? o.id : ''; }, name: function () { var o = sess(); return o ? o.name : ''; }, needLogin: function () { sessGate('다시 로그인해 주세요.'); } };

  /* ---------- 2) 로그인 화면 (앱 첫 화면) ---------- */
  var gateShown = false;
  // 유리 창: 모서리 조각 두 개가 모이면(joined) '확인하는 중', 펼쳐지면 내용이 보인다
  function gateCard() { return document.querySelector('#appGate .lg-card'); }
  function joinThen(msg, go) {
    var c = gateCard(), calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!c) return go();
    c.querySelector('.lg-say').textContent = msg || '';
    c.classList.add('joined', 'busy');
    setTimeout(go, calm ? 0 : 480);
    // 구글 화면에서 뒤로 오면 다시 펼친다
    window.addEventListener('pageshow', function (e) { if (e.persisted) { var k = gateCard(); if (k) k.classList.remove('joined', 'busy'); } });
  }
  function gate(html, cls, say) {
    gateShown = true;
    var show = function () {
      var d = document.getElementById('appGate');
      if (!d) { d = document.createElement('div'); d.id = 'appGate'; document.body.appendChild(d); }
      d.className = 'app-gate lg' + (cls ? ' ' + cls : '');
      d.innerHTML = '<div class="lg-card joined' + (say ? ' busy' : '') + '"><i class="lg-shadow"></i><i class="lg-glass"></i><i class="lg-fly a"><b></b></i><i class="lg-fly b"><b></b></i><p class="lg-say" role="status">' + esc(say || '') + '</p><div class="lg-body">' + html + '</div></div>';
      if (!say) { var c = gateCard(); void c.offsetWidth; setTimeout(function () { c.classList.remove('joined'); }, 60); }
    };
    if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  }
  var esc = function (s) { return String(s || '').replace(/[<>&"]/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]; }); };
  function splash(msg) {
    gate('', 'splash', msg);
  }
  var G_ICON = '<svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.3 5.7c4.3-3.9 7-9.7 7-17.1z"/><path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-2.9-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.8-5.8l-7.3-5.7c-2 1.4-4.7 2.3-8.5 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
  function loginGate() {
    var hint = ls.get(HINT_KEY);
    gate('<img class="app-gate-logo" src="icons/icon-192.png" alt="" width="60" height="60">' +
      '<h1>아르딤 직업지원팀</h1><p class="app-gate-sub">화성시아르딤복지관 직원과 협력기관이 함께 쓰는 업무 사이트예요.</p>' +
      (window.__loginError ? '<p class="app-gate-err">' + esc(window.__loginError) + '</p>' : '') +
      '<button type="button" class="app-gate-google" id="appLoginBtn">' + G_ICON + '<span>' + (hint ? esc(hint) + '(으)로 계속' : 'Google 계정으로 로그인') + '</span></button>' +
      '<label class="app-gate-keep"><input type="checkbox" id="appKeep" ' + (keep() ? 'checked' : '') + '> 로그인 상태 유지</label>' +
      (hint ? '<button type="button" class="app-gate-link" id="appOtherAcc">다른 계정으로 로그인</button>' : '') +
      '<p class="app-gate-note"><b>처음이신가요?</b> 로그인한 뒤 가입 신청서를 보내면 관리자가 확인해요.<br>복지관 구글 계정' + (C.domain ? '(@' + esc(C.domain) + ')' : '') + '으로 로그인해요.<br>비밀번호는 구글 화면에서만 넣고, 이 앱에는 저장되지 않아요.<br>로그인 상태 유지를 켜 두면 다음부터는 바로 열려요.</p>');
    document.addEventListener('click', function (e) {
      var id = e.target && e.target.closest && (e.target.closest('#appLoginBtn') ? 'go' : e.target.closest('#appOtherAcc') ? 'other' : '');
      if (!id) return;
      var k = document.getElementById('appKeep');
      ls.set(KEEP_KEY, k && !k.checked ? '0' : '1');
      ls.del('ardim.app.needClick');
      joinThen('구글로 이동하는 중', function () { login(id === 'other'); });
    });
  }

  /* ================= 새 방식(B): 구글·카카오 로그인 → 서버가 확인하고 출입증(30일) → 서버가 대신 시트를 읽고 쓴다 ================= */
  var SESS_KEY = 'ardim.app.sess', NONCE_KEY = 'ardim.app.nonce';
  var LAST_KEY = 'ardim.app.last'; // 마지막에 쓴 로그인 (google/kakao) — 다음에 그 버튼을 위에
  var authWait = null;
  function sess() { try { var o = JSON.parse(ls.get(SESS_KEY) || ss.get(SESS_KEY) || 'null'); return o && o.t && o.x > Date.now() ? o : null; } catch (e) { return null; } }
  function setSess(r) { ls.del(SESS_KEY); ss.del(SESS_KEY); box().set(SESS_KEY, JSON.stringify({ t: r.session, x: Date.now() + 29 * 864e5, id: r.user.id, name: r.user.name || '', kind: r.user.kind })); ls.set(HINT_KEY, r.user.id); ls.set(LAST_KEY, r.user.kind); }
  function rand() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }
  var home = function () { return location.origin + '/'; };
  function googleLogin(choose) {
    var st = rand(), nonce = rand();
    ss.set(STATE_KEY, st); ss.set(NONCE_KEY, nonce); ss.set(RET_KEY, location.hash || '#/');
    var p = { client_id: C.clientId, redirect_uri: home(), response_type: 'id_token', scope: 'openid email profile', state: st, nonce: nonce, prompt: 'select_account' };
    if (!choose && ls.get(LAST_KEY) === 'google' && ls.get(HINT_KEY) && ls.get(HINT_KEY).indexOf('@') > 0) { p.login_hint = ls.get(HINT_KEY); delete p.prompt; }
    location.href = 'https://accounts.google.com/o/oauth2/v2/auth?' + Object.keys(p).map(function (k) { return k + '=' + encodeURIComponent(p[k]); }).join('&');
  }
  function kakaoLogin() {
    var st = rand();
    ss.set(STATE_KEY, 'k:' + st); ss.set(RET_KEY, location.hash || '#/');
    location.href = 'https://kauth.kakao.com/oauth/authorize?client_id=' + encodeURIComponent(C.kakaoKey) + '&redirect_uri=' + encodeURIComponent(home()) + '&response_type=code&state=' + encodeURIComponent('k:' + st);
  }
  function sessLogout() {
    ls.del(SESS_KEY); ss.del(SESS_KEY);
    Promise.resolve(window.S && S.clearCache ? S.clearCache() : null).then(function () { location.replace(location.pathname); });
  }
  function serverPost(body) {
    return fetch(WEBAPP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' })
      .then(function (r) { if (!r.ok) throw new Error('서버 연결 오류 (' + r.status + ')'); return r.json(); })
      .catch(function (e) { if (e instanceof TypeError) throw new Error('인터넷에 연결되지 않았거나 서버에 닿지 못했어요.'); throw e; });
  }
  function sexec(fn, args) {
    if (authWait) { var w = authWait; return w.then(function () { return new Promise(function () {}); }, function () { return sexec(fn, args); }); }
    var o = sess();
    if (!o) { sessGate(); return new Promise(function () {}); } // 로그인 화면이 떠 있으니 기다린다
    while (args.length && args[args.length - 1] === undefined) args.pop();
    args = args.map(function (a) { return a === undefined ? null : a; });
    return serverPost({ fn: fn, args: args, s: o.t }).then(function (j) {
      if (j && j.ok) return j.result;
      if (j && j.code === 'auth') { ls.del(SESS_KEY); ss.del(SESS_KEY); sessGate('로그인이 끝났어요. 다시 로그인해 주세요.'); return new Promise(function () {}); }
      throw new Error((j && j.error) || '서버 오류');
    });
  }
  var K_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#191600" d="M12 3.5c-5 0-9 3.2-9 7.1 0 2.5 1.6 4.7 4.1 5.9l-1 3.7c-.1.3.3.6.6.4l4.4-2.9c.3 0 .6.1.9.1 5 0 9-3.2 9-7.2S17 3.5 12 3.5z"/></svg>';
  /** 로그인 전: 첫 화면(숲길·디딤돌) → 버튼을 누르면 로그인 창. 오류·로그인 만료면 바로 창 */
  function sessGate(err, card) {
    if (gateShown && document.getElementById('appLoginG')) return;
    var msg = err || window.__loginError;
    if (!card && !msg && window.Landing) {
      gateShown = true;
      Landing.show(function () { sessGate('', true); });
      return;
    }
    if (window.Landing) Landing.hide();
    var last = ls.get(LAST_KEY), hint = ls.get(HINT_KEY);
    var gBtn = '<button type="button" class="app-gate-google" id="appLoginG">' + G_ICON + '<span>' + (last === 'google' && hint && hint.indexOf('@') > 0 ? esc(hint) + '(으)로 계속' : 'Google로 계속하기') + '</span></button>';
    var kBtn = C.kakaoKey ? '<button type="button" class="app-gate-kakao" id="appLoginK">' + K_ICON + '<span>카카오로 계속하기</span></button>' : '';
    gate((window.Landing ? '<button type="button" class="lg-back" id="appBack">← 돌아가기</button>' + AppGate.steps(1) : '') +
      '<img class="app-gate-logo" src="icons/icon-192.png" alt="아르딤복지관" width="56" height="56">' +
      '<h1>직업지원팀 업무 시스템</h1><p class="app-gate-sub">아름다운 디딤돌</p>' +
      (msg ? '<p class="app-gate-err">' + esc(msg) + '</p>' : '') +
      (last === 'kakao' ? kBtn + gBtn : gBtn + kBtn) +
      '<label class="app-gate-keep"><input type="checkbox" id="appKeep" ' + (keep() ? 'checked' : '') + '> 로그인 상태 유지</label>' +
      (last === 'google' && hint ? '<button type="button" class="app-gate-link" id="appOtherAcc">다른 구글 계정으로</button>' : '') +
      '<p class="app-gate-note">처음이시면 로그인한 뒤 가입 신청서를 보내 주세요. 관리자가 확인하고 승인해요.<br>비밀번호는 ' + (C.kakaoKey ? '구글·카카오' : '구글') + ' 화면에서만 넣고, 여기에는 저장되지 않아요.</p>');
    if (sessGate.bound) return;
    sessGate.bound = true;
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('#appBack')) { // 첫 화면으로
        var g = document.getElementById('appGate');
        if (g) g.remove();
        window.__loginError = '';
        Landing.show(function () { sessGate('', true); }, true);
        return;
      }
      var t = e.target && e.target.closest && e.target.closest('#appLoginG, #appLoginK, #appOtherAcc');
      if (!t) return;
      var k = document.getElementById('appKeep');
      ls.set(KEEP_KEY, k && !k.checked ? '0' : '1');
      if (gateCard() && gateCard().classList.contains('joined')) return;
      joinThen(t.id === 'appLoginK' ? '카카오로 이동하는 중' : '구글로 이동하는 중', function () { if (t.id === 'appLoginK') kakaoLogin(); else googleLogin(t.id === 'appOtherAcc'); });
    });
  }
  /** 구글·카카오에서 돌아왔으면 서버에 확인받아 출입증을 받는다 */
  function sessionStart() {
    if (!configured) { gate('<h1>앱 설정이 아직 안 됐어요</h1><p>web/config.js 에 구글 OAuth 클라이언트 ID가 있어야 해요.</p>'); return; }
    var q = {}, hs = (location.hash || '').slice(1), qs = (location.search || '').slice(1);
    (hs + '&' + qs).split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) q[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); });
    var back = function () { var r = ss.get(RET_KEY) || '#/'; ss.del(RET_KEY); return location.pathname + (r === '#/' ? '' : r); };
    var want = ss.get(STATE_KEY);
    if (q.id_token || q.code || q.error) {
      ss.del(STATE_KEY);
      var body = null;
      if (q.state && q.state === want) {
        if (q.id_token) body = { auth: 'google', idToken: q.id_token, nonce: ss.get(NONCE_KEY) };
        else if (q.code) body = { auth: 'kakao', code: q.code, redirectUri: home() };
      }
      ss.del(NONCE_KEY);
      history.replaceState(null, '', location.pathname); // 주소에서 로그인 값 지우기
      if (!body) { sessGate(q.error === 'access_denied' ? '로그인을 취소했어요.' : q.error ? '로그인 오류: ' + q.error : '로그인 확인 값이 맞지 않아요. 다시 눌러 주세요.'); return; }
      splash('로그인 확인 중…');
      // 확인이 끝날 때까지 다른 요청은 기다리게 하고, 끝나면 화면을 새로 연다 (기다리던 요청은 새 화면에서 다시 간다)
      authWait = serverPost(body).then(function (j) {
        if (!j || !j.ok) throw new Error((j && j.error) || '로그인을 확인하지 못했어요.');
        setSess(j.result);
        history.replaceState(null, '', back()); location.reload(); // 같은 주소(#만 다름)여도 새로 연다
        return new Promise(function () {}); // 새로 여는 동안 기다리던 요청은 그대로 멈춰 둔다
      });
      authWait.catch(function (e) { authWait = null; gateShown = false; sessGate(e.message); });
      return;
    }
    if (!sess()) sessGate();
  }

  var expiredShown = false;
  function needLogin() {
    // 쓰는 도중 출입증이 끝났는데 입력 중이면: 고치던 내용은 그대로 두고, 위에 '다시 확인' 띠를 띄운다
    if (expiredShown || gateShown) return;
    expiredShown = true;
    var bar = document.createElement('div');
    bar.className = 'app-relogin';
    bar.innerHTML = '<span>로그인을 다시 확인해야 해요. 입력한 기록은 이 기기에 보관돼 있고, 확인하면 이어서 저장돼요.</span> <button type="button" class="btn btn-sm btn-primary">확인하기</button>';
    bar.querySelector('button').onclick = function () { login(false, true); };
    document.body.appendChild(bar);
  }
  /** 지금 무언가 입력 중인가 (그때는 화면을 옮기지 않는다) */
  function busy() {
    var a = document.activeElement;
    // 업무판(안쪽 화면)을 보고 있으면 거기서 입력 중일 수 있으니 화면을 옮기지 않는다
    return !!(document.querySelector('#drawer.open, .modal.open, .modal-back') || (a && /^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(a.tagName) && a.id !== 'fmQ') || document.getElementById('empFrame'));
  }
  /** 로그인 유지: 출입증이 곧 끝나면 입력 중이 아닐 때 조용히 새로 받는다 (구글이 1시간짜리만 주기 때문) */
  function refreshCheck() {
    if (SESSION || !configured || gateShown || document.visibilityState !== 'visible') return;
    var o = tokenInfo(), left = o ? o.exp - Date.now() : -1;
    if (left > 5 * 60000) return;
    if (!keep() || !ls.get(HINT_KEY)) { if (left <= 0) needLogin(); return; }
    if (!busy()) login(false, true); else if (left <= 0) needLogin();
  }

  if (SESSION) sessionStart();
  else if (!configured) {
    gate('<h1>앱 설정이 아직 안 됐어요</h1><p>web/config.js 에 구글 클라우드 OAuth 클라이언트 ID와 Apps Script 스크립트 ID를 넣어야 해요.</p><p class="sub">설치 안내: docs/앱_설치_안내.md</p>');
  } else if (!token()) {
    // 로그인 유지를 켜 둔 기기면 버튼 없이 바로 확인 (이미 허용했으면 잠깐 로고가 보였다가 열려요)
    if (keep() && ls.get(HINT_KEY) && !window.__loginError && !ls.get('ardim.app.needClick')) login(false, true); else loginGate();
  }
  document.addEventListener('visibilitychange', refreshCheck);
  setInterval(refreshCheck, 30000);

  /* ---------- 3) google.script.run 대신 Apps Script API로 서버 함수 부르기 ---------- */
  var ids = [ls.get(RUN_KEY), C.deployId, C.scriptId].filter(function (x, i, a) { return x && a.indexOf(x) === i; });
  function post(id, fn, args, t) {
    return fetch('https://script.googleapis.com/v1/scripts/' + encodeURIComponent(id) + ':run', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + t, 'Content-Type': 'application/json' },
      body: JSON.stringify({ 'function': fn, parameters: args, devMode: false }),
    });
  }
  function exec(fn, args) { return SESSION ? sexec(fn, args) : gexec(fn, args); }
  function gexec(fn, args) {
    var t = token();
    if (!configured) return Promise.reject(new Error('앱 설정(web/config.js)이 비어 있어요.'));
    if (!t) { needLogin(); return Promise.reject(new Error('로그인이 필요해요.')); }
    while (args.length && args[args.length - 1] === undefined) args.pop();
    args = args.map(function (a) { return a === undefined ? null : a; });
    var k = 0;
    var tryNext = function () {
      var id = ids[k];
      return post(id, fn, args, t).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (j) {
          if (res.status === 401) { ls.del(TOKEN_KEY); ss.del(TOKEN_KEY); needLogin(); throw new Error('로그인 시간이 끝났어요. 다시 로그인해 주세요.'); }
          if (res.status === 404 && k < ids.length - 1) { k++; return tryNext(); }
          if (j && j.error) {
            var d = (j.error.details || [])[0] || {};
            var msg = d.errorMessage || j.error.message || ('오류 ' + res.status);
            if (/has not been used|is disabled|SERVICE_DISABLED/i.test(msg)) msg = '구글 클라우드에서 Apps Script API가 꺼져 있어요. 설치 안내의 2단계를 확인해 주세요. (' + msg + ')';
            else if (/insufficient authentication scopes|ACCESS_TOKEN_SCOPE_INSUFFICIENT/i.test(msg)) { ls.del(TOKEN_KEY); ss.del(TOKEN_KEY); msg = '로그인할 때 허용하지 않은 항목이 있어요. 다시 로그인해서 모두 허용해 주세요.'; needLogin(); }
            else if (res.status === 404) msg = '서버 함수를 찾지 못했어요. Apps Script에서 "API 실행 파일"로 배포했는지, 스크립트 ID가 맞는지 확인해 주세요. (' + fn + ')';
            else if (res.status === 403 && !d.errorMessage) msg = '이 계정으로는 서버를 실행할 수 없어요: ' + msg;
            var err = new Error(msg); err.name = d.errorType || 'ScriptError';
            throw err;
          }
          if (!res.ok) throw new Error('서버 연결 오류 (' + res.status + ')');
          if (ids[k] !== ls.get(RUN_KEY)) ls.set(RUN_KEY, ids[k]);
          var r = j.response ? j.response.result : undefined;
          // 내 계정 메일은 다음 로그인 때 계정 고르기를 건너뛰는 데 쓴다
          if (fn === 'api_load' && r && r.access && r.access.me) ls.set(HINT_KEY, r.access.me);
          return r;
        });
      });
    };
    return tryNext().catch(function (e) {
      if (e instanceof TypeError) throw new Error('인터넷에 연결되지 않았어요.');
      throw e;
    });
  }
  function runner(ok, fail) {
    return new Proxy({}, {
      get: function (_, name) {
        if (name === 'withSuccessHandler') return function (f) { return runner(f, fail); };
        if (name === 'withFailureHandler') return function (f) { return runner(ok, f); };
        if (name === 'withUserObject') return function () { return runner(ok, fail); };
        if (typeof name !== 'string') return undefined;
        return function () {
          var args = Array.prototype.slice.call(arguments);
          exec(name, args).then(function (r) { ok && ok(r); }, function (e) { if (fail) fail(e); else console.error(e); });
        };
      },
    });
  }
  window.google = window.google || {};
  window.google.script = { run: runner(null, null) };

  /* ---------- 4) 휴대폰에 화면 저장 (앱 설치·빠른 실행) ---------- */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').then(function (r) { r.update(); }).catch(function () {}); });
    // 새 버전을 받아 두었으면 알려 준다 (누르면 바로 적용, 안 눌러도 다음에 열 때 적용)
    var showUpd = function () {
      if (document.getElementById('appUpd') || !document.body) return;
      var b = document.createElement('button');
      b.id = 'appUpd'; b.type = 'button'; b.className = 'app-upd';
      b.textContent = '새 버전이 있어요 · 눌러서 적용';
      b.onclick = function () {
        b.textContent = '새 버전 받는 중…';
        var go = function () { location.reload(); };
        // 저장해 둔 화면을 지우고 새로 받는다 (데이터는 그대로)
        (window.caches ? caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }) : Promise.resolve()).then(go, go);
      };
      document.body.appendChild(b);
    };
    navigator.serviceWorker.addEventListener('message', function (e) { if (e.data && e.data.type === 'app-updated') showUpd(); });
    // 이중 확인: 올라가 있는 버전 번호(version.json)와 지금 화면의 버전이 다르면 알린다
    var verCheck = function () {
      if (!window.APP_VERSION) return;
      fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (j && j.v && j.v !== window.APP_VERSION) showUpd();
      }).catch(function () {});
    };
    window.addEventListener('load', function () { setTimeout(verCheck, 3000); });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') setTimeout(verCheck, 1500); });
  }
  // 설치 버튼: 안드로이드 크롬은 설치 가능할 때 알려 준다 → 화면 위쪽 '앱 설치' 버튼으로 보여 준다
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    if (document.getElementById('appInstall')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'appInstall'; b.className = 'btn btn-primary app-install';
    b.textContent = '📲 앱으로 설치';
    b.onclick = function () { e.prompt(); e.userChoice.finally(function () { b.remove(); }); };
    document.body.appendChild(b);
  });
  window.addEventListener('appinstalled', function () { var b = document.getElementById('appInstall'); if (b) b.remove(); });
})();
