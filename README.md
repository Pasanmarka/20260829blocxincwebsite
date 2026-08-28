# 주식회사 브록스(BLOCX INC.) 국문 기업 홈페이지

경기도 김포 소재 공기순환기·전열교환기 제조기업 "주식회사 브록스"의 정적 기업 홈페이지입니다.
순수 HTML/CSS/바닐라 JS로 구현되었으며, 한국어/영어/중국어(간체)/일본어 4개 국어 전환을 지원합니다.

- 배포: Cloudflare Pages — https://20260829blocxincwebsite.pages.dev
- 저장소: GitHub `20260829blocxincwebsite`

## 로컬 실행

내부 링크가 루트 절대 경로(`/assets/...`)를 사용하므로 **정적 서버로 실행**해야 합니다 (file:// 직접 열기 불가).

```bash
# 둘 중 편한 것
npx serve .
python -m http.server 8000
```

## 배포

```bash
# Cloudflare Pages (wrangler) — 커밋된(HEAD) 파일만 담은 새 디렉터리에서 배포
# 주의 1: 작업 디렉터리를 직접 배포하면 .gstack/ 등 로컬 도구 파일까지 업로드됨
# 주의 2: 아래 명령은 Git Bash 기준 (PowerShell에서 /tmp는 다른 경로로 풀림)
rm -rf /tmp/deploy-dist && mkdir -p /tmp/deploy-dist
git archive HEAD | tar -x -C /tmp/deploy-dist          # HEAD 기준 — 스테이징/삭제 파일 잔재 없음
rm -f /tmp/deploy-dist/.gitignore /tmp/deploy-dist/README.md \
      /tmp/deploy-dist/assets/video/README.txt /tmp/deploy-dist/assets/docs/README.txt   # 내부 문서 비공개
wrangler pages deploy /tmp/deploy-dist --project-name=20260829blocxincwebsite --branch main
```

GitHub에 push한 뒤 Cloudflare Pages 대시보드에서 Git 연동을 걸어두면 push마다 자동 배포됩니다(빌드 명령 없음, 출력 디렉터리 `/`).

## 구조

```
index.html            메인 (스크롤 없는 풀스크린 배경 비디오)
privacy.html          개인정보처리방침
/company/             회사소개 (인사말·개요·연혁·인증·오시는길)
/products/            제품소개 (전열교환기·공기순환기·환기시스템)
/cases/               기술소개·시공/납품사례
/library/             카탈로그·시방서 다운로드
/support/             견적문의·A/S문의·FAQ
/notice/              공지사항
/assets/css/style.css 디자인 시스템 (CSS 변수)
/assets/js/main.js    공통 컴포넌트(GNB/LNB/푸터) 주입 + 4개 국어 i18n 엔진
```

### 다국어(i18n) 구조

- 공통 UI(메뉴/푸터/폼 메시지): `main.js`의 `SITE_MAP`/`COMMON` 사전
- 페이지 본문: 각 페이지 하단 `<script type="application/json" id="page-i18n">`의 en/zh/ja 사전 + 요소의 `data-i18n="키"` 매칭 (한국어는 DOM 원문)
- 선택 언어는 `localStorage`에 저장. 우측 상단 국기 드롭다운으로 전환
- SEO 참고: 크롤러에는 한국어 원문이 노출됩니다(클라이언트 사이드 번역). 다국어 SEO가 필요해지면 언어별 정적 페이지 분리를 별도 계약으로 검토하세요.

## ⚠️ 배포 전 필수: 미확인 플레이스홀더 목록

아래 항목은 공개 웹에서 검증 불가하여 전부 `[ ]` 플레이스홀더 처리되어 있습니다.
**킥오프에서 실데이터 확보 후 교체하기 전까지 정식 오픈하면 안 됩니다.**

| 항목 | 위치 | 비고 |
|------|------|------|
| 상호 영문표기 | 전체 (현재 BLOCX INC. 추정) | 법인등기 확인 |
| 대표자명 | 푸터(main.js), 회사개요, CEO 인사말 | |
| 상세주소 | 푸터(main.js), 회사개요, 오시는길 | **임시: 김포시청 주소(사우중로 1)로 게시 중(2026-08-29 지시)** — 실제 사업장 주소 확정 시 교체(지도 이미지 포함) |
| 사업자등록번호 | 푸터(main.js) | 홈택스 상태조회로 확인 |
| 대표전화 031-804-9385 | 푸터, 회사개요, 오시는길, A/S | 공고상 추정치 — 확인 필요 |
| 팩스번호 | 푸터(main.js), 오시는길 | |
| 설립일·연혁 | 회사개요, 연혁 | **임시: 2022.01 개업 기준 가상 연혁 게시 중(2026-08-29 지시)** — 실제 연혁 확보 시 교체 |
| 인증(KS/CA/ISO/특허 등) | 인증현황 | **원본 확인 전 절대 기재 금지** |
| 제품 라인업·스펙 수치 | 제품소개 3페이지 | **임시: 가상 모델명(BLO-100~300, BLO-001~003) 게시 중** — 풍량/효율 등 수치는 여전히 [ ] 미기재 |
| 납품실적·현장명 | 시공/납품사례 | **임시: 가상 사례 6건(지역·모델·연월) 게시 중(2026-08-29 지시)** — 실제 실적 확보 시 교체 |
| 견적서 단가 | assets/js/quote.js ITEMS | 단가 확정 시 price 값만 입력하면 견적 PDF에 금액·합계 자동 반영(현재 "별도 협의") |
| 카탈로그/시방서 PDF | /assets/docs/ | 파일 배치 후 링크 교체 |
| 메인 배경 영상 | /assets/video/ (README.txt 참고) | 미배치 시 poster 이미지 폴백 |
| 로고 원본·CI 컬러 | /assets/img/logo.svg, style.css `:root` | |
| 대표 프로필 사진 | /assets/img/ceo-portrait.jpg | 현재 실루엣 플레이스홀더 — 실제 대표 사진(640x800 세로형)으로 파일만 교체. 실존 인물 스톡사진 사용은 초상권·오인 표시 위험이 있어 비권장 |
| 회사 슬로건 | index.html 히어로 카피 | 현재 제안 카피 |
| 폼 엔드포인트 | 견적/A-S 폼 action | Formspree/Netlify Forms 등 결정 |
| 개인정보 보유기간·보호책임자·시행일 | privacy.html | |

## 법무 체크리스트

1. 푸터: 현재 확인된 정보(상호·소재지·전화·이메일)만 표기 중. **킥오프에서 대표자·사업자등록번호·상세주소·팩스 확보 즉시 푸터에 추가**(전자상거래법 제10조 원칙 — main.js renderFooter 주석 참조)
2. 개인정보처리방침 별도 페이지 + 푸터 볼드 링크 ✔
3. 문의폼: 수집항목·목적·보유기간·동의거부권 4요소 필수 동의 체크박스 (개인정보보호법 제15조·제22조) ✔
4. 통신판매업 신고번호: 판매·결제 기능 없는 소개형 사이트로 현재 생략 — 최종 콘텐츠 확정 후 재검토
