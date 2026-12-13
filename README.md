# 척추 굿볼케어

4~50대 척추질환자가 직장 생활 중에도 굿볼로 하루 30분 안전하게 통증을 관리하고, 효과를 기록으로 확인하는 웹앱입니다. (TEAM 06 은하철도666)

## 폴더 구조

| 폴더 | 내용 |
|---|---|
| `web/` | 배포용 웹앱 (Supabase 연결). Netlify에 이 폴더를 올려요 |
| `supabase/migrations/` | 테이블 6개, CHECK 제약, RLS 정책, 권한 |
| `supabase/seed.sql` | 테스트 계정 5개와 가상 데이터 (이미 적용됨) |
| `data/` | 가상 데이터 CSV 6개 |
| `prototype/` | Claude 아티팩트용 미리보기 (가상 데이터만, 저장 안 됨) |
| `docs/handoff.md` | 기획 정리 문서 |

## 화면 흐름

로그인 → (처음이면 건강 정보 동의 · 내 정보 · 처음 안전 체크) → 홈 → 위험 증상 체크 → 통증 입력 → 동작 그림·설명 따라 하기 → 끝난 뒤 통증 → 만족도 → 결과 → 기록·리포트

## 배포

1. `web/` 폴더를 Netlify에 올려요 (app.netlify.com/drop 에 폴더를 끌어다 놓기, 또는 저장소 연결 후 Base directory를 `web`으로).
2. Supabase 대시보드 → Authentication → URL Configuration 에서 Site URL과 Redirect URLs에 배포 주소를 넣어요.

## 보안

- `web/config.js`에는 공개해도 되는 Publishable key만 들어 있어요. 데이터는 RLS로 보호돼요.
- service_role 키, secret 키(`sb_secret_...`), DB 비밀번호는 저장소에 절대 넣지 마세요.
- 로그인하지 않은 사용자는 모든 테이블에 접근할 수 없고, 로그인 사용자는 본인 기록만 읽고 쓸 수 있어요. `exercises`는 읽기 전용이에요.
- `web/netlify.toml`의 보안 헤더(CSP)는 Supabase 외의 서버로 데이터를 보내지 못하게 막아요.

## 테스트 계정

`test1@example.com` ~ `test5@example.com`, 비밀번호 `goodball-test-2026` (가상 데이터).
로그인 화면의 "테스트 계정" 버튼을 누르면 아이디와 비밀번호가 입력 칸에 들어가요. 그다음 로그인 버튼을 누르면 돼요.

실제 사용자를 받기 전에는 `web/config.js`의 `demoLogin`을 `false`로 바꾸고, Supabase Authentication → Users 에서 테스트 계정을 지워 주세요.

## 남은 과제

- 굿볼 동작, 동작 그림·설명, 주의 문구는 물리치료사·재활의학과 전문의 감수가 필요해요.
- 앱은 의료 진단이나 치료를 대신하지 않아요.
