# 개인 개발 블로그 (Notion CMS)

Notion을 CMS로 활용한 개인 기술 블로그 스타터 템플릿입니다.  
Notion에서 글을 작성하면 자동으로 블로그에 반영됩니다.

## 기술 스택

- **Framework**: Next.js 15.5.3 (App Router + Turbopack)
- **Language**: TypeScript 5
- **CMS**: Notion API (`@notionhq/client`)
- **Styling**: Tailwind CSS v4 + shadcn/ui (new-york)
- **Icons**: Lucide React
- **Deployment**: Vercel

## 주요 기능

- Notion 데이터베이스에서 블로그 글 목록 가져오기
- 개별 글 상세 페이지 표시 (Notion 블록 렌더링)
- 카테고리별 필터링
- 클라이언트 사이드 검색
- 반응형 디자인 (모바일 / 태블릿 / 데스크톱)

## 시작하기

### 1. 패키지 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일을 생성하고 아래 값을 입력합니다.

```env
NOTION_API_KEY=secret_xxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

- `NOTION_API_KEY`: [Notion Integrations](https://www.notion.so/my-integrations)에서 발급
- `NOTION_DATABASE_ID`: 연결할 Notion 데이터베이스 URL에서 추출

### 3. 개발 서버 실행

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인합니다.

## Notion 데이터베이스 구조

| 속성명 | 타입 | 설명 |
|--------|------|------|
| Title | title | 글 제목 |
| Category | select | 카테고리 |
| Tags | multi_select | 태그 목록 |
| Published | date | 발행일 |
| Status | select | `초안` / `발행됨` |

## 자주 사용하는 명령어

```bash
npm run dev          # 개발 서버 실행 (Turbopack)
npm run build        # 프로덕션 빌드
npm run check-all    # 린트 + 타입 검사 통합 실행
```

## 문서

- [개발 로드맵](./docs/ROADMAP.md)
- [PRD (프로젝트 요구사항)](./docs/PRD.md)
- [프로젝트 구조](./docs/guides/project-structure.md)
- [스타일링 가이드](./docs/guides/styling-guide.md)
- [컴포넌트 패턴](./docs/guides/component-patterns.md)

## 배포

[Vercel](https://vercel.com)에 배포하는 경우, 프로젝트 환경 변수에 `NOTION_API_KEY`와 `NOTION_DATABASE_ID`를 등록합니다.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)
