# 칸반 보드 (Kanban Board)

Trello 스타일의 칸반 보드 웹 애플리케이션입니다.

## 기능

### 필수 기능

- ✅ 컬럼 관리: 생성, 이름 변경, 삭제
- ✅ 카드 관리: 생성, 수정, 삭제
- ✅ 드래그 앤 드롭: 카드를 다른 컬럼으로 이동, 같은 컬럼 내 순서 변경
- ✅ 데이터 유지: LocalStorage에 자동 저장, 새로고침 후 복원

### 추가 기능

- 보드 초기화 버튼
- 반응형 레이아웃
- 깔끔하고 현대적인 UI

## 기술 스택

- **React 19** - UI 라이브러리
- **TypeScript** - 타입 안전성
- **Vite** - 빌드 도구
- **Tailwind CSS v4** - 스타일링
- **@hello-pangea/dnd** - 드래그 앤 드롭 (react-beautiful-dnd 포크, React 18+ 지원)

## 실행 방법

```bash
cd kanban-board
npm install
npm run dev
```

## 빌드

```bash
npm run build
```

## 프로젝트 구조

```
kanban-board/
├── src/
│   ├── components/
│   │   ├── Board.tsx      # 메인 보드 컴포넌트
│   │   ├── Column.tsx     # 컬럼 컴포넌트
│   │   ├── Card.tsx       # 카드 컴포넌트
│   │   └── CardModal.tsx  # 카드 추가/수정 모달
│   ├── types.ts           # 타입 정의
│   ├── App.tsx            # 앱 진입점
│   ├── main.tsx           # ReactDOM 렌더링
│   └── index.css          # Tailwind CSS
├── tailwind.config.js     # Tailwind 설정
├── postcss.config.js      # PostCSS 설정
├── vite.config.ts         # Vite 설정
└── package.json
```

## 데이터 구조

```typescript
interface Card {
  id: string;
  title: string;
  description: string;
}

interface Column {
  id: string;
  title: string;
  cardIds: string[];
}

interface BoardData {
  cards: Record<string, Card>;
  columns: Record<string, Column>;
  columnOrder: string[];
}
```
