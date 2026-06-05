# Development Guidelines — Notion CMS Blog

## 1. 프로젝트 개요

- **목적**: Notion을 CMS로 활용한 개인 기술 블로그 (Next.js 15 App Router 기반)
- **스택**: Next.js 15.5.3 · React 19 · TypeScript 5 (strict) · TailwindCSS v4 · shadcn/ui (new-york) · React Hook Form · Zod · @notionhq/client
- **개발 로드맵**: `docs/ROADMAP.md` (5-Phase: 초기설정 → 공통모듈 → 핵심기능 → 추가기능 → 최적화/배포)
- **PRD**: `docs/PRD.md`

---

## 2. 디렉토리 구조

```
src/
├── app/                  # App Router 페이지 (page.tsx, layout.tsx, loading.tsx, error.tsx)
│   ├── page.tsx          # 홈(글 목록)
│   ├── blog/[slug]/      # 글 상세
│   └── category/[category]/  # 카테고리 필터
├── components/
│   ├── ui/               # shadcn/ui 기본 컴포넌트 (비즈니스 로직 없음)
│   ├── layout/           # header.tsx, footer.tsx, container.tsx
│   ├── navigation/       # main-nav.tsx, mobile-nav.tsx
│   ├── sections/         # 랜딩 페이지 섹션 (hero, features, cta)
│   ├── providers/        # Context 프로바이더 (theme-provider 등)
│   └── blog/             # Notion 블로그 전용 컴포넌트 (PostCard, PostList, NotionRenderer)
├── lib/
│   ├── utils.ts          # cn() 등 공통 유틸리티
│   ├── env.ts            # 환경변수 검증
│   ├── notion.ts         # Notion 클라이언트 + getPosts() / getPost(id)
│   └── schemas/          # Zod 스키마 (auth.ts, post.ts 등)
└── types/
    └── notion.ts         # NotionPost, NotionBlock, PostStatus 등 공통 타입
```

- `src/components/ui/` 내 파일은 `npx shadcn@latest add <component>` 로만 추가한다.
- 새 페이지가 추가되면 반드시 `src/app/<route>/page.tsx` 에 `metadata` export도 함께 작성한다.
- Notion API 관련 함수는 반드시 `src/lib/notion.ts` 에만 작성한다. 페이지/컴포넌트에서 직접 Notion 클라이언트를 생성하지 않는다.
- 공통 타입은 `src/types/notion.ts` 에서 정의하고 import한다. 인라인 타입 선언 금지.

---

## 3. 코드 표준

### 네이밍

| 대상 | 규칙 | 예시 |
|------|------|------|
| 파일명 | kebab-case | `post-card.tsx`, `notion-renderer.tsx` |
| 컴포넌트 | PascalCase | `PostCard`, `NotionRenderer` |
| 함수/변수 | camelCase | `getPosts`, `postSlug` |
| 폴더 | kebab-case / lowercase | `blog/`, `user-settings/` |
| 상수 | UPPER_SNAKE_CASE | `NOTION_API_KEY` |

### Import 순서

```typescript
// 1. 외부 라이브러리
import { Client } from '@notionhq/client'
// 2. 내부 모듈 (@/ 경로)
import { getPosts } from '@/lib/notion'
import { cn } from '@/lib/utils'
// 3. 상대경로 (동일 폴더 내 파일만 허용)
import './styles.css'
```

### TypeScript

- `tsconfig.json` strict 모드 필수
- `any` 타입 사용 금지 — `unknown` 또는 구체적 타입 사용
- Props는 반드시 `interface` 로 정의한다
- 모든 함수의 반환 타입은 명시한다 (추론 가능한 단순 케이스 제외)

---

## 4. 컴포넌트 구현 표준

### Server / Client 분리

- 모든 컴포넌트는 기본적으로 **Server Component** 로 작성한다
- `useState`, `useEffect`, 이벤트 핸들러가 필요한 경우에만 파일 최상단에 `'use client'` 를 추가한다
- 클라이언트 컴포넌트는 가능한 한 트리의 말단 노드에 배치한다

```typescript
// ✅ Server Component (데이터 패칭)
export default async function BlogPage() {
  const posts = await getPosts()
  return <PostList posts={posts} />
}

// ✅ Client Component (검색 입력)
'use client'
export function SearchInput({ onSearch }: { onSearch: (q: string) => void }) { ... }
```

### 파일 크기

- 단일 파일 300줄 이하 유지
- 300줄 초과 시 서브 컴포넌트 또는 커스텀 훅으로 분리

### Export

- 페이지 컴포넌트(`app/**/page.tsx`) → `export default`
- 그 외 컴포넌트 → `export function` (named export)
- 동일 컴포넌트를 default + named 양쪽으로 export 금지

---

## 5. 스타일링 표준

- Tailwind 클래스 병합: 반드시 `cn()` (`src/lib/utils.ts`) 사용
- shadcn/ui `new-york` 스타일 준수 — 커스텀 변형이 필요하면 `cva()` 활용
- 반응형 브레이크포인트: `375px(모바일)` / `768px(태블릿)` / `1280px(데스크톱)` 3단계 필수 적용
- 테마 색상은 CSS 변수(`var(--background)` 등) 사용 — 하드코딩 금지

