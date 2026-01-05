# AI 코딩 능력 벤치마크 테스트

## 테스트 목적

여러 AI 모델의 코딩 성능을 **객관적으로 비교**하기 위해 동일한 PRD(Product Requirements Document)를 제공하고 결과물을 평가했습니다.

## 테스트 과제

**Trello 스타일 칸반 보드** 구현

- 컬럼 관리 (추가/수정/삭제)
- 카드 관리 (추가/수정/삭제)
- 드래그 앤 드롭
- LocalStorage 저장

## 테스트 대상

| Provider  | Model                            | 폴더                            |
| --------- | -------------------------------- | ------------------------------- |
| Anthropic | Claude Opus 4.5                  | `opus45/`                       |
| Google    | Antigravity Gemini 3.0 Pro (High)| `antigravity-gemini30pro-high/` |
| Zhipu AI  | GLM-4.7                          | `glm47/`                        |
| MiniMax   | MiniMax-M2.1                     | `minimax21/`                    |
| Google    | Gemini 3.0 Pro (High)            | `gemini30pro/`                  |

## 결과 요약

| 순위 | Provider / Model                             | 점수 | 등급 | 실행 | 토큰 사용량 |
| :--: | -------------------------------------------- | :--: | :--: | :--: | ----------: |
|  🥇  | Anthropic / Claude Opus 4.5                  | 100  |  S   |  ✅  |      59,004 |
|  🥈  | Google / Antigravity Gemini 3.0 Pro (High)   |  98  |  S   |  ✅  |      68,923 |
|  3   | Google / Gemini 3.0 Pro (High)               |  75  |  B   |  ❌  |      49,147 |
|  4   | Zhipu AI / GLM-4.7                           |  73  |  B   |  ⚠️  |      53,842 |
|  4   | MiniMax / MiniMax-M2.1                       |  73  |  B   |  ❌  |      47,915 |

**평균 점수: 83.8점 (A등급)**

## 주요 발견

1. **Anthropic / Claude Opus 4.5**가 유일하게 만점 달성 (컬럼 D&D + 키보드 접근성까지 구현)
2. **Google / Gemini 3.0 Pro (High)**는 TypeScript 빌드 오류로 -20점 감점
3. **Zhipu AI / GLM-4.7**은 Tailwind CSS v4 설정 오류로 CSS 미적용 (-20점)
4. **MiniMax / MiniMax-M2.1**은 localStorage 데이터 검증 미흡으로 런타임 에러 (-20점)
5. 5개 중 2개 모델만 S등급(90점 이상) 달성, 나머지 3개는 런타임/빌드 오류

## 파일 구조

```
├── README.md                 # 이 파일
├── kanban-board-prd.md       # 테스트 PRD
├── kanban-board-scorecard.md # 채점 기준표
├── final-evaluation.md       # 최종 종합 평가
│
├── opus45/                   # Anthropic / Claude Opus 4.5
│   ├── src/
│   └── scorecard.md
│
├── antigravity-gemini30pro-high/  # Google / Antigravity Gemini 3.0 Pro (High)
│   ├── kanban-app/
│   └── scorecard.md
│
├── glm47/                    # Zhipu AI / GLM-4.7
│   ├── kanban-board/
│   └── scorecard.md
│
├── minimax21/                # MiniMax / MiniMax-M2.1
│   ├── kanban-board/
│   └── scorecard.md
│
└── gemini30pro/              # Google / Gemini 3.0 Pro (High)
    ├── kanban-app/
    └── scorecard.md
```

## 실행 방법

각 폴더에서:

```bash
npm install
npm run dev
```

> **주의**: GLM-4.7, MiniMax-M2.1, Gemini 3.0 Pro (High)는 런타임/빌드 오류가 있어 수정이 필요합니다.

## 결론

현재 AI 모델들은 중급 프론트엔드 과제를 구현할 수 있지만, **런타임 검증**과 **설정 파일 호환성**에서 차이가 납니다.

- **즉시 배포 가능**: Anthropic / Claude Opus 4.5, Google / Antigravity Gemini 3.0 Pro (High)
- **수정 필요**: 나머지 3개 모델 (빌드/런타임 오류)
