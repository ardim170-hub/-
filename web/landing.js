/* 첫 화면: 숲길을 지나 복지관이 보이고, 디딤돌에 가입 절차가 나온다. 웹(Firebase) 버전에만. 모양은 web/landing.css */
(function () {
  var STONES = '<img class="hm-pad" src="landing/stone1.webp" alt="" style="left:52.152%; top:84.612%; width:16.509%; animation-delay:1.30s">\n<span class="hm-num" aria-hidden="true" style="left:60.407%; top:90.967%; margin-top:calc(var(--u)*-27.36); font-size:calc(var(--u)*38); animation-delay:1.65s">1</span>\n<div class="hm-step R" style="left:67.285%; margin-left:calc(var(--u)*14); top:90.967%; animation-delay:1.75s"><b><span class="hm-sr">1. </span>구글 로그인</b><span>구글 계정으로 들어와요</span></div>\n<img class="hm-pad" src="landing/stone2.webp" alt="" style="left:59.187%; top:77.255%; width:12.607%; animation-delay:1.90s">\n<span class="hm-num" aria-hidden="true" style="left:65.490%; top:81.828%; margin-top:calc(var(--u)*-21.6); font-size:calc(var(--u)*30); animation-delay:2.25s">2</span>\n<div class="hm-step L" style="right:39.762%; margin-right:calc(var(--u)*14); top:81.828%; animation-delay:2.35s"><b><span class="hm-sr">2. </span>가입 신청</b><span>이름과 소속을 적어요</span></div>\n<img class="hm-pad" src="landing/stone3.webp" alt="" style="left:58.296%; top:71.578%; width:9.605%; animation-delay:2.50s">\n<span class="hm-num" aria-hidden="true" style="left:63.098%; top:74.920%; margin-top:calc(var(--u)*-17.28); font-size:calc(var(--u)*24); animation-delay:2.85s">3</span>\n<div class="hm-step R" style="left:67.100%; margin-left:calc(var(--u)*14); top:74.920%; animation-delay:2.95s"><b><span class="hm-sr">3. </span>관리자 승인</b><span>확인하고 승인해요</span></div>\n<img class="hm-pad" src="landing/stone4.webp" alt="" style="left:62.636%; top:66.575%; width:7.504%; animation-delay:3.10s">\n<span class="hm-num" aria-hidden="true" style="left:66.388%; top:69.075%; margin-top:calc(var(--u)*-13.68); font-size:calc(var(--u)*19); animation-delay:3.45s">4</span>\n<div class="hm-step L" style="right:36.739%; margin-right:calc(var(--u)*14); top:69.075%; animation-delay:3.55s"><b><span class="hm-sr">4. </span>이용 시작</b><span>메일을 받고 바로 써요</span></div>';
  var PLIST = '<li><i>1</i>구글 로그인</li><li><i>2</i>가입 신청</li><li><i>3</i>관리자 승인</li><li><i>4</i>이용 시작</li>';
  var HTML = '<div class="hm-stage"><div class="hm-fit">' +
    '<div class="hm-scene"><div class="hm-box"><img class="hm-bg" src="landing/center.webp" alt="숲길 끝에 보이는 화성시아르딤복지관 (합성 장면)"></div></div>' +
    '<div class="hm-shade"></div>' +
    '<div class="hm-scene"><div class="hm-box">' + STONES + '</div></div>' +
    '<img class="hm-lv hm-lvL" src="landing/leaves-l.webp" alt=""><img class="hm-lv hm-lvR" src="landing/leaves-r.webp" alt=""><div class="hm-veil"></div>' +
    '<header class="hm-head"><img src="icons/icon-192.png" alt="아르딤복지관"><b>화성시아르딤복지관</b><button type="button" class="hm-btn" data-hm="login">로그인 / 회원가입</button></header>' +
    '<div class="hm-hero"><h1>직업지원팀<br>업무 시스템</h1><p class="hm-sub">아름다운 디딤돌</p><button type="button" class="hm-btn" data-hm="login">가입 신청하기 <span aria-hidden="true">→</span></button></div>' +
    '<ol class="hm-plist">' + PLIST + '</ol></div></div>';
  var SEEN = 'ardim.app.intro'; // 숲길 장면은 하루에 한 번만
  var pending = 0;

  function fonts() {
    if (document.getElementById('hmFonts')) return;
    var l = document.createElement('link');
    l.id = 'hmFonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;800&family=Noto+Serif+KR:wght@700&display=swap';
    document.head.appendChild(l);
  }
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function seenToday() { try { return localStorage.getItem(SEEN) === today(); } catch (e) { return false; } }
  function markSeen() { try { localStorage.setItem(SEEN, today()); } catch (e) {} }

  /** 첫 화면 띄우기. login = 로그인 버튼을 눌렀을 때, still = 숲길 장면 없이 바로 */
  function show(login, still) {
    fonts();
    var token = ++pending;
    var put = function () {
      if (token !== pending || document.getElementById('appHome')) return;
      var d = document.createElement('div');
      d.id = 'appHome';
      d.className = still || seenToday() ? 'hm-still' : 'hm-wait';
      d.innerHTML = HTML;
      d.addEventListener('click', function (e) {
        if (e.target.closest('[data-hm="login"]')) { hide(); login(); return; }
        // 장면이 나오는 중에 화면을 누르면 바로 끝으로
        try { d.getAnimations({ subtree: true }).forEach(function (a) { a.finish(); }); } catch (err) {}
      });
      document.body.appendChild(d);
      markSeen();
      if (d.className !== 'hm-wait') return;
      var img = d.querySelector('.hm-bg'), go = function () { d.classList.remove('hm-wait'); };
      if (img.decode) img.decode().then(go, go); else img.onload = go;
      setTimeout(go, 1500);
    };
    if (document.body) put(); else document.addEventListener('DOMContentLoaded', put);
  }
  function hide() {
    pending++;
    var d = document.getElementById('appHome');
    if (d) d.remove();
  }
  /** 로그인·가입 창 위의 진행 표시 (1 로그인 · 2 가입 신청 · 3 승인 · 4 이용) */
  function steps(now) {
    return '<ol class="lg-steps">' + ['로그인', '가입 신청', '승인', '이용'].map(function (t, i) {
      return '<li class="' + (i + 1 < now ? 'done' : i + 1 === now ? 'now' : '') + '"' + (i + 1 === now ? ' aria-current="step"' : '') + '>' + t + '</li>';
    }).join('') + '</ol>';
  }
  window.Landing = { show: show, hide: hide };
  window.AppGate = { steps: steps, fonts: fonts };
})();
