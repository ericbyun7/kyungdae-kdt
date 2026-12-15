# 랜딩페이지 · 변변도혜 AI 웹 서비스 개발자

웹 서비스 포트폴리오 과제 1번(랜딩페이지) 제출용 Next.js 앱입니다.
자기소개 랜딩에 대표 프로젝트 스킬자판기 · AI 크래시테스트를 전시하고,
미니 크래시테스트 체험을 바로 눌러볼 수 있게 했습니다.

- 메인 SEO 키워드: **AI 웹 서비스 개발자**
- 섹션 순서: Hero → Live Demo(크래시테스트 미니) → About → 대표 프로젝트(문제-설계-구현-검증) → 블로그·채널 구조 → 기술과 적용 이유 → FAQ → Contact

## 실행

```bash
npm install
cp .env.example .env.local   # 값 채우기
npm run dev                  # http://localhost:3000
npm run build                # 배포 전 확인
```

## 관리자 페이지 (/admin)

헤드라인, 소개, 대표 프로젝트 설명, 프로젝트 목록을 고칠 수 있습니다.
지금은 브라우저 localStorage에 저장됩니다. 저장 구조는 `lib/content.ts`의
`loadContent` / `saveContent` 한곳으로 모아 두었으니, Supabase로 교체할 때
이 두 함수만 바꾸면 화면 코드는 그대로입니다.

주의: 아직 관리자 인증이 없습니다. 실제 서비스로 열기 전에 Supabase Auth 등으로
로그인을 붙이고, robots.txt에서 /admin을 막아 둔 상태입니다.

## Contact me (Nodemailer)

`app/api/contact/route.ts`가 환경 변수로 SMTP에 접속해 메일을 보냅니다.
비밀값은 코드에 넣지 않습니다.

| 변수 | 설명 |
| --- | --- |
| SMTP_HOST | 예: smtp.gmail.com |
| SMTP_PORT | 465(SSL) 또는 587 |
| SMTP_USER | 보내는 계정 |
| SMTP_PASS | 앱 비밀번호 (계정 비밀번호 아님) |
| CONTACT_TO | 문의가 도착할 이메일 |
| NEXT_PUBLIC_SITE_URL | 배포 후 실제 주소 (sitemap·OG용) |

환경 변수가 없으면 폼은 "메일 서버가 아직 설정되지 않았습니다" 오류를
명확히 보여줍니다.

## 배포 (Vercel)

1. 이 폴더를 GitHub 저장소에 올립니다.
2. Vercel에서 저장소를 Import 합니다. 프레임워크는 Next.js 자동 인식.
3. Vercel 프로젝트 Settings → Environment Variables에 위 변수들을 넣습니다.
4. 배포 후 받은 주소를 `NEXT_PUBLIC_SITE_URL`에 넣고 다시 배포합니다.
5. Google Search Console과 네이버 서치어드바이저에 사이트를 등록하고
   `https://<주소>/sitemap.xml`을 제출합니다.

## 남은 일

- [ ] Supabase로 관리자 저장 교체 + 관리자 로그인
- [ ] 실제 SMTP 계정 연결 후 문의 메일 수신 테스트
- [ ] 도메인 연결, NEXT_PUBLIC_SITE_URL 확정
- [ ] Search Console · 네이버 서치어드바이저 등록
- [ ] 소개 문구를 실제 이력으로 교체 (/admin에서 수정, [수정 가능] 표시 부분)
- [ ] 크래시테스트 정식 엔진 연결 (지금 데모는 규칙 기반 축소판으로 표시됨)
