// 배포 파일을 만든다.  사용: node scripts/build.mjs
//  1) dist/아르딤_취업지원.html  : 모든 CSS·JS를 한 파일에 합친 버전. 더블클릭하면 이 PC에서만 쓰는 로컬 모드로 실행된다.
//  2) dist/apps-script/          : 구글 Apps Script에 붙여 넣는 팀 공유 버전 (Code.gs, index.html, appsscript.json)
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root, p), 'utf8');
const inlineJs = (p, forGas) => `<script>\n${(forGas ? gasSafe(read(p)) : read(p)).replace(/<\/script/gi, '<\\/script')}\n</script>`;

/* Apps Script는 페이지를 내보낼 때 JS의 // 주석을 지우는데, '…' "…" 문자열만 알고 `…` 템플릿 문자열은 모른다.
 * 그래서 `https://…` 같은 템플릿 안의 // 뒤를 주석으로 잘라 버려 코드가 깨진다.
 * 그래서 모든 :// 를 문자열·정규식 안에서 같은 뜻인 :\/\/ 로 바꾸고, 바꾼 결과를 흉내 낸 주석 지우기로 다시 검사한다. */
const gasSafe = js => js.replace(/:\/\//g, ':\\/\\/');
function gasStrip(js) {
  let out = '', q = null;
  for (let i = 0; i < js.length; i++) {
    const c = js[i];
    if (c === '\\') { out += c + (js[++i] || ''); continue; }
    if (q) { out += c; if (c === q || c === '\n') q = null; continue; }
    if (c === "'" || c === '"') { q = c; out += c; continue; }
    if (c === '/' && js[i + 1] === '*') { const end = js.indexOf('*/', i + 2); i = end < 0 ? js.length : end + 1; out += ' '; continue; }
    if (c === '/' && js[i + 1] === '/') { while (i < js.length && js[i] !== '\n') i++; out += '\n'; continue; }
    out += c;
  }
  return out;
}
function checkGas(html) {
  const bad = [];
  for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    try { new vm.Script(gasStrip(code)); } catch (e) { bad.push(`${e.message}: ${code.trim().split('\n')[0].slice(0, 60)}`); }
  }
  if (bad.length) throw new Error('Apps Script에서 깨질 코드가 있습니다:\n' + bad.join('\n'));
}
// 화면에 보이는 버전: 만든 날짜·시각 (예전 파일을 열고 있는지 확인하는 용도)
const stamp = (() => { const d = new Date(Date.now() + 9 * 3600e3).toISOString(); return `${d.slice(0, 10).replace(/-/g, '.')} ${d.slice(11, 16)}`; })();
const src = read('index.html').replace('<script src="vendor/leaflet.js"></script>', `<script>window.APP_VERSION = ${JSON.stringify(stamp)};</script>\n<script src="vendor/leaflet.js"></script>`);

// Apps Script 파일 크기를 줄이기 위해 공유 버전은 라이브러리를 CDN에서 불러온다
const CDN = {
  'vendor/leaflet.css': '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">',
  'vendor/leaflet.js': '<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>',
  // 엑셀 라이브러리는 커서(약 900KB) 처음 화면을 막지 않게 defer: 엑셀 넣기·내보내기 때만 쓴다
  'vendor/xlsx.full.min.js': '<script defer src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>',
};

function build(useCdn) {
  return src
    .replace(/<link rel="stylesheet" href="((?:css|vendor)\/[^"]+)">/g, (_, p) => (useCdn && CDN[p]) || `<style>\n${read(p)}\n</style>`)
    .replace(/<script src="((?:js|vendor)\/[^"]+)"><\/script>/g, (_, p) => (useCdn && CDN[p]) || inlineJs(p, useCdn));
}

mkdirSync(join(root, 'dist', 'apps-script'), { recursive: true });
const single = join(root, 'dist', '아르딤_취업지원.html');
writeFileSync(single, build(false));
const gasHtml = build(true);
checkGas(gasHtml);
/* Apps Script는 파일 하나가 1MB를 넘으면 저장이 안 되므로 나눈다:
 * index.html(뼈대) + style.html(CSS) + app1~app3.html(JS, 순서대로 크기를 고르게). Code.gs의 include()가 합친다 */