```typescript
// ✅ cn() 사용
<div className={cn('rounded-lg border bg-card', isActive && 'border-primary', className)} />

// ❌ 직접 병합
<div className={`rounded-lg border bg-card ${isActive ? 'border-primary' : ''} ${className}`} />
```

---

## 6. Notion 연동 표준

### 클라이언트 초기화

```typescript
// src/lib/notion.ts 에서만 초기화
import { Client } from '@notionhq/client'

const notion = new Client({ auth: process.env.NOTION_API_KEY })
```

### 필수 함수 시그니처

```typescript
// 게시된 글 목록 (Status=발행됨, 최신순)
export async function getPosts(): Promise<NotionPost[]>

// 단일 글 상세 (블록 포함)
export async function getPost(id: string): Promise<{ post: NotionPost; blocks: NotionBlock[] }>
```

### 환경변수

- `NOTION_API_KEY` — Notion Integration Secret
- `NOTION_DATABASE_ID` — 블로그 데이터베이스 ID
- 위 두 변수는 `src/lib/env.ts` 에서 Zod로 검증한다

### Notion 블록 렌더러

- `src/components/blog/NotionRenderer.tsx` 에서 블록 타입별 렌더링 담당
- 지원 블록: `paragraph`, `heading_1~3`, `code`, `image`, `quote`, `divider`, `numbered_list_item`, `bulleted_list_item`
- 미지원 블록은 렌더링 생략 (에러 throw 금지)

---

## 7. 폼 처리 표준

- 폼은 **React Hook Form + Zod + Server Actions** 조합만 사용
- Zod 스키마는 `src/lib/schemas/` 에 분리 작성
- Server Action은 `src/app/<route>/actions.ts` 파일에 작성

```typescript
// src/lib/schemas/post.ts
export const searchSchema = z.object({
  query: z.string().min(1).max(100),
})

// 컴포넌트
const form = useForm<SearchInput>({ resolver: zodResolver(searchSchema) })
```

---

## 8. 동시 수정 필요 파일

| 작업 | 필수 동시 수정 파일 |
|------|-------------------|
| 새 페이지 추가 | `src/app/<route>/page.tsx` + 동일 경로 `metadata` export |
| Notion 타입 추가 | `src/types/notion.ts` + `src/lib/notion.ts` |
| 새 shadcn 컴포넌트 사용 | `npx shadcn@latest add <component>` 실행 후 `src/components/ui/` 자동 생성 |
| 환경변수 추가 | `.env.local` + `src/lib/env.ts` (Zod 검증 추가) |
| ROADMAP 작업 완료 | `docs/ROADMAP.md` 해당 항목 체크 |
| 새 카테고리 페이지 | `src/app/category/[category]/page.tsx` + `generateStaticParams` |

---

## 9. AI 결정 기준

### UI 컴포넌트 선택

1. shadcn/ui 컴포넌트 존재 → shadcn/ui 우선 사용
2. 없으면 Radix UI Primitive 직접 사용
3. 그 외에만 커스텀 구현

### 데이터 패칭 위치

1. 정적 데이터(블로그 글) → `generateStaticParams` + Server Component
2. 사용자 상호작용 데이터 → Client Component + Server Action
3. 실시간 데이터(없음) → ISR 또는 revalidate 태그

### 상태 관리

- 단순 UI 상태 → `useState`
- 복잡한 전역 상태 → Zustand (`src/stores/` 폴더 생성)
- 서버 상태(캐시) → Next.js fetch 캐싱 활용

### 파일 위치 결정 트리

```
새 컴포넌트 추가 시:
  ├─ shadcn/ui 기반 재사용 UI? → src/components/ui/
  ├─ Notion 블로그 전용? → src/components/blog/
  ├─ 레이아웃(헤더/푸터)? → src/components/layout/
  ├─ 네비게이션? → src/components/navigation/
  ├─ 랜딩 섹션? → src/components/sections/
  └─ Context 프로바이더? → src/components/providers/
```

---

## 10. 작업 완료 체크리스트

모든 작업 완료 전 반드시 실행:

```bash
npm run check-all   # typecheck + lint + format:check
npm run build       # 빌드 성공 확인
```

---

## 11. 금지 사항

- `any` 타입 사용 금지 (`unknown` 또는 구체 타입 사용)
- 상대경로 import 금지 (`../../components/...`) → `@/` 경로 별칭 사용
- `snake_case` 파일명/변수명 금지
- 단일 파일 300줄 초과 금지
- `src/components/ui/` 파일 직접 수정 금지 (shadcn CLI 통해서만 추가)
- 페이지/컴포넌트에서 Notion 클라이언트 직접 생성 금지
- `console.log` 프로덕션 코드에 남기지 않음
- 불필요한 `'use client'` 남발 금지 (Server Component 우선)
- CSS-in-JS 사용 금지 (Tailwind만 사용)
- 하드코딩된 색상값 금지 (CSS 변수 사용)
