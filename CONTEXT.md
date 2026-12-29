# 📋 Academic Portfolio Project Context & Handover (CONTEXT.md)

> **문서 상태**: 검증 완료 및 최신화됨 (Verified & Current)  
> **최종 갱신일**: 2026-11-28  
> **연계 문서**: [`PRODUCT.md`](file:///c:/Users/사용자/Desktop/개인%20홈페이지/Personal_Website_Deployment/PRODUCT.md) (제품 진실 및 품질 감사 표준)

이 문서는 **오창현(Changhyeon Oh)의 학술·엔지니어링 개인 포트폴리오 웹사이트** 프로젝트의 모든 설계 맥락, 구현 상세, 디자인 규칙, 최신 수상 실적 및 아키텍처 결정을 기록한 **마스터 인수인계(Handover / Master Context) 문서**입니다.  
다른 컴퓨터 환경이나 새로운 AI 대화 세션에서 본 프로젝트를 이어받아 개발할 때, 이 문서를 참조하면 100% 동일한 맥락과 톤앤매너를 유지하며 작업을 즉시 진행할 수 있습니다.

---

## 1. 프로젝트 개요 (Project Overview)

- **프로젝트 명**: 학술 연구원 & 백엔드/AI 엔지니어 개인 포트폴리오 웹사이트 (`my-portfolio`)
- **소유자**: 오창현 (Changhyeon Oh)
  - 소속: 대전대학교 컴퓨터공학과 학부 재학 / AIONE 연구실 (학생 랩장 3기 & 학부 연구생)
  - 전문 분야: 백엔드 시스템 엔지니어링, 멀티모달 생성 모델, 대용량 데이터 파이프라인
  - 이메일: `och7905@naver.com`
  - 배포 URL: `https://och7905.github.io/Personal_Website_Deployment/`
- **핵심 기술 스택**:
  - **Core**: React 18, TypeScript 5
  - **Build & Dev**: Vite 6 (`base: './'`)
  - **Styling**: Tailwind CSS 3 (`darkMode: "class"`), PostCSS, Autoprefixer
  - **Icons**: Lucide React (`User`, `GraduationCap`, `Briefcase`, `BookOpen`, `Award`, `Trophy`, `Code2`, `Users`, `Menu`, `X`, `FileText`, `Mail`, `ExternalLink`, `Maximize2`, `ChevronRight`, `Sparkles` 등)
  - **Database & Realtime**: Supabase (`@supabase/supabase-js`, PostgreSQL `site_visitors` 테이블 & Realtime WebSocket)
  - **Analytics**: Google Analytics 4 (GA4 `G-3TMQEBP4XV`), Supabase DB 기반 실시간 Today/Total 카운터
  - **Storage**: 브라우저 표준 `localStorage` (다크모드/언어 설정/일일 방문 기록) & `sessionStorage` (방문자 세션 중복 방지)
  - **CI / CD**: GitHub Actions (`.github/workflows/deploy.yml` -> GitHub Pages 자동 배포, Repository Variables 연동)
- **버전 관리 및 워크플로우**:
  - 도구: Git & GitHub Desktop
  - **`main` 브랜치**: 배포(Production)용 브랜치 (푸시 시 GitHub Actions 트리거)
  - **`test` 브랜치**: 신규 UI/기능 실험 및 작업 검증용 브랜치

---

## 2. 핵심 아키텍처 및 디자인 시스템 규칙 (Architecture & Design Rules)

### 2.1 다크 모드 퍼스트 (Dark Mode First)
- **초기 로딩 원칙**: 사용자의 OS 설정과 무관하게 첫 방문 시 항상 **다크 모드**가 우선 적용됩니다.
- **FOUC(화면 깜빡임) 방지**: `index.html` 내 인라인 자바스크립트가 React 하이드레이션 이전에 `localStorage`(`academic-portfolio-theme`)를 조회하거나 기본값으로 `<html>` 태그에 `dark` 클래스를 즉각 주입합니다.
- **테마 토글**: 사이드바 하단 및 모바일 드로어 내부 버튼을 통해 다크 모드 ↔ 라이트 모드를 자유롭게 전환할 수 있으며 상태는 영구 보존됩니다.

### 2.2 섹션 헤더 강제 로즈 포인트 스타일 & 통일된 아이콘
- **대상**: `01. About Me`, `02. Education`, `03. Experience`, `04. Publications`, `05. Scholarships`, `06. Competitions`, `07. Technical Skills` (7개 섹션 전체)
- **강제 적용 규칙**: 상위 컨테이너의 텍스트 색상 및 CSS 우선순위 간섭을 원천 차단하기 위해 Tailwind의 `!`(CSS `!important`) 접두사를 필수로 사용합니다:
  ```tsx
  <h2 className="text-xs !text-rose-500 dark:!text-rose-500 font-extrabold tracking-widest uppercase mb-4 flex items-center gap-2">
  ```
  *(07. Technical Skills는 하단 여백 `mb-6` 적용)*
- **아이콘 통일**: 모든 7개 섹션 타이틀 앞에 동일한 규격(`w-3.5 h-3.5`)의 Lucide 벡터 아이콘을 배치:
  - `01. About Me`: `<User />`
  - `02. Education`: `<GraduationCap />`
  - `03. Experience`: `<Briefcase />`
  - `04. Publications`: `<BookOpen />`
  - `05. Scholarships`: `<Award />`
  - `06. Competitions`: `<Trophy />`
  - `07. Technical Skills`: `<Code2 />`

### 2.3 템플릿 크레딧 영구 삭제 및 미니멀 푸터
- 과거 템플릿에 존재하던 `"학술 연구원 미니멀 테마 기반 제작"` 등 불필요한 크레딧 문구는 완전히 삭제되었습니다.
- 푸터는 불필요한 요소 없이 간결한 저작권 문구와 방문자 카운터 배지만 좌우(모바일은 상하) 배치합니다:
  ```tsx
  <footer className="pt-12 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-800 dark:text-zinc-400 flex flex-col sm:flex-row items-center justify-between gap-4">
    <p className="font-bold text-black dark:text-zinc-300">{data.ui.copyright}</p>
    <VisitorCounter />
  </footer>
  ```

### 2.4 Supabase DB 기반 실시간 방문자 카운터 (`VisitorCounter`)
- **설계 의도**: 외부 불안정 오픈 API 대신 공식 `@supabase/supabase-js` 클라이언트를 활용하여 클라우드 PostgreSQL 데이터베이스(`site_visitors` 테이블)와 연동. PC, 스마트폰 등 모든 기기 간 방문자 수(Today / Total)를 영구 보존하고 실시간 동기화합니다.
- **환경변수 분리 및 Vite 빌드 타임 정적 치환**:
  - `import.meta.env.VITE_SUPABASE_URL` 및 `import.meta.env.VITE_SUPABASE_ANON_KEY` 표준 구문을 사용하여 Vite 번들러가 빌드 타임에 안전하게 치환하도록 구성.
  - 소스 코드 내 하드코딩 키 0% 유지. 실제 키는 `.env`에서 관리하며 `.gitignore`로 원격 저장소 노출을 원천 방지.
  - GitHub Actions 빌드 시 저장소 환경변수(`${{ vars.VITE_SUPABASE_URL }}`, `${{ vars.VITE_SUPABASE_ANON_KEY }}`)를 통해 자동 주입.
  - 환경변수 미설정 시에도 사이트가 멈추거나 깨지지 않고 기본값 1을 유지하도록 null-safe 방어 로직 구현.
- **DB 테이블 스키마**:
  - 테이블명: `site_visitors`
  - 컬럼: `id` (text, PK), `count` (bigint)
    - `id = 'total'`: 전체 누적 방문자
    - `id = 'YYYY-MM-DD'`: 오늘 날짜 방문자 (예: `2026-10-27`)
- **동작 메커니즘 (당일 1회 집계 & 중복 증가 방지)**:
  - 당일 방문 판별 기준: `localStorage.getItem('portfolio_last_visit_date') === todayKey`
  - **오늘 처음 방문한 사용자일 경우**:
    - `site_visitors` 테이블에서 `['total', todayKey]` 행을 조회한 후 각각 +1 증가된 수치로 `upsert`.
    - `localStorage.setItem('portfolio_last_visit_date', todayKey)` 저장.
  - **오늘 이미 방문한 사용자일 경우 (동일 날짜 재방문 / 새로고침)**:
    - 카운트 증가 없이 `select` 조회만 수행하여 현재 화면에 최신 수치를 표시.
  - **기기간 실시간 동기화 (Supabase Realtime Channel)**:
    - `postgres_changes` 웹소켓 채널을 구독하여 다른 기기에서 방문 카운트가 올라갈 때 현재 화면에서도 새로고침 없이 즉각 실시간 업데이트.
- **UI 디자인**:
  - `lucide-react`의 `Users` 아이콘과 초록색 활성 펄스(Pulse) 점이 포함된 커스텀 배지 스타일:
    `[ 👥 🟢 Visitors · Today {todayCount} · Total {totalCount} ]`
  - 접근성 툴팁: `title="사이트 방문자 수 (Today / Total Views)"`

### 2.5 실시간 3개 국어 번역 스위처 (KO / JA / EN)
- 사이드바 상단의 `[ KO ] [ JA ] [ EN ]` 버튼 클릭 시 페이지 새로고침 없이 즉각 전체 텍스트 전환.
- 모든 다국어 데이터는 `src/App.tsx` 내의 `portfolioDataByLang` 객체(`ko`, `ja`, `en`)에 구조화되어 일원화 관리됨.
- 현재 선택된 언어는 `localStorage`(`academic-portfolio-lang`)에 보존되어 재방문 시 자동 복원.

### 2.6 A4 표준 학술 CV 인쇄/PDF 다운로드 (`PrintableCV`)
- 사이드바의 **[CV]** 버튼 또는 브라우저 인쇄(`Ctrl+P`, `window.print()`) 호출 시 동작.
- 웹 전용 UI(사이드바, 내비게이션, 모바일 드로어, 테마 토글, 푸터 등)는 `print:hidden` 처리되고, A4 규격 흑백/고대비 학술 표준 양식인 `<PrintableCV />` 컴포넌트만 깨끗하게 출력됩니다.
- `portfolioDataByLang`의 데이터가 갱신되면 별도 수정 없이 CV 출력물에도 실시간 자동 반영됩니다.
- 인쇄 시 전각 대시 대신 정규 괄호 및 간결한 문장부호를 사용하여 글자 뭉침 및 리버 현상을 방지합니다.

### 2.7 카드형 호버 인터랙션 및 외부 링크 시각화
- `Education`, `Experience`, `Scholarships`, `Competitions` 리스트 항목에 호버 시 부드러운 카드 강조 효과 적용:
  ```tsx
  className="group -mx-3.5 px-3.5 py-3 rounded-2xl transition-colors duration-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/70 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700/60 ..."
  ```
- `Experience` 소속 기관명 옆에 외부 링크(`ExternalLink`) 아이콘 배치 및 호버 시 대각선 이동 애니메이션(`group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5`) 적용.

### 2.8 서브패스 정적 리소스 경로 호환 (`getAssetUrl`)
- GitHub Pages 서브패스(예: `/Personal_Website_Deployment/`) 배포 시 절대 경로(`/profile.jpg`) 호출로 인한 404 이미지 깨짐을 방지하기 위해 `getAssetUrl` 헬퍼 함수를 사용하여 `import.meta.env.BASE_URL` 기반 상대 경로(`profileImage: "./profile.jpg"`)로 동적 해석 및 `onError` 2차 폴백을 적용했습니다.

### 2.9 모바일 반응형 햄버거 메뉴 (Navigation Drawer)
- 모바일(lg 미만) 환경에서 우측 상단 고정(`fixed top-4 right-4 z-50 lg:hidden`) 반투명 블러 토글 버튼(`Menu` ↔ `X`) 배치.
- 탭 시 반투명 딤(dim) 배경과 함께 우측에서 매끄럽게 슬라이드되는 목차 드로어(`isMobileNavOpen`) 구현.
- 7개 섹션 목차 실시간 스크롤 스파이 하이라이트(`aria-current="true"`), 부드러운 스크롤 이동 및 탭 즉시 자동 닫힘, 테마 토글/CV 바로가기, `Escape` 키 닫기 및 바디 스크롤 잠금(`document.body.style.overflow = "hidden"`) 적용.

### 2.10 경력 항목 정렬 및 일자 레이아웃 최적화 (`ExperienceItem`)
- `ExperienceItem` 인터페이스(`badges?: string[]`)를 통해 직무·보직 배지를 기존 랩 배지와 일관된 로즈 알약 배지(`bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20 font-mono text-[11px]`) 스타일로 다중 렌더링 지원.
- 날짜 표시 영역에 `sm:grid-cols-[180px_1fr]` 및 `break-keep tabular-nums`를 적용하여 `2026. 06. 29. – 07. 03.` 같은 긴 일자가 줄바꿈되어 깨지는 현상을 방어.
- 모든 경력 항목은 엄격한 최신 역연대순(**2026 -> 2024 -> 2023–2024 -> 2022**)으로 정렬:
  1. `2026 – 현재`: 일영 (GDGoC 대전대학교 챕터) - 멤버 / 개발자 (7기) [GDGoC]
  2. `2026 – 현재`: 공동 (CS 전공 역량 및 직무 스터디) - 스터디원 (1기) [CS 기초 스터디] [데이터 자격증]
  3. `2026`: 대전대학교 SW중심대학사업단 - 공식 학생 서포터즈 (2기) [SW 홍보] [콘텐츠 기획] (공식 링크 연동 ↗, 활동 자료 및 제작 콘텐츠 구글 드라이브 링크 버튼 연동)
  4. `2026`: 대전대학교 교수학습개발원 (CTL) - 피어 튜터 (전공기초 레벨업 튜터링 - 이산수학) [전공 멘토링] [이산수학] (공식 링크 연동 ↗)
  5. `2024 – 현재`: AIONE 연구실 - 학생 랩장 (3기) & 학부 연구생 [AIONE Lab] (공식 링크 연동 ↗)
  6. `2023 – 2024`: 병장 만기전역 (1291기) @ 대한민국 해병대 (ROKMC) [유격전 조교] [무선통신병] (공식 링크 연동 ↗)
  7. `2022`: 대전대학교 HRC 봉사단 - 봉사단원 [디지털 격차 해소] [사회공헌] (공식 링크 연동 ↗)
- 3개 국어(KO / JA / EN) 및 A4 학술 CV(`PrintableCV`)에 통일된 개발자 톤앤매너로 탑재되어 있습니다.

### 2.11 파비콘(Favicon) 및 웹 로그 분석(Google Analytics 4)
- **전용 벡터 파비콘 (`public/favicon.svg`)**:
  - 다크 배경(`#111215`)과 로즈 학사모 심볼(`#f43f5e`)을 조합한 고화질 SVG 파비콘 적용.
  - `index.html` 내 `<link rel="icon" type="image/svg+xml" href="./favicon.svg" />` 상대 경로를 지정하여, GitHub Pages 서브디렉터리 환경에서도 브라우저가 도메인 루트의 `/favicon.ico`를 잘못 찾아 404를 내는 현상을 완벽 차단.
- **Google Analytics 4 (GA4)**:
  - `index.html`의 `<head>` 태그 최상단에 공식 `gtag.js` (`G-3TMQEBP4XV`) 추적 스크립트가 연동되어 전 세계 방문자 트래픽 및 페이지뷰 분석 지원.

### 2.12 장학 내역 단독 섹션화 및 정제 (`05. Scholarships`)
- 기존 '05. Honors & Scholarships'에서 `06. Competitions`와 중복되던 대회 수상 3건을 완전 분리 및 삭제하여 **순수 장학금 수혜 내역 4건**만 엄선 유지:
  1. `2026`: **SW중심대학사업단 공식 서포터즈 장학금** (대전대학교 SW중심대학사업단)
  2. `2026`: **학습 피어 튜터링 우수 장학금** (대전대학교 교수학습개발원 CTL)
  3. `2024 – 2026`: **컴퓨터공학과 학과 경쟁력 강화 장학금 (다수 수혜)** (대전대학교 컴퓨터공학과)
  4. `2022 – 2026`: **국가장학금 및 교내 우수 성적 장학금** (한국장학재단 KOSAF / 대전대학교)
- **명칭 동기화**:
  - 섹션 제목: `05. Scholarships` (`ko`, `ja`, `en` 공통)
  - 좌측 내비게이션 라벨: `ko`: `"장학 내역"`, `ja`: `"奨学金"`, `en`: `"Scholarships"`
  - 인쇄용 CV 헤딩: `ko`: `"05. 장학 내역"`, `ja`: `"05. 奨学金"`, `en`: `"05. SCHOLARSHIPS"`

### 2.13 최신 대회 수상 실적 및 증빙 링크/미디어 모달 (`06. Competitions`)
- **최신순 정렬 원칙**: 2026년 11월 최신 수상 실적이 최상단에 오도록 엄격한 역연대순(Reverse Chronological Order)으로 3개 언어 동기화 완료:
  1. `2026. 11. 27.`: **2026 DSC 공유대학(대전형) AI 실전 프로젝트 챌린지 (우수상)** (DSC 공유대학 · 우송대학교 앵커사업단) [상장/기사 준비 칩]
  2. `2026. 11. 26.`: **2026학년도 초중고대 연합 창업경진대회 대학부 (최우수상 · 대전대학교 총장상)** (대전대학교 앵커사업단 · SW중심대학사업단) [상장/기사 준비 칩]
  3. `2026. 10. 30.`: **2026년 지역사회 문제해결 혁신적 소셜벤처 해커톤 대상 (GRAND PRIZE · 대상 1위)**  
     - 현장 사진 2매 원본 모달 뷰어 연동 (`2026-10_social-venture-hackathon-panel.jpg`, `2026-10_social-venture-hackathon-group.jpg`)
     - 4개 공인 링크 칩 연동: 뉴스1 보도기사 ↗, 한국대학신문 ↗, 충남일보 ↗, 공식 상장 사본 (PDF) ↗
  4. `2026`: **The 2nd COSS Intelligent IoT Hackathon (Participant)**
  5. `2026`: **2026 CO-SHOW IoT & AI Convergence University Challenge (Participant)**
  6. `2026`: **The 2nd IoT & AI Open Platform Challenge (Participant)**
  7. `2025`: **The 1st COSS Intelligent IoT Hackathon (Participant)**
- **카드 UI 일원화**: 특정 항목에 대한 과도한 네온/골드 글로우를 배제하고 절제된 카드형 호버 레이아웃으로 전체 항목의 스타일을 통일.
- **현장 사진 모달 인터랙션**:
  - 사진 썸네일에 `role="button"`, `tabIndex={0}`, `aria-label`, `onKeyDown(Enter/Space)` 부여로 마우스 없이 키보드만으로 모달 탐색 가능.
  - 확대 모달 오픈 시 `document.body.style.overflow = "hidden"` 주입 및 `Escape` 키 감지로 닫기 지원.

### 2.14 접근성, 안정성 및 품질 감사 표준 (Impeccable Harden & Hallmark Standards)
- **전이 속성 구체화 (Floor Gate 10a)**:
  - `transition-all`을 전면 퇴출하고 `transition-colors`, `transition-opacity`, `transition-transform` 등 실제 변경되는 속성만을 명시적으로 선언하여 예기치 않은 레이아웃 리플로우(Layout Reflow) 및 버벅임을 방지.
- **수평 스크롤 방어 (Floor Gate 34)**:
  - `index.css` 및 `index.html`에 `html, body { overflow-x: clip; }`를 적용하여 모바일 및 좁은 뷰포트에서 의도치 않은 가로 스크롤 버그를 원천 차단.
- **웹 접근성 표준화 (Floor Gates 27 & 33)**:
  - 외부 소셜 아이콘 및 장식용 인라인 SVG에 `aria-hidden="true"`를 부여하여 스크린 리더 소음 방지.
  - 목차 내비게이션 링크에 현재 스크롤 위치를 나타내는 `aria-current="true"`를 동적으로 부여.
  - 모바일 메뉴 버튼에 `aria-expanded`, `aria-controls`, `aria-label` 완비.
  - 언어 선택 및 테마 토글 버튼에 `aria-pressed`, `aria-label` 완비.
- **Hallmark 스탬프 및 정적 분석 (Gates 15, 20 & Sloplint)**:
  - 스타일시트 상단에 `/* Hallmark · academic-portfolio · modern-minimal · audited */` 공인 스탬프 표기.
  - 정적 품질 감사 스크립트(`sloplint.mjs`) 검사 결과: **0 FAIL** 무결점 통과.

---

## 3. 프로젝트 구조 및 파일 매핑 (Project Structure & File Mapping)

```text
개인홈페이지/
├── .github/
│   └── workflows/
│       └── deploy.yml            # GitHub Pages 자동 빌드 & 배포 워크플로우 (GitHub Actions)
├── public/
│   ├── favicon.svg               # 포트폴리오 테마 전용 벡터 파비콘
│   ├── profile.jpg               # 개인 프로필 사진 (정적 서빙)
│   ├── robots.txt                # 검색 엔진 로봇 수집 규칙 및 sitemap 위치 안내
│   └── sitemap.xml               # 검색 엔진 인덱싱용 사이트맵
├── src/
│   ├── assets/
│   │   └── profile.jpg           # 번들링 참조용 프로필 이미지
│   ├── App.tsx                   # 메인 포트폴리오 컴포넌트, 다국어 데이터, VisitorCounter, PrintableCV
│   ├── index.css                 # Tailwind CSS 글로벌 스타일 (src 내부 모듈용, overflow-x: clip 포함)
│   └── main.tsx                  # React 18 루트 렌더러
├── app/
│   └── page.tsx                  # Next.js App Router 호환용 (src/App.tsx와 100% 동기화)
├── App.tsx                       # 루트 호환용 (src/App.tsx와 100% 동기화)
├── page.tsx                      # 루트 호환용 (src/App.tsx와 100% 동기화)
├── index.html                    # FOUC 방지 스크립트, GA4, 메타태그, overflow-x: clip 스타일
├── index.css                     # Tailwind CSS 디렉티브 (@tailwind base, components, utilities)
├── tailwind.config.js            # darkMode: "class" 테마 설정
├── vite.config.ts                # Vite 설정 (base: './' 상대 경로 배포 대응)
├── package.json                  # 프로젝트 의존성 및 실행 스크립트 ("build": "vite build")
├── .gitignore                    # Git 버전 관리 제외 목록 (.env, node_modules, dist 등)
├── .env                          # Supabase 로컬 환경변수 (Git 제외 대상)
├── .env.example                  # 환경변수 템플릿 예시
├── PRODUCT.md                    # 제품 진실 및 Hallmark 품질 감사 기준서 (Product Truths & Audit)
├── CONTEXT.md                    # [본 문서] 프로젝트 마스터 인수인계 및 설계 맥락 문서
└── README.md                     # 프로젝트 사용자 및 배포 안내서
```

> [!IMPORTANT]
> **4대 진입점 파일 동기화 규칙**:
> 본 프로젝트는 Vite 및 Next.js 배포 환경 양쪽을 지원할 수 있도록 `src/App.tsx`, `page.tsx`, `App.tsx`, `app/page.tsx` 4개 파일의 내용이 **항상 100% 동일(동일한 SHA-256 해시)**해야 합니다. 코드를 수정할 경우 반드시 `src/App.tsx`를 수정한 후 나머지 3개 파일에 복사하여 덮어쓰기해야 합니다.

---

## 4. 향후 개발 시 주의점 및 AI 행동 지침 (AI Guidelines & Rules)

1. **외부 API 연동 지양 (클라이언트 안정성 우선)**:
   - 외부 무료/유료 서드파티 카운터 API, 미검증 API 등은 서버 장애, CORS, 404/410 에러를 유발하므로 연동하지 않습니다.
   - 브라우저 스토리지나 정적 JSON, 검증된 클라이언트 측 로직으로 우선 해결합니다.
2. **디자인 시스템 및 톤앤매너 보존**:
   - 포인트 컬러: **Rose-500 (`text-rose-500`, `bg-rose-500`)** 계열을 엄격히 유지합니다.
   - 고대비 다크 모드: 텍스트는 다크 모드 기준 `text-zinc-100` ~ `text-zinc-300`, 제목은 `text-white` 및 `!text-rose-500`을 준수하여 가독성을 보장합니다.
   - 섹션 제목(`<h2>`) 수정 시 `!text-rose-500 font-extrabold` 접두사를 절대 누락하지 않습니다.
   - 섹션 제목 앞 벡터 아이콘(`w-3.5 h-3.5`)의 통일성을 해치지 않습니다.
   - `transition-all` 사용을 금지하고 반드시 구체적인 속성 전이(`transition-colors` 등)를 선언합니다.
3. **증빙과 사실 중심의 Anti-Slop 원칙**:
   - 모든 경력, 수상 내역, 장학 내역은 공식 문서와 링크에 기반하며, 증빙 없는 과장 수식어는 일절 배제합니다.
4. **코드 출력 및 무결성 검증 원칙**:
   - 코드 스니펫이나 수정 사항을 전달할 때 생략(`// 기존 코드 유지...` 등) 없이 **바로 복사-붙여넣기가 가능한 완전한 코드**를 제공합니다.
   - `src/App.tsx` 수정 시 루트 호환 파일들(`page.tsx`, `App.tsx`, `app/page.tsx`)을 함께 갱신하고 SHA-256 해시 일치를 확인합니다.
5. **빌드 안정성 유지**:
   - `package.json`의 build 스크립트는 `"build": "vite build"`로 유지하여 CI 환경에서 불필요한 컴파일 중단을 방지합니다.
   - `src/App.tsx` 내의 타입 정의(`EducationItem`, `ExperienceItem`, `HonorItem`, `CompetitionItem` 등)를 온전하게 보존합니다.

---

## 5. 다른 컴퓨터 / 새 세션 빠른 시작 가이드 (Quick Start Guide)

새로운 채팅창이나 다른 컴퓨터에서 작업을 이어갈 때는 아래의 프롬프트 템플릿을 복사하여 AI에게 첫 메시지로 입력하면 됩니다.

### 📌 새 세션 프롬프트 템플릿
```text
@CONTEXT.md @PRODUCT.md @src/App.tsx 파일의 맥락을 확인해줘. 
이전 작업을 이어서 진행하려고 해. [여기에 원하는 작업 지시]
```

### 💡 작업 시작 시 체크리스트
- [ ] `git branch` 확인 (현재 `main` 또는 `test` 중 적절한 브랜치에 위치해 있는지)
- [ ] `CONTEXT.md` 및 `PRODUCT.md`의 아키텍처 및 디자인 규칙 재확인
- [ ] 작업 완료 후 `src/App.tsx`와 호환 파일(`page.tsx`, `App.tsx`, `app/page.tsx`) 4개 동기화 실행
- [ ] 변경 사항이 있을 경우 `CONTEXT.md`, `PRODUCT.md`, `README.md` 동기화 갱신
- [ ] 로컬 테스트: `npm run build` (정상 빌드 확인)
