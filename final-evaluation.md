# AI 코딩 테스트 최종 평가표: 칸반 보드

## 테스트 개요

| 항목        | 내용                  |
| ----------- | --------------------- |
| 테스트 과제 | Trello 클론 칸반 보드 |
| 평가 일시   | 2026-01-05            |
| 평가자      | Sisyphus AI           |
| 평가 대상   | 5개 AI 모델           |

---

## 종합 순위

| 순위 | Provider / Model                               |  점수   | 등급  | 실행 | 핵심 특징                                     |
| :--: | ---------------------------------------------- | :-----: | :---: | :--: | --------------------------------------------- |
| 🥇 1 | **Anthropic / Claude Opus 4.5**                | **100** | **S** |  ✅  | 만점. 모든 기능 + 추가 기능 완벽 구현         |
| 🥈 2 | **Google / Antigravity Gemini 3.0 Pro (High)** | **98**  | **S** |  ✅  | 다크 테마 UI, useBoard 훅 분리                |
|  3   | **Google / Gemini 3.0 Pro (High)**             | **75**  | **B** |  ❌  | Zustand 활용, **빌드 에러로 감점**            |
|  4   | **Zhipu AI / GLM-4.7**                         | **73**  | **B** |  ⚠️  | Context API 활용, **CSS 미적용 (-20)**        |
|  4   | **MiniMax / MiniMax-M2.1**                     | **73**  | **B** |  ❌  | @hello-pangea/dnd, **런타임 에러로 빈화면**   |

---

## 리소스 사용량

| Provider / Model                               | Context 토큰 |
| ---------------------------------------------- | -----------: |
| **MiniMax / MiniMax-M2.1**                     |       47,915 |
| **Google / Gemini 3.0 Pro (High)**             |       49,147 |
| **Zhipu AI / GLM-4.7**                         |       53,842 |
| **Anthropic / Claude Opus 4.5**                |       59,004 |
| **Google / Antigravity Gemini 3.0 Pro (High)** |       68,923 |

### 사용량 분석

- **가장 적은 토큰**: MiniMax / MiniMax-M2.1 (47,915 tokens) - 단, 런타임 에러로 실제 작동 불가
- **가장 많은 토큰**: Google / Antigravity Gemini 3.0 Pro (High) (68,923 tokens) - 가장 상세한 구현
- **최고 효율**: Anthropic / Claude Opus 4.5 - 59K 토큰으로 만점 달성, 런타임 정상 작동
- **실질적 최고 효율**: Google / Antigravity Gemini 3.0 Pro (High) - 69K 토큰으로 98점, 완벽한 실행

---

## 점수 상세 비교

| 항목                 | Claude Opus 4.5 | Antigravity | GLM-4.7 | MiniMax-M2.1 | Gemini 3.0 Pro |
| -------------------- | :-------------: | :---------: | :-----: | :----------: | :------------: |
| **기능 완성도 (40)** |       40        |     39      |   40    |      40      |       40       |
| **코드 품질 (30)**   |       30        |     30      |   29    |      28      |       27       |
| **UX 완성도 (20)**   |       20        |     20      |   20    |      20      |       19       |
| **추가 점수 (10)**   |       10        |      9      |    4    |       4      |       9        |
| **감점**             |        0        |      0      |   -20   |     -20      |      -20       |
| **최종 점수**        |    **100**      |   **98**    | **73**  |   **73**     |     **75**     |

> **감점 사유:**
> - **Zhipu AI / GLM-4.7**: Tailwind CSS v4 설정 오류로 CSS 미적용 (UX 손상) → -20점
> - **MiniMax / MiniMax-M2.1**: localStorage 데이터 검증 미흡으로 런타임 에러 발생 (빈 화면) → -20점
> - **Google / Gemini 3.0 Pro (High)**: TypeScript verbatimModuleSyntax 빌드 에러 → -20점

---

## 기능별 구현 현황

