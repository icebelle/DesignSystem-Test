# /sync-tokens

Figma 변수를 `src/tokens/design-tokens.css` 토큰으로 동기화한다.

## 호출 에이전트
`token-guardian` → `.claude/agents/token-guardian.md`

## 사용법
```
/sync-tokens <figma-url-or-file-key>
```

예시:
```
/sync-tokens https://figma.com/design/ABC123/MyDesign
/sync-tokens ABC123
```

## 절차 (결정적 — 단계 건너뜀 금지)

1. **에이전트 활성화**: `token-guardian` 에이전트를 활성화한다.
2. **Clarify**: fileKey 확보. URL이면 파싱. 없으면 즉시 질문. 추측 금지.
3. **Reuse**: `get_variable_defs`로 Figma 변수 컬렉션 읽기. `src/tokens/design-tokens.css`의 기존 토큰과 중복 확인. 중복이면 추가하지 않는다.
4. **Implement**: 신규/변경 토큰만 `src/tokens/design-tokens.css`의 `@theme {}` 블록에 반영. `src/tokens/README.md` 네이밍 규칙 준수. `src/tokens/*` 외 파일 수정 금지.
5. **Evaluate**: `grep -rE '#[0-9a-fA-F]{3,8}|rgb\(|rgba\(|hsl\(|[0-9]+px|\[.+\]' src/` 결과 0건 + `npm run build` exit 0 확인.

## 완료 조건
- `grep` 결과 0건.
- `npm run build` 통과.
- 추가된 토큰 이름이 의미 기반 네이밍 규칙 준수.
- `src/tokens/*` 외 파일 변경 없음.
