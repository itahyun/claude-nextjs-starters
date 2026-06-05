# 🗺️ 개발 로드맵: 개인 개발 블로그 (Notion CMS)

> **기준 문서**: `docs/PRD.md` v1.0  
> **작성일**: 2026-06-05  
> **목표**: Notion을 CMS로 활용한 개인 기술 블로그 MVP 완성

---

## 개발 원칙

> 하위 단계가 완료되어야 상위 단계로 진행한다.  
> 각 단계의 **완료 기준**을 충족해야 다음 단계를 시작할 수 있다.

---

## Phase 1 — 프로젝트 초기 설정 (골격 구축)

### 왜 이 순서인가?

환경 변수, 패키지, 타입 시스템이 갖춰지지 않으면 이후 모든 작업이 의존성 오류로 막힌다.  
타입 정의(`src/types/notion.ts`)를 먼저 잡아야 Phase 2의 API 함수와 Phase 3의 컴포넌트가 같은 타입을 바라볼 수 있다.

**예상 소요 시간**: 0.5일

### 작업 목록

- [ ] `@notionhq/client` 패키지 설치
- [ ] `.env.local` 파일 생성 및 환경 변수 정의
  - `NOTION_API_KEY`
  - `NOTION_DATABASE_ID`
- [ ] Notion 데이터베이스 생성 (속성: Title, Category, Tags, Published, Status)
- [ ] `src/types/notion.ts` — Notion 관련 공통 타입 정의
  - `NotionPost`, `NotionBlock`, `PostStatus` 등
- [ ] Notion API 연동 기본 테스트 (콘솔 출력으로 확인)

### 완료 기준

- [ ] `npm run dev` 실행 시 오류 없음
- [ ] Notion API 호출이 성공하고 데이터베이스 목록이 콘솔에 출력됨
- [ ] TypeScript strict 모드에서 타입 오류 없음

---

## Phase 2 — 공통 모듈 / 레이아웃 개발

### 왜 이 순서인가?

`getPosts()` / `getPost()` 같은 API 함수는 Phase 3~4의 모든 페이지가 공통으로 호출한다.  
Header/Footer도 모든 페이지에 포함되므로 페이지를 만들기 전에 완성해야 레이아웃을 나중에 다시 끼워 넣는 재작업이 없다.

**예상 소요 시간**: 1일

### 작업 목록

- [ ] `src/lib/notion.ts` — Notion 클라이언트 초기화
- [ ] `src/lib/notion.ts` — `getPosts()` 함수 구현
  - `Status = 발행됨` 필터 적용
  - `Published` 기준 최신순 정렬
- [ ] `src/lib/notion.ts` — `getPost(id)` 함수 구현
  - 페이지 블록 전체 조회
- [ ] `src/components/layout/Header.tsx` — 사이트 헤더 (내비게이션 포함)
- [ ] `src/components/layout/Footer.tsx` — 사이트 푸터
- [ ] `src/app/layout.tsx` — 루트 레이아웃에 Header/Footer 통합

### 완료 기준

- [ ] `getPosts()` 호출 시 `Status = 발행됨` 글만 반환됨
- [ ] `getPost(id)` 호출 시 해당 페이지의 블록 배열이 반환됨
- [ ] Header/Footer가 모든 페이지에 렌더링됨
- [ ] TypeScript strict 모드에서 타입 오류 없음

---

## Phase 3 — 핵심 기능 개발

### 왜 이 순서인가?

글 목록과 글 상세 페이지는 MVP의 핵심이자 사용자가 가장 먼저 접하는 화면이다.  
Phase 2에서 API가 완성된 직후 바로 페이지에 연결할 수 있으므로, 추가 기능(필터, 검색)보다 먼저 완성해 동작하는 산출물을 빠르게 확인할 수 있다.

**예상 소요 시간**: 2일

### 작업 목록

#### 3-1. Notion 블록 렌더러

- [ ] `src/components/blog/NotionRenderer.tsx` 구현
  - 지원 블록: 단락(`paragraph`), 헤딩(`heading_1~3`), 코드 블록(`code`), 이미지(`image`), 인용문(`quote`), 구분선(`divider`), 순서 목록(`numbered_list_item`), 비순서 목록(`bulleted_list_item`)

#### 3-2. 공통 블로그 컴포넌트

- [ ] `src/components/blog/PostCard.tsx` — 글 카드 컴포넌트 (제목, 카테고리 배지, 발행일, 태그)
- [ ] `src/components/blog/PostList.tsx` — 글 카드 목록 래퍼

#### 3-3. 홈 페이지

- [ ] `src/app/page.tsx` — 최근 글 목록 (최대 10개)
  - `getPosts()` 호출 후 `PostList` 렌더링

#### 3-4. 글 상세 페이지

- [ ] `src/app/blog/[slug]/page.tsx` 구현
  - 제목, 발행일, 카테고리, 태그 표시
  - `NotionRenderer`로 본문 렌더링
  - 이전/다음 글 네비게이션
  - `generateStaticParams` 설정 (정적 생성)

### 완료 기준