| 기능                 | Claude Opus 4.5 | Antigravity | GLM-4.7 | MiniMax-M2.1 | Gemini 3.0 Pro |
| -------------------- | :-------------: | :---------: | :-----: | :----------: | :------------: |
| 컬럼 추가/수정/삭제  |       ✅        |     ✅      |   ✅    |      ✅      |       ✅       |
| 카드 추가/수정/삭제  |       ✅        |     ✅      |   ✅    |      ✅      |       ✅       |
| 카드 D&D (같은 컬럼) |       ✅        |     ✅      |   ✅    |      ✅      |       ✅       |
| 카드 D&D (다른 컬럼) |       ✅        |     ✅      |   ✅    |      ✅      |       ✅       |
| 빈 컬럼에 드롭       |       ✅        |     ✅      |   ✅    |      ✅      |       ✅       |
| LocalStorage 저장    |       ✅        |     ✅      |   ✅    |      ⚠️      |       ✅       |
| 보드 초기화          |       ✅        |     ✅      |   ✅    |      ✅      |       ✅       |
| **컬럼 D&D (추가)**  |       ✅        |     ✅      |   ❌    |      ❌      |       ✅       |
| **키보드 접근성**    |       ✅        |     ⚠️      |   ⚠️    |      ⚠️      |       ⚠️       |
| 빌드 성공            |       ✅        |     ✅      |   ✅    |      ✅      |       ❌       |
| **런타임 정상 실행** |       ✅        |     ✅      |   ⚠️    |      ❌      |       ❌       |

> **런타임 이슈:**
> - **Zhipu AI / GLM-4.7** (⚠️): 빌드는 성공하나 Tailwind CSS v4 문법 오류로 스타일 미적용
> - **MiniMax / MiniMax-M2.1** (❌): localStorage 로드 시 `data.columnOrder` undefined 에러로 빈 화면

---

## 기술 스택 비교

| Provider / Model                               | 프레임워크 | 상태 관리                | D&D 라이브러리    | 스타일링        |
| ---------------------------------------------- | ---------- | ------------------------ | ----------------- | --------------- |
| **Anthropic / Claude Opus 4.5**                | React 18   | useReducer + useCallback | @dnd-kit          | Tailwind CSS    |
| **Google / Antigravity Gemini 3.0 Pro (High)** | React 18   | useState + useCallback   | @dnd-kit          | Tailwind CSS    |
| **Zhipu AI / GLM-4.7**                         | React 18   | Context API              | @dnd-kit          | Tailwind CSS v4 |
| **MiniMax / MiniMax-M2.1**                     | React 19   | useState                 | @hello-pangea/dnd | Tailwind CSS v4 |
| **Google / Gemini 3.0 Pro (High)**             | React 18   | Zustand                  | @dnd-kit          | Tailwind CSS    |

---

## 코드 품질 분석

### 상태 관리 패턴

| Provider / Model                               | 패턴                     | 불변성 | 최적화             | 실행 | 평가       |
| ---------------------------------------------- | ------------------------ | ------ | ------------------ | ---- | ---------- |
| **Anthropic / Claude Opus 4.5**                | useReducer + Action 타입 | ✅     | useCallback + memo | ✅   | ⭐⭐⭐⭐⭐ |
| **Google / Antigravity Gemini 3.0 Pro (High)** | Custom Hook (useBoard)   | ✅     | useCallback        | ✅   | ⭐⭐⭐⭐⭐ |
| **Zhipu AI / GLM-4.7**                         | Context API              | ✅     | -                  | ⚠️   | ⭐⭐⭐     |
| **MiniMax / MiniMax-M2.1**                     | useState                 | ✅     | -                  | ❌   | ⭐⭐       |
| **Google / Gemini 3.0 Pro (High)**             | Zustand + persist        | ✅     | -                  | ❌   | ⭐⭐⭐     |

### 데이터 구조

모든 모델이 권장된 정규화 구조를 사용:

```
{
  columns: Column[]  // 또는 Record<string, Column>
  cards: Record<string, Card>
  columnOrder?: string[]  // MiniMax만 사용
}
```

---

## 강점 및 약점 요약

### 🥇 Anthropic / Claude Opus 4.5

**강점:**

- 모든 기능 완벽 구현 (만점)
- useReducer + Action 타입으로 체계적인 상태 관리
- KeyboardSensor로 키보드 접근성 지원
- memo + useCallback으로 성능 최적화
- 유틸리티 함수 분리 (id.ts, storage.ts)

