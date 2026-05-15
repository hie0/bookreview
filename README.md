# 📚 Book Review App (나의 독서 기록)

개인의 독서 경험을 체계적으로 기록하고 관리할 수 있는 현대적인 웹 애플리케이션입니다.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=flat-square&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?style=flat-square&logo=supabase)

## ✨ 주요 기능

- **📊 대시보드:** 읽은 책 권수, 평균 별점, 올해 독서량 등 통계 확인
- **🔍 도서 검색 및 필터링:** 제목, 저자 검색 및 장르별 필터링 기능
- **🏷️ 장르 분류:** 로맨스, 스릴러, 드라마 등 도서 카테고리 관리
- **📝 기록 관리:** 도서 추가, 수정, 삭제 및 나만의 독서 메모 저장
- **📱 반응형 디자인:** 모바일과 데스크톱 모두에 최적화된 UI/UX

## 🛠️ 기술 스택

- **Frontend:** Next.js (App Router), React 19, Tailwind CSS
- **Backend:** Supabase (PostgreSQL, RLS)
- **UI Components:** Lucide React, Sonner (Toast), Radix UI
- **Deployment:** Vercel (추천)

## 🚀 시작하기

### 1. 환경 변수 설정
`.env.local` 파일을 생성하고 Supabase 프로젝트 정보를 입력합니다.
```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

### 2. 데이터베이스 설정
`supabase_schema.sql` 파일의 내용을 Supabase SQL Editor에서 실행하여 테이블을 생성합니다.

### 3. 로컬 실행
```bash
pnpm install
pnpm dev
```

## 📄 라이선스
MIT License
