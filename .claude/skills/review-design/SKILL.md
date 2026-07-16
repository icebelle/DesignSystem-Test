# /review-design

구현 완료 전 6개 체크리스트를 검증하고 PASS 또는 FAIL을 반환한다.
코드를 직접 수정하지 않는다.

## 호출 에이전트
`design-reviewer` → `.claude/agents/design-reviewer.md`

## 사용법
```
/review-design <파일경로> [figma-node-id]
```

예시:
```
/review-design src/components/Button.tsx 1:23
/review-design src/components/Card.tsx
```

nodeId 생략 시 항목 6(스크린샷 일치) 은 skip된다.

## 절차 (결정적 — 단계 건너뜀 금지)

1. **에이전트 활성화**: `design-reviewer` 에이전트를 활성화한다.
2. **Clarify**: 검증 대상 파일 목록 확보. nodeId 유무 확인.
3. **Reuse**: 이전 검증 결과가 있으면 변경 항목만 재검증.
4. **검증 실행** (순서 건너뜀 금지):

| # | 체크 항목 | 판정 기준 |
|---|-----------|-----------|
| 1 | 하드코딩 0건 | `grep -rE '...' <대상파일>` 결과 0건 |
| 2 | 토큰 사용 | 모든 시각 값이 `var(--*)` 또는 Tailwind 토큰 클래스 참조 |
| 3 | 범위 일치 | 변경 파일 = 요청 범위, 요청 외 수정 없음 |
| 4 | 빌드 통과 | `npm run build` exit 0 |
| 5 | a11y | 대화형 요소에 aria 레이블 존재, 색상 대비 WCAG AA(4.5:1) 이상 |
| 6 | 스크린샷 일치 | `get_screenshot`으로 Figma 원본 대조 (nodeId 있을 때만) |

5. **Evaluate**: 전부 통과 → `PASS`. 하나라도 실패 → `FAIL: [항목번호] <사유>`.

## 완료 조건
- PASS: 체크 항목 전부 통과.
- FAIL: 실패 항목 번호와 사유 명시.
- 코드 직접 수정 금지 — 판정과 수정 제안만.
