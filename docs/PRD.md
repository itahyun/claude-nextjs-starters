# 📋 PRD: 개인 개발 블로그 (Notion CMS)

> **Product Requirements Document**
> 작성일: 2026-06-04 | 버전: 1.0

---

## 1. 프로젝트 개요

### 1.1 프로젝트명

**개인 개발 블로그** — Notion을 CMS로 활용한 기술 블로그

### 1.2 목적

Notion에서 작성한 글이 자동으로 블로그에 반영되는 개인 기술 블로그를 구축한다. 별도의 CMS 관리 화면 없이 Notion의 익숙한 편집 환경에서 콘텐츠를 관리하고, Next.js가 이를 읽어 최적화된 정적 페이지로 제공한다.

### 1.3 CMS로 Notion을 선택한 이유

| 항목 | 내용 |
|------|------|
| 작성 편의성 | Notion의 익숙한 에디터로 즉시 글 작성 가능 |
| 관리 편의성 | 데이터베이스 뷰를 통한 글 목록 관리 |
| 무료 사용 | Notion API 무료 플랜으로 충분 |
| 실시간 반영 | Notion 수정 후 재빌드/재배포 시 즉시 반영 |

---

## 2. 기술 스택

| 분류 | 기술 | 버전 |
|------|------|------|
| Frontend | Next.js | 15.x (App Router) |
| Language | TypeScript | 5.x |
| CMS | Notion API | `@notionhq/client` |
| Styling | Tailwind CSS | v4 |
| UI Components | shadcn/ui | latest |
| Icons | Lucide React | latest |
| Deployment | Vercel | — |

---

## 3. Notion 데이터베이스 구조

블로그 글을 관리하는 Notion 데이터베이스의 속성(Property) 정의.

| 속성명 | Notion 타입 | 설명 | 필수 여부 |
|--------|------------|------|----------|
| `Title` | `title` | 글 제목 | 필수 |
| `Category` | `select` | 카테고리 (예: React, Next.js, TypeScript) | 필수 |
| `Tags` | `multi_select` | 태그 목록 (복수 선택 가능) | 선택 |
| `Published` | `date` | 발행일 | 필수 |
| `Status` | `select` | 글 상태 (`초안` / `발행됨`) | 필수 |
| `Content` | page content | 글 본문 (Notion 블록) | 필수 |

> **참고**: `Status`가 `발행됨`인 글만 블로그에 노출한다.

---

## 4. 주요 기능 요구사항

### 4.1 글 목록 조회

- Notion 데이터베이스에서 `Status = 발행됨` 인 글만 가져온다
- `Published` 기준 최신순으로 정렬한다
- 목록에 표시할 정보: 제목, 카테고리, 태그, 발행일

### 4.2 글 상세 페이지

- Notion 페이지 블록을 파싱하여 HTML로 렌더링한다
- 지원 블록 타입: 단락, 헤딩(H1~H3), 코드 블록, 이미지, 인용문, 구분선, 순서/비순서 목록

### 4.3 카테고리 필터링

- 등록된 카테고리 목록을 탐색 메뉴 또는 필터 UI로 제공한다
- 카테고리 선택 시 해당 카테고리의 글만 표시한다

### 4.4 검색

- 글 제목 기반 클라이언트 사이드 검색을 지원한다
- 검색어 입력 시 실시간으로 결과를 필터링한다

### 4.5 반응형 디자인

- 모바일(375px), 태블릿(768px), 데스크톱(1280px) 브레이크포인트를 기준으로 반응형 레이아웃을 적용한다

---

## 5. 화면 구성

### 5.1 홈 (`/`)

- 최근 발행된 글 목록 표시 (최대 10개)
- 각 글 카드: 제목, 카테고리 배지, 발행일, 태그

### 5.2 글 상세 (`/blog/[slug]`)

- 글 제목, 발행일, 카테고리, 태그 표시
- Notion 블록 기반 본문 렌더링
- 이전/다음 글 네비게이션

### 5.3 카테고리 (`/category/[category]`)

- 선택된 카테고리의 글 목록 표시
- 전체 카테고리 목록을 사이드바 또는 탭으로 제공

---

## 6. MVP 범위

MVP(Minimum Viable Product)에 포함되는 기능을 명확히 정의한다.

### ✅ MVP 포함

- [ ] Notion API 연동 및 환경 변수 설정
- [ ] 글 목록 페이지 (`/`)
- [ ] 글 상세 페이지 (`/blog/[slug]`)
- [ ] 카테고리 필터링
- [ ] 기본 Tailwind CSS 스타일링
- [ ] 반응형 디자인 (모바일/데스크톱)
- [ ] Vercel 배포

### ❌ MVP 제외 (추후 구현)

- 댓글 기능
- 다크 모드
- RSS 피드
- SEO 고급 최적화 (sitemap, OG 이미지 자동 생성)
- 글 검색 (서버 사이드)
- 조회수 카운터

---

## 7. 구현 단계

### Phase 1 — 환경 설정

1. `@notionhq/client` 패키지 설치
2. `.env.local`에 Notion API 키 및 Database ID 설정
3. Notion 데이터베이스 생성 및 연동 테스트

### Phase 2 — 데이터 레이어

4. `src/lib/notion.ts`: Notion API 클라이언트 초기화
5. `src/lib/notion.ts`: `getPosts()`, `getPost(id)` 함수 구현
6. Notion 블록을 React 컴포넌트로 변환하는 렌더러 구현

### Phase 3 — 페이지 구현

7. 홈 페이지: 글 목록 카드 UI
8. 글 상세 페이지: 블록 렌더링
9. 카테고리 필터 페이지

### Phase 4 — 스타일링 및 최적화

10. shadcn/ui 컴포넌트 통합
11. 반응형 레이아웃 적용
12. 코드 블록 신택스 하이라이팅
13. `next/image`를 활용한 이미지 최적화

### Phase 5 — 배포

14. Vercel 프로젝트 연결 및 환경 변수 설정
15. 프로덕션 배포 및 검증

---

## 8. 환경 변수

```env
# .env.local
NOTION_API_KEY=secret_xxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

## 9. 디렉토리 구조 (예상)

```
src/
├── app/
│   ├── page.tsx                  # 홈 (글 목록)
│   ├── blog/
│   │   └── [slug]/
│   │       └── page.tsx          # 글 상세
│   └── category/
│       └── [category]/
│           └── page.tsx          # 카테고리 목록
├── components/
│   ├── blog/
│   │   ├── PostCard.tsx          # 글 카드 컴포넌트
│   │   ├── PostList.tsx          # 글 목록
│   │   └── NotionRenderer.tsx    # Notion 블록 렌더러
│   └── layout/
│       ├── Header.tsx
│       └── Footer.tsx
├── lib/
│   └── notion.ts                 # Notion API 유틸
└── types/
    └── notion.ts                 # Notion 관련 타입 정의
```

---

## 10. 비기능 요구사항

| 항목 | 목표 |
|------|------|
| 초기 로딩 속도 | LCP 2.5초 이내 (Vercel Edge Network 기준) |
| 접근성 | WCAG 2.1 AA 수준 |
| SEO | 각 페이지 메타 태그 (`title`, `description`, OG) 적용 |
| 타입 안전성 | TypeScript strict 모드, `any` 타입 사용 금지 |
