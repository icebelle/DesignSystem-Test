# /figma-to-code

Figma 링크 또는 노드 ID를 받아 토큰 기반 React 컴포넌트로 구현한다.

## 호출 에이전트
`figma-implementer` → `.claude/agents/figma-implementer.md`

## 사용법
```
/figma-to-code <figma-url-or-node-id> [컴포넌트명]
```

예시:
```
/figma-to-code https://figma.com/design/ABC123/...?node-id=1:23 Button
/figma-to-code 1:23 Card
```

## 절차 (결정적 — 단계 건너뜀 금지)

1. **에이전트 활성화**: `figma-implementer` 에이전트를 활성화한다.
2. **Clarify**: URL에서 fileKey·nodeId를 파싱한다. `get_metadata`로 유효성 확인. 모호하면 질문.
3. **Reuse**: `get_variable_defs`로 Figma 변수와 `src/tokens/*` 매핑 확인. 기존 컴포넌트 재사용 목록 정리.
4. **Implement**: `get_design_context` + `get_screenshot`으로 디자인 읽기 → 토큰 기반 구현.
5. **Evaluate**: `/review-design <파일경로> <nodeId>` 호출 → design-reviewer PASS 확인.

## 완료 조건
- `design-reviewer` PASS 반환.
- 변경 파일 목록과 사용된 토큰 목록 출력.
- 하드코딩 0건 (`grep` 결과).
