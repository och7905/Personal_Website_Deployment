# 🎓 오창현 포트폴리오 웹사이트 (Changhyeon Oh — Academic & Engineering Portfolio)

React 18, TypeScript, Tailwind CSS, Lucide React, Vite 6를 기반으로 제작된 **AI & 백엔드 개발자 / 학부 연구생용 다국어 포트폴리오 및 아카이브 웹사이트**입니다.

<img width="480" alt="Changhyeon Oh Portfolio" src="docs/04_browser_portfolio_cv_animated.gif" />

- **배포 사이트**: https://och7905.github.io/Personal_Website_Deployment/
- **GitHub 프로필**: https://github.com/och7905

한국어(`KO`), 일본어(`JA`), 영어(`EN`) 3개 국어 실시간 전환, 표준 A4 **CV PDF 인쇄/다운로드(`PrintableCV`)**, GitHub README·PDF·이미지·Google Drive 폴더를 페이지 이탈 없이 여는 **인페이지 통합 뷰어 모달**, 그리고 프로젝트별 **회고 토글(`배경 / 역할 / 해결 / 결과 / 회고`)**과 **카테고리 필터**를 지원합니다.

---

## 📑 목차
1. [주요 기능 및 특징](#-주요-기능-및-특징)
2. [프로젝트 구조](#-프로젝트-구조)
3. [시작하기 (설치·실행·빌드)](#-시작하기-설치실행빌드)
4. [GitHub Pages 자동 배포 및 환경변수](#-github-pages-자동-배포-및-환경변수)
5. [데이터 커스터마이징 가이드](#-데이터-커스터마이징-가이드)
6. [핵심 기술 및 아키텍처](#-핵심-기술-및-아키텍처)
7. [자주 묻는 질문 (FAQ)](#-자주-묻는-질문-faq)

---

## ✨ 주요 기능 및 특징

### 1. 🌐 실시간 3개 국어 전환 (`KO` / `JA` / `EN`)
- 사이드바 `[ KO ] [ JA ] [ EN ]` 스위처로 새로고침 없이 즉시 전환됩니다.
- 프로필, 자기소개, 학력, 활동·경력, 프로젝트, 장학·연수, 대회 수상, 기술 스택, 회고 토글, 모달 안내 문구까지 3개 국어로 대응합니다.
- 선택한 언어는 `localStorage`(`academic-portfolio-lang`)에 저장됩니다.

### 2. 📄 인페이지 통합 뷰어 모달 (`ViewerModal` & `DriveFolderBrowser`)
외부 링크를 누를 때 새 탭으로 바로 튕기지 않고 현재 페이지 안에서 바로 열람할 수 있습니다.
- **GitHub README 뷰어**: `main` → `master` → GitHub API `default_branch` 순으로 README를 실시간 로드하고 메모리 캐싱합니다.
  - `marked` + `DOMPurify` 안전 렌더링
  - 상대 경로 이미지·링크를 `raw.githubusercontent.com` / `github.com/.../blob/...` 경로로 자동 치환
  - GitHub 콜아웃(`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`) 스타일 지원
  - CJK 조사·괄호·인라인 코드와 인접한 `**볼드**` 선처리(`fixCjkBoldMarkdown`) 및 인라인 LaTeX(`$...$`) 가독성 변환
- **Google Drive 폴더 브라우저**: `VITE_GOOGLE_DRIVE_API_KEY`가 설정된 환경에서 Drive API v3로 공개 폴더 탐색(브레드크럼·하위 폴더·4:3 이미지 썸네일·원본 확대·이전/다음 키보드 탐색·문서/PDF/영상 미리보기)을 제공합니다. 키가 없는 경우 `embeddedfolderview` 폴백 안내를 표시합니다.
- **PDF 뷰어**: 상단 안내 바(`break-keep`)와 `새 탭에서 열기` 폴백 버튼 제공.
- **이미지 라이트박스 & 외부 기사 뷰어**: 확대 보기 및 외부 보안 정책 차단 시 `원문 열기` 폴백 지원.
- **모바일 뷰포트 대응**: CSS `100dvh` / `env(safe-area-inset-*)` 폴백, `min-h-0` 스크롤 격리, `window.visualViewport` 동기화(`scale <= 1.01`)로 iOS Chrome/Safari 주소창·하단 툴바 사이에서도 헤더·푸터가 잘리지 않도록 처리했습니다.
- **스크롤 체이닝 방지**: 모달 열림 중 `html`/`body` 스크롤 잠금 및 `overscroll-contain` 적용, `ESC` 키 및 바깥 영역 클릭으로 닫기.

### 3. 🗂️ `04. Projects` 카테고리 필터 & `상세 회고` 토글
- 카테고리 필터 탭: **`전체` / `AI·연구` / `웹·서비스` / `도구·실험`** (각 탭에 항목 수 표시)
- `전체` 탭 기본 상태에서는 대표 프로젝트 4개(`Vision-UP`, `MyTimePyo`, `gridguard-hvac`, `edge-track-blackjack`)만 먼저 노출하고 `더보기`로 나머지 항목을 펼칩니다. 특정 카테고리 탭 선택 시 해당 분류 전체가 바로 표시됩니다.
- 핵심 경험·프로젝트·수상 24개 항목에 `배경 / 역할 / 해결 / 결과 / 회고` 5단 선택형 토글을 제공해(원본 인덱스 기준 상태 유지), 스캔성은 살리면서 필요한 근거는 바로 펼쳐볼 수 있습니다.

### 4. 📄 실시간 데이터 연동 A4 CV PDF 인쇄 (`PrintableCV`)
- 사이드바의 **[CV]** 버튼 클릭 시 브라우저 인쇄 대화상자(`window.print()`)가 열립니다.
- `portfolioDataByLang`의 최신 데이터가 그대로 반영되며, 웹 전용 UI는 `print:hidden`으로 숨겨져 흑백·고대비 A4 학술 CV만 깔끔하게 출력됩니다.

### 5. 🧭 동적 섹션 구성 & 스크롤 스파이
현재 표시되는 섹션은 **`01` ~ `07`**입니다 (`Publications`는 항목이 있을 때만 조건부 노출되며, 비어 있을 때는 번호가 자동 당겨집니다).
- `01. About Me` (`User`): 외부 검증 가능한 `AIONE 연구실 ↗`만 링크 배지로 유지하고, `FastAPI 기반 백엔드 API`·`멀티모달 생성 모델`은 클릭되지 않는 `<strong>` 강조로 표시
- `02. Education` (`GraduationCap`): `2022 – 2028.02` (`2028년 2월 졸업 예정 · 병역 필`)
- `03. Experience` (`Briefcase`): 유형 + 날짜 2단 좌측 컬럼, `더보기` 아코디언
- `04. Projects` (`FolderGit2`): 카테고리 필터, `더보기` 아코디언, GitHub README 뷰어 연동
- `05. Scholarships` (`Award`) *(데이터 키: `honors`)*
- `06. Competitions` (`Trophy`): 주요 수상 상장·사진·`학과 수상 게시글`·언론 기사(한국대학신문·뉴시스·네이버 뉴스/뉴스1) 연동, `팀 M.T 머시닝` 소속 명시, IoT 참가 이력 통합 표시
- `07. Technical Skills` (`Code2`): 실제 프로젝트에 적용한 기술 스택 위주 구성

### 6. 📱 모바일 상단 고정 헤더 바 & 다크 모드 우선
- `lg` 미만 화면에서는 본문·배지와 겹치지 않는 상단 고정 헤더 바(`h-14`)와 슬라이드 내비게이션 드로어를 제공합니다.
- 첫 방문 시 다크 모드로 렌더링(`darkMode: "class"`)하며, 설정값은 `localStorage`(`academic-portfolio-theme`)에 보존됩니다.

### 7. 📊 Supabase 실시간 방문자 카운터, GA4 & SEO
- `@supabase/supabase-js`로 `site_visitors` 테이블(`id = 'total'`, `id = 'YYYY-MM-DD'`)에 당일/누적 방문자 수를 저장하고 Realtime(`postgres_changes`)으로 동기화합니다.
- `localStorage`(`portfolio_last_visit_date`)를 확인해 당일 첫 방문 시에만 `+1` `upsert`를 수행하고(보조 플래그 `sessionStorage.visited_session` 기록), 이후에는 조회만 수행합니다.
- **검색엔진 최적화(SEO)** (`index.html`, `public/robots.txt`, `public/sitemap.xml`):
  - Google Analytics 4(`G-3TMQEBP4XV`), `naver-site-verification`, `pofol-verify`, Canonical URL, Open Graph/Twitter Card, 상대 경로 SVG 파비콘(`public/favicon.svg`) 적용
  - `Person` JSON-LD 구조화 데이터: `affiliation`(대전대학교), `memberOf`(`AIONE Lab`, `M.T 머시닝`), `knowsAbout`, `sameAs`(GitHub·ORCID·네이버 블로그·`AIONE_LAB`), `award`(4건), `subjectOf`(학과 수상 게시글 3건 + 주요 언론 기사 4건)
  - JavaScript 미실행 크롤러용 `<noscript>` 핵심 수상·학과 게시글·언론 기사·ORCID 요약 제공
  - Google Search Console(색인 생성 요청·`sitemap.xml` 재제출) 및 네이버 서치어드바이저(웹 페이지 수집·`Personal_Website_Deployment/sitemap.xml` 제출) 등록 완료 (`lastmod: 2026-12-30`)

---

## 📁 프로젝트 구조

```text
Personal_Website_Deployment/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Pages 자동 빌드·배포 워크플로우
├── docs/
│   └── 04_browser_portfolio_cv_animated.gif
├── public/
│   ├── docs/                       # YYYY-MM_kebab-case 통일 PDF 증빙
│   │   ├── 2026-03_sw-supporters-appointment.pdf
│   │   ├── 2026-06_coss-coweek-academy-cert.pdf
│   │   ├── 2026-10_social-venture-hackathon-grandprize-cert.pdf
│   │   └── 2026-11_dsc-ai-challenge-excellence-cert.pdf
│   ├── images/                     # YYYY-MM_kebab-case 통일 이미지 증빙
│   │   ├── 2026-10_social-venture-hackathon-group.jpg
│   │   ├── 2026-10_social-venture-hackathon-panel.jpg
│   │   └── 2026-12_vision-up-award-table.png
│   ├── favicon.svg                 # 벡터 파비콘
│   ├── profile.jpg                 # 메인 프로필 사진
│   ├── robots.txt                  # 크롤러 수집 가이드
│   └── sitemap.xml                 # 사이트맵 (lastmod: 2026-12-30)
├── src/
│   ├── App.tsx                     # 메인 컴포넌트, 다국어 데이터, 뷰어 모달, CV 인쇄
│   ├── index.css                   # Tailwind 스타일, 뷰어 모달 dvh/README 마크다운 스타일
│   └── main.tsx                    # React 루트 렌더러
├── _archive/                       # 원본 보관 폴더 (.gitignore 제외, 배포 안 됨)
├── index.html                      # GA4, SEO 메타, JSON-LD, 파비콘, Vite 엔트리
├── tailwind.config.js              # darkMode: "class" 설정
├── vite.config.ts                  # Vite 설정 (base: './')
├── package.json                    # 종속성 및 스크립트
├── .env.example                    # 환경변수 템플릿
├── .gitignore                      # .env, node_modules, dist, _archive 제외
├── CONTEXT.md                      # 설계 맥락 및 히스토리 문서
├── PRODUCT.md                      # 제품/디자인 기준 문서
├── LICENSE                         # 저작권 및 라이선스 (All Rights Reserved)
└── README.md                       # 프로젝트 안내서
```

> [!NOTE]
> 본 프로젝트는 **Vite 단일 진입점 구조**(`index.html` → `src/main.tsx` → `src/App.tsx`)로 관리됩니다.

---

## 🚀 시작하기 (설치·실행·빌드)

### 사전 요구사항
- Node.js 18.0 이상 (GitHub Actions는 Node.js 20 사용)
- npm

### 명령어
```bash
# 종속성 설치
npm install

# 로컬 개발 서버 실행 (기본 http://localhost:5173)
npm run dev

# 프로덕션 빌드 (dist/ 생성)
npm run build

# 빌드 결과 로컬 미리보기 (기본 http://localhost:4173)
npm run preview
```

> [!TIP]
> `dist/index.html`을 파일 탐색기에서 직접 더블클릭(`file://`)하면 브라우저 보안 정책(CORS/ES 모듈) 때문에 정상 동작하지 않습니다. 반드시 `npm run preview`로 로컬 서버를 띄워 확인하세요.

---

## 🌐 GitHub Pages 자동 배포 및 환경변수

`.github/workflows/deploy.yml`을 통해 `main` 브랜치 푸시 시 자동 빌드·배포됩니다.

### GitHub 저장소 설정 (최초 1회)
1. **Settings → Pages → Build and deployment → Source**: `GitHub Actions` 선택
2. **Settings → Secrets and variables → Actions → Variables**에 아래 3개 변수 등록:
   - `VITE_SUPABASE_URL`: Supabase 프로젝트 URL
   - `VITE_SUPABASE_ANON_KEY`: Supabase anon 공개 키
   - `VITE_GOOGLE_DRIVE_API_KEY`: Google Drive API v3 읽기 전용 키 *(HTTP 리퍼러 및 API 제한 권장, 선택 사항)*

로컬에서 환경변수를 테스트하려면 [`.env.example`](./.env.example)을 `.env`로 복사해 값을 채워 사용합니다 (`.env`는 `.gitignore`에 포함되어 커밋되지 않습니다).

---

## 📝 데이터 커스터마이징 가이드

모든 포트폴리오 콘텐츠와 링크는 [`src/App.tsx`](./src/App.tsx)의 `portfolioDataByLang` (`ko` / `ja` / `en`)에서 통합 관리됩니다.

### 1. 인적 사항 (`personal`)
```typescript
personal: {
  name: "오창현",
  nameSub: "Changhyeon Oh",
  title: "학부 연구생 / AI & 백엔드 개발자",
  department: "컴퓨터공학과",
  affiliation: "대전대학교",
  lab: "AIONE 연구실 (AIONE Lab)",
  location: "대한민국 대전",
  email: "och7905@naver.com",
  profileImage: "./profile.jpg",
  cvUrl: "#",
}
```

### 2. 자기소개 (`about`)
`highlights` 항목에 `url`이 있으면 클릭 가능한 외부 링크 배지로, `url`을 생략하면 단순 굵은 글씨(`<strong>`) 강조로 렌더링됩니다.
```typescript
about: {
  sectionTitle: "01. About Me",
  introParagraphs: [ "..." ],
  highlights: [
    { keyword: "AIONE 연구실", url: "https://sites.google.com/view/aionelab/education?authuser=0" },
    { keyword: "FastAPI 기반 백엔드 API" },
    { keyword: "멀티모달 생성 모델" },
  ],
}
```

### 3. 정적 증빙 파일 규칙
- PDF 문서: `public/docs/YYYY-MM_kebab-case.pdf`
- 이미지 자료: `public/images/YYYY-MM_kebab-case.(jpg|png|webp)`
- 원본(모자이크/블러 처리 전 파일 등)은 배포 대상이 아닌 `_archive/`에 보관합니다.
- 상대 경로는 `getAssetUrl` 헬퍼를 통해 `import.meta.env.BASE_URL` 기준으로 변환되어 GitHub Pages 서브패스에서도 깨지지 않습니다.

---

## 🛠️ 핵심 기술 및 아키텍처

| 분류 | 기술 스택 | 적용 목적 |
| :--- | :--- | :--- |
| **Framework** | React 18, TypeScript | 컴포넌트 구성 및 정적 타입 관리 |
| **Styling** | Tailwind CSS | 다크 모드(`darkMode: "class"`), 반응형 레이아웃, 인쇄 스타일 |
| **Icons** | Lucide React | UI·섹션·모달 아이콘 |
| **Markdown / Security** | `marked`, `DOMPurify` | GitHub README 실시간 렌더링 및 XSS 정화 |
| **External Media** | Google Drive API v3 | 공개 폴더 탐색, 이미지 썸네일 및 인페이지 미리보기 |
| **Database & Realtime** | Supabase (`@supabase/supabase-js`) | `site_visitors` 기반 실시간 방문자 집계 |
| **Analytics / SEO** | GA4 (`gtag.js`), JSON-LD | 트래픽 분석 및 검색 엔진 구조화 메타데이터 |
| **Build / CI·CD** | Vite 6, GitHub Actions | `base: './'` 번들링 및 GitHub Pages 자동 배포 |

---

## 💡 자주 묻는 질문 (FAQ)

### Q1. `dist/index.html`을 직접 열면 화면이 안 나와요.
ES 모듈과 fetch(README, 로컬 에셋)가 `file://` 프로토콜에서 차단되기 때문입니다. `npm run preview` 또는 `npm run dev`로 실행해 확인하세요.

### Q2. `VITE_GOOGLE_DRIVE_API_KEY`가 없으면 어떻게 되나요?
오류 없이 동작하며, Google Drive 폴더 링크는 기존 `embeddedfolderview` 임베드 목록 폴백으로 열립니다.

### Q3. `Publications` 섹션이 보이지 않아요.
현재 `publications.items` 배열이 비어 있어 빈 섹션이 노출되지 않도록 조건부로 숨겨져 있습니다. 논문을 추가하면 자동으로 섹션과 내비게이션 항목이 표시됩니다.

### Q4. 방문자 수는 새로고침할 때마다 올라가나요?
아니요. `localStorage`의 `portfolio_last_visit_date`를 확인해 당일 첫 방문일 때만 `+1` `upsert`를 수행하고, 같은 날 재방문이나 새로고침 시에는 DB 조회만 합니다.

---

## 📄 라이선스

© 2026 Changhyeon Oh. All rights reserved.

본 프로젝트의 소스 코드, 디자인 및 콘텐츠에 대한 모든 권리는 저작권자에게 있으며, 사전 서면 허가 없이 무단 복제, 수정 및 재배포할 수 없습니다. 자세한 내용은 [LICENSE](./LICENSE) 파일을 참고해 주세요.