- [ ] 홈 페이지에서 `Status = 발행됨` 글 목록이 최신순으로 표시됨
- [ ] 글 카드 클릭 시 상세 페이지로 이동됨
- [ ] 상세 페이지에서 Notion 블록이 올바르게 렌더링됨
- [ ] 이전/다음 글 네비게이션이 동작함
- [ ] `npm run build` 성공 (빌드 오류 없음)

---

## Phase 4 — 추가 기능 개발

### 왜 이 순서인가?

카테고리 필터와 검색은 글 목록이 존재해야 의미 있는 기능이다.  
Phase 3에서 글 목록/상세가 동작하는 것을 확인한 뒤 부가 기능을 추가해야, 연동 시 불필요한 수정이 생기지 않는다.

**예상 소요 시간**: 1.5일

### 작업 목록

#### 4-1. 카테고리 필터 페이지

- [ ] `src/app/category/[category]/page.tsx` 구현
  - 선택된 카테고리의 글 목록 표시
  - 전체 카테고리 목록을 사이드바 또는 탭으로 제공
  - `generateStaticParams` 설정

#### 4-2. 클라이언트 사이드 검색

- [ ] 글 제목 기반 실시간 검색 컴포넌트 구현
  - 검색어 입력 시 즉시 필터링
  - 홈 페이지 또는 별도 검색 UI에 통합

#### 4-3. 반응형 디자인 적용

- [ ] 모바일(375px) / 태블릿(768px) / 데스크톱(1280px) 브레이크포인트 적용
- [ ] Header 모바일 메뉴 처리

#### 4-4. SEO 메타데이터

- [ ] 각 페이지 `metadata` 설정 (`title`, `description`, OG 태그)
  - 홈, 글 상세, 카테고리 페이지

### 완료 기준

- [ ] 카테고리 클릭 시 해당 카테고리 글만 표시됨
- [ ] 검색어 입력 시 제목 기준으로 실시간 필터링됨
- [ ] 모바일/태블릿/데스크톱 레이아웃이 모두 정상 렌더링됨
- [ ] 각 페이지의 `<title>`과 OG 태그가 올바르게 출력됨

---

## Phase 5 — 최적화 및 배포

### 왜 이 순서인가?

최적화는 기능이 완성된 후 실측 수치(Lighthouse, LCP)를 보고 개선해야 한다.  
미리 최적화하면 아직 확정되지 않은 코드에 시간을 낭비하게 된다. 배포 역시 모든 기능과 품질 검증이 끝난 마지막에 수행해 프로덕션 사고를 최소화한다.

**예상 소요 시간**: 1일

### 작업 목록

#### 5-1. 성능 최적화

- [ ] `next/image`를 활용한 Notion 이미지 최적화
  - `next.config.ts`에 Notion 이미지 도메인 허용 설정
- [ ] 코드 블록 신택스 하이라이팅 적용 (예: `shiki` 또는 `prism-react-renderer`)
- [ ] `shadcn/ui` 컴포넌트 통합 정리 (Badge, Card 등)

#### 5-2. 배포

- [ ] Vercel 프로젝트 연결 (GitHub 저장소 연동)
- [ ] Vercel 환경 변수 설정 (`NOTION_API_KEY`, `NOTION_DATABASE_ID`)
- [ ] 프로덕션 배포 실행
- [ ] 배포 후 동작 검증 (글 목록, 상세, 카테고리 페이지)

#### 5-3. 품질 최종 점검

- [ ] Lighthouse 점수 측정 (LCP 2.5초 이내 목표)
- [ ] 접근성 검토 (WCAG 2.1 AA 수준)
- [ ] `npm run check-all` 전체 통과 확인

### 완료 기준

- [ ] Vercel 프로덕션 URL에서 모든 페이지가 정상 동작함
- [ ] Lighthouse Performance 점수 80점 이상 (LCP 2.5초 이내)
- [ ] `npm run check-all` 및 `npm run build` 오류 없음
- [ ] Notion에서 글 수정 후 재배포 시 변경 사항이 반영됨

---

## 전체 일정 요약

| Phase | 내용 | 예상 기간 | 상태 |
|-------|------|----------|------|
| Phase 1 | 프로젝트 초기 설정 | 0.5일 | ⬜ 대기 |
| Phase 2 | 공통 모듈 / 레이아웃 | 1일 | ⬜ 대기 |
| Phase 3 | 핵심 기능 개발 | 2일 | ⬜ 대기 |
| Phase 4 | 추가 기능 개발 | 1.5일 | ⬜ 대기 |
| Phase 5 | 최적화 및 배포 | 1일 | ⬜ 대기 |
| **합계** | — | **6일** | — |

---

## MVP 외 백로그 (추후 구현)

> MVP 완료 이후 우선순위에 따라 순차적으로 진행한다.

- [ ] 다크 모드 지원
- [ ] 댓글 기능 (Giscus 등)
- [ ] RSS 피드 (`/feed.xml`)
- [ ] SEO 고급 최적화 (자동 sitemap, OG 이미지 생성)
- [ ] 서버 사이드 검색
- [ ] 조회수 카운터
