# /new-component

기존 토큰만으로 새 React 컴포넌트를 생성하거나 기존 컴포넌트를 변형한다. Figma 없음.

## 호출 에이전트
`component-builder` → `.claude/agents/component-builder.md`

## 사용법
```
/new-component <컴포넌트명> [variant: <v1,v2,...>] [props: <key:type,...>]
```

예시:
```
/new-component Button variant: primary,secondary,ghost props: label:string,disabled:boolean
/new-component Badge props: text:string,color:string
```

## 절차 (결정적 — 단계 건너뜀 금지)

1. **에이전트 활성화**: `component-builder` 에이전트를 활성화한다.
2. **Clarify**: 컴포넌트 이름·Props·변형 목록을 확정한다. 모호하면 질문. 추측 금지.
3. **Reuse**: `src/components/`에 같은 역할 컴포넌트가 있는지 확인. `src/tokens/*` 사용할 토큰 목록 정리.
4. **Implement**: 토큰 기반으로 구현. raw 값 금지. 변경 줄 1:1 추적.
5. **Evaluate**: `/review-design <파일경로>` 호출 → design-reviewer PASS + TS/lint 오류 0건 확인.

## 완료 조건
- `design-reviewer` PASS 반환.
- TypeScript 타입 오류 0건.
- lint 오류 0건.
- 하드코딩 0건 (`grep` 결과).
