/* 앱(Firebase) 버전 설정. 비밀번호가 아니라 공개해도 되는 값이에요.
 * clientId : 구글 클라우드 > API 및 서비스 > 사용자 인증 정보 > OAuth 클라이언트 ID (웹 애플리케이션)
 * scriptId : Apps Script 편집기 > 프로젝트 설정(톱니바퀴) > 스크립트 ID
 * deployId : Apps Script > 배포 > 배포 관리 > 'API 실행 파일' 배포의 배포 ID (없으면 비워 둬도 돼요)
 * webApp   : (새 방식) Apps Script '웹 앱' 배포 주소(…/exec). 넣으면 구글·카카오 로그인 + 서버가 대신 시트를 읽고 쓰는 방식으로 바뀐다
 * kakaoKey : (새 방식) 카카오 개발자 '로그인 전용 앱'의 REST API 키. 비우면 카카오 버튼이 안 보인다 */
window.APP_CONFIG = {
  clientId: '601957312516-dtr7d9kc8fl2r0tl73mjrdr2uc7snkjq.apps.googleusercontent.com',
  scriptId: '1KN8xh1taVVE1NUeTforXo1T7XavuuN4c8p-lgvZ6lCFWjaGsGfVh6-PR',
  dbSheet: '1CexXBKdoj0LhpcOELSH4-oNXkclk4emEC1ANAsh_TV4', // 팀 구글 시트 (직업평가 기록 저장에 씀)
  domain: 'ardim.or.kr', // 로그인 화면에서 복지관 계정만 고르게
  deployId: 'AKfycbxtlw5kV_OSMBuZUn5ucpdrggA3ZAby81J-ir-4biPCqF2scl6xNmJGuu-ubNy8yWRe',
  webApp: 'https://script.google.com/macros/s/AKfycbzhjVc2cuusz7SeehbV1A_k0YRy3Qx9ydGngaUQZylL3fj4F3Q492vHG_vqQN6cOooS/exec',
  newLoginForAll: true, // 모두 새 로그인. 문제가 있는 기기는 주소에 ?newlogin=0 을 붙이면 예전 로그인으로 돌아간다
  kakaoKey: '',
};