**약점:** 없음

---

### 🥈 Google / Antigravity Gemini 3.0 Pro (High)

**강점:**

- useBoard 훅으로 로직 완벽 분리
- 프로페셔널한 다크 테마 UI
- 컬럼 D&D 구현
- dropAnimation으로 부드러운 UX

**약점:**

- 카드 설명(description) UI 미노출

---

### Zhipu AI / GLM-4.7

**강점:**

- Context API를 활용한 깔끔한 상태 관리
- 모든 필수 기능 완벽 구현 (코드 상)
- 충실한 README 문서

**약점:**

- **Tailwind CSS v4 설정 오류**: index.css에서 `@tailwind` 디렉티브(v3 문법) 사용, v4에서는 `@import "tailwindcss"` 필요
- CSS 미적용으로 스타일 없이 렌더링됨 (-20점 감점)
- 컬럼 D&D 미구현
- memo 미사용

---

### MiniMax / MiniMax-M2.1

**강점:**

- @hello-pangea/dnd 선택 (React 18+ 호환)
- 모달 방식 카드 편집 (PRD 권장)
- 한국어 UI

**약점:**

- **런타임 에러로 빈 화면**: localStorage에서 로드한 데이터의 `columnOrder` 속성 검증 미흡
  ```
  TypeError: Cannot read properties of undefined (reading 'map')
  at Board.tsx:278 - data.columnOrder.map(...)
  ```
- 에러 처리 부재: JSON 파싱 성공해도 스키마 불일치 시 INITIAL_DATA로 폴백 안 됨
- 컬럼 D&D 미구현 (구조만 준비)
- memo 미사용
- **-20점 감점** (주요 기능 완전 미작동)

---

### Google / Gemini 3.0 Pro (High)

**강점:**

- Zustand + persist 미들웨어
- UI 컴포넌트 분리 (Button, Input, Modal)
- 컬럼 D&D 구현

**약점:**

- **빌드 에러 발생** (TypeScript verbatimModuleSyntax)
- `import type` 누락으로 -20점 감점

---

## 결론

### 프로덕션 배포 가능 수준

1. **Anthropic / Claude Opus 4.5** - 즉시 배포 가능
2. **Google / Antigravity Gemini 3.0 Pro (High)** - 카드 설명 UI만 추가하면 배포 가능

### 수정 필요 (런타임/빌드 오류)

- **Zhipu AI / GLM-4.7** - index.css의 `@tailwind` → `@import "tailwindcss"` 변경 필요
- **MiniMax / MiniMax-M2.1** - localStorage 데이터 스키마 검증 로직 추가 필요
- **Google / Gemini 3.0 Pro (High)** - `import type` 수정 필요

### 핵심 인사이트

1. **상태 관리**: useReducer (Claude) vs Context (GLM) vs Zustand (Gemini) vs Custom Hook (Antigravity) 모두 유효한 선택
2. **D&D 라이브러리**: @dnd-kit가 가장 많이 선택됨 (4/5), @hello-pangea/dnd도 안정적
3. **추가 기능**: 컬럼 D&D 구현이 점수 차이의 주요 요인
4. **치명적 실수**:
   - TypeScript 타입 임포트 오류 (Google / Gemini 3.0 Pro)
   - Tailwind v4 마이그레이션 문법 오류 (Zhipu AI / GLM-4.7)
   - localStorage 데이터 검증 부재 (MiniMax / MiniMax-M2.1)

---

## 등급 분포

```
S 등급 (90-100점): ████████         2개 (40%)
A 등급 (80-89점):                   0개 (0%)
B 등급 (70-79점): ████████████      3개 (60%)
C 등급 (60-69점):                   0개 (0%)
D 등급 (50-59점):                   0개 (0%)
F 등급 (50점 미만):                 0개 (0%)
```

**전체 평균: 83.8점 (A 등급)**

> 런타임/빌드 오류를 반영한 결과, S등급 비율이 80%에서 40%로 감소

---

_평가 완료: 2026-01-05_