const GAS_DIR = join(root, 'dist', 'apps-script');
const APP_PARTS = 3;
function splitGas(html) {
  const styles = [], scripts = [];
  let out = html.replace(/<style>\n[\s\S]*?\n<\/style>/g, m => { styles.push(m); return styles.length === 1 ? "<?!= include('style'); ?>" : ''; });
  out = out.replace(/<script>\n[\s\S]*?\n<\/script>/g, m => { scripts.push(m); return scripts.length === 1 ? Array.from({ length: APP_PARTS }, (_, i) => `<?!= include('app${i + 1}'); ?>`).join('\n') : ''; });
  const total = scripts.reduce((a, x) => a + x.length, 0), parts = Array.from({ length: APP_PARTS }, () => []);
  let acc = 0;
  scripts.forEach(x => { const k = Math.min(APP_PARTS - 1, Math.floor(acc / (total / APP_PARTS))); parts[k].push(x); acc += x.length; });
  if (out.includes('<?') && (out.match(/<\?/g) || []).length !== APP_PARTS + 1) throw new Error('index.html 뼈대에 템플릿 기호(<?)가 더 있습니다');
  // 파일마다 이름표: 화면이 읽힌 순서를 확인해 파일이 바뀌거나 빠지면 정확히 알려 준다
  // 파일마다 만든 시각(버전)도 적어, 예전 파일이 섞여 있으면 화면에서 알려 준다
  const tag = n => `<script>(window.__parts = window.__parts || []).push('${n}'); (window.__ver = window.__ver || {})['${n}'] = ${JSON.stringify(stamp)};</script>`;
  const css = styles.join('\n').replace(/\n<\/style>\s*$/, `\n:root { --css-ver: ${JSON.stringify(stamp)}; }\n</style>`);
  return { index: out, files: { style: css, ...Object.fromEntries(parts.map((p, i) => [`app${i + 1}`, tag(`app${i + 1}`) + '\n' + p.join('\n')])) } };
}
const parts = splitGas(gasHtml);
writeFileSync(join(GAS_DIR, 'index.html'), parts.index);
for (const [n, c] of Object.entries(parts.files)) writeFileSync(join(GAS_DIR, `${n}.html`), c);
const big = Object.entries({ index: parts.index, ...parts.files }).map(([n, c]) => [n, Buffer.byteLength(c)]);
console.log('Apps Script 파일: ' + big.map(([n, b]) => `${n}.html ${Math.round(b / 1024)}KB`).join(' · '));
if (big.some(([, b]) => b > 950000)) throw new Error('1MB에 가까운 파일이 있습니다. APP_PARTS를 늘리세요.');
copyFileSync(join(root, 'apps-script', 'Code.gs'), join(root, 'dist', 'apps-script', 'Code.gs'));
copyFileSync(join(root, 'apps-script', 'appsscript.json'), join(root, 'dist', 'apps-script', 'appsscript.json'));
const kb = p => (readFileSync(p).length / 1024).toFixed(0) + ' KB';
console.log(`로컬 버전: ${single} (${kb(single)})`);
console.log('공유 버전: dist/apps-script/ (index·style·app1~app3.html, Code.gs, appsscript.json)');

/* 3) dist/web/ : 휴대폰 앱(Firebase 호스팅) 버전. 화면은 공유 버전과 같고(라이브러리는 CDN),
 *    web/bridge.js 가 구글 로그인 → Apps Script API로 같은 서버 함수(Code.gs)를 부른다. 데이터는 같은 구글 시트 */
const WEB = join(root, 'dist', 'web');
mkdirSync(join(WEB, 'icons'), { recursive: true });
const webHead = [
  '<link rel="manifest" href="manifest.webmanifest">',
  '<meta name="theme-color" content="#ffffff">',
  '<meta name="mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-title" content="직업지원팀">',
  '<meta name="apple-mobile-web-app-status-bar-style" content="default">',
  '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">',
  `<style>\n${read('web/app.css')}\n</style>`,
  `<script>\n${read('web/config.js')}\n</script>`,
  `<script>\n${read('web/landing.js')}\n</script>`,
  `<script>\n${read('web/bridge.js')}\n</script>`,
].join('\n');
const webHtml = build(true)
  .replace(/<link rel="icon"[^>]*>/, '<link rel="icon" type="image/png" href="icons/icon-192.png">')
  .replace(/(<meta name="viewport"[^>]*>)/, m => `${m}\n${webHead}`)
  // 첫 화면·로그인 창 모양은 공통 CSS 뒤에 와야 해서 </head> 앞에 넣는다
  .replace('</head>', () => `<style>\n${read('web/landing.css')}\n</style>\n</head>`);
if (!webHtml.includes('bridge.js') && !webHtml.includes('APP_CONFIG')) throw new Error('앱 버전에 통로(bridge)가 안 들어갔습니다');
writeFileSync(join(WEB, 'index.html'), webHtml);
writeFileSync(join(WEB, 'sw.js'), read('web/sw.js')); // 저장소 이름은 그대로 (새 화면은 sw.js가 뒤에서 받아 바꾼다)
copyFileSync(join(root, 'web', 'manifest.webmanifest'), join(WEB, 'manifest.webmanifest'));
writeFileSync(join(WEB, 'version.json'), JSON.stringify({ v: stamp }));
// 고용지원 업무판(고용공단): web/emp 화면 8개 + 연결 파일을 그대로 복사
cpSync(join(root, 'web', 'emp'), join(WEB, 'emp'), { recursive: true }); // 앱이 새 버전이 있는지 확인하는 데 쓴다
cpSync(join(root, 'web', 'landing'), join(WEB, 'landing'), { recursive: true }); // 첫 화면 그림
for (const n of ['icon-192', 'icon-512', 'maskable-512', 'apple-touch-icon']) copyFileSync(join(root, 'web', 'icons', `${n}.png`), join(WEB, 'icons', `${n}.png`));
console.log(`앱 버전: dist/web/ (${kb(join(WEB, 'index.html'))}) → Firebase 호스팅`);
