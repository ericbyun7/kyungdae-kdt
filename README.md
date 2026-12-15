# 랜딩페이지 · 마이키 AI 웹 서비스 개발자

웹 서비스 포트폴리오 과제 1번(랜딩페이지) 제출용 Next.js 앱입니다.
제품 홍보가 아니라 **마이키를 소개하는 포트폴리오**입니다. 대표작
스킬자판기 · AI 크래시테스트는 소개를 증명하는 사례로 전시하고,
샘플 결과를 바로 눌러볼 수 있습니다.

- 배포: https://kyungdae-kdt.vercel.app
- 메인 SEO 키워드: **AI 웹 서비스 개발자**
- 섹션 순서: Hero → 마이키 소개 → 샘플 체험 → 대표작(문제-설계-구현-검증)
  → 블로그·채널(준비 중 표시) → 기술 → FAQ → Contact

## 실행

```bash
npm install
cp .env.example .env.local   # 값 채우기
npm run dev                  # http://localhost:3000
npm run build                # 배포 전 확인
```

## 관리자 페이지 (/admin) — 로그인과 서버 저장

관리자에서 고친 내용은 **서버(Supabase)에 저장**되어, 심사자가 다른
컴퓨터에서 열어도 바뀐 내용이 보입니다. 아래 환경 변수가 설정되기
전에는 이 브라우저(localStorage)에만 저장되며, 관리자 화면에 그 상태가
표시됩니다.

### 1. Supabase 테이블 만들기

Supabase 프로젝트 → SQL Editor에서 실행:

```sql
create table if not exists public.site_content (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.site_content enable row level security;
-- 정책(policy)은 만들지 않습니다. 서버의 service_role 키만 접근합니다.
```

### 2. 환경 변수 (Vercel Settings → Environment Variables)

| 변수 | 설명 |
| --- | --- |
| `ADMIN_PASSWORD` | 관리자 로그인 비밀번호 (직접 정하기) |
| `SUPABASE_URL` | Supabase 프로젝트 URL, 예: `https://xxxx.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Settings → API의 service_role 키. 서버 전용, 절대 공개 금지 |

설정 후 재배포하면 /admin이 비밀번호를 묻고, 저장 방식 배너가
"서버 저장 (Supabase)"으로 바뀝니다. 다른 브라우저에서 홈을 열어
반영을 확인하세요.

## Contact me (Nodemailer)

`app/api/contact/route.ts`가 환경 변수로 SMTP에 접속해 메일을 보냅니다.
비밀값은 코드에 넣지 않습니다.

Gmail을 쓸 경우:

1. Google 계정 → 보안 → 2단계 인증 켜기
2. Google 계정 → 보안 → 앱 비밀번호에서 앱 비밀번호 발급
3. 아래 변수에 입력 (계정 비밀번호가 아니라 앱 비밀번호)

| 변수 | 설명 |
| --- | --- |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | 보내는 Gmail 주소 |
| `SMTP_PASS` | 발급받은 앱 비밀번호 |
| `CONTACT_TO` | 문의가 도착할 이메일 |
| `NEXT_PUBLIC_SITE_URL` | `https://kyungdae-kdt.vercel.app` |

환경 변수가 없으면 폼은 "메일 서버가 아직 설정되지 않았습니다" 오류를
명확히 보여줍니다. 설정 후 폼으로 테스트 메일을 보내 수신을 확인하세요.

## 배포 (Vercel)

GitHub `ericbyun7/kyungdae-kdt` main에 푸시하면 자동 배포됩니다.
환경 변수를 새로 넣은 뒤에는 Vercel에서 재배포(Redeploy)해야 적용됩니다.

## 남은 일

- [ ] Supabase 프로젝트 생성 + 위 SQL 실행 + 환경 변수 3개 설정 + 재배포
- [ ] 다른 브라우저에서 관리자 수정 반영 확인
- [ ] Gmail 앱 비밀번호 발급 + SMTP 환경 변수 + 문의 메일 수신 테스트
- [ ] Google Search Console · 네이버 서치어드바이저 등록, sitemap 제출
- [ ] 블로그·채널 실제 주소가 생기면 `components/HomeClient.tsx`의
      ECOSYSTEM href를 채워 "준비 중" 해제
- [ ] 크래시테스트 정식 엔진 연결 (지금은 규칙 기반 샘플 체험으로 표시)
