// Supabase 연결 정보 (브라우저에 공개되어도 되는 값만 넣어요)
// - url: 프로젝트 주소
// - key: Publishable key (sb_publishable_...). 데이터는 RLS 정책으로 보호돼요.
// 절대 넣으면 안 되는 것: service_role 키, secret 키(sb_secret_...), DB 비밀번호
window.GB_CONFIG = {
  url: "https://rzbaaqfizwuwpilrtjhg.supabase.co",
  key: "sb_publishable_PbYiJQNnnFi2d8cUILQMCA_Wh128soQ",

  // 시연용 "테스트 계정" 버튼 (누르면 아이디·비밀번호가 입력 칸에 채워짐) (가상 데이터 계정 test1~5)
  // 실제 사용자를 받기 전에는 demoLogin을 false로 바꾸고, Supabase에서 테스트 계정을 지워 주세요.
  demoLogin: true,
  demoPassword: "goodball-test-2026"
};
