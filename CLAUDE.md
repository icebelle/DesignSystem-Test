# Design System Harness

Figma 디자인 시스템을 코드로 변환하는 하네스.
기술 스택: Vite 6 + React 19 + TypeScript 5 + Tailwind CSS v4 + Storybook 8 (addon-designs + autodocs)

---

## 목적 (Purpose)

| # | 목적 | 측정 가능한 완료 기준 (Definition of Done) |
|---|------|---------------------------------------------|
| 1 | **일관성 보장** | `grep -rE '#[0-9a-fA-F]{3,8}\|rgb\(.*\)\|[0-9]+px\|arbitrary'` 결과 **0건** (CI 통과 조건) |
| 2 | **하드코딩 자동 차단** | 토큰 외 시각 값 감지 시 lint/pre-commit hook이 **exit 1** 반환 — 사람 리뷰 이전 단계에서 차단 |
| 3 | **프로세스 표준화** | 모든 컴포넌트 PR이 **4단계 체크리스트** 전 항목 체크 없이 merge 불가 (PR template 연동) |

---

## 4원칙 (Principles)

| # | 원칙 | 막는 문제 | 강제 방식 |
|---|------|-----------|-----------|
| 1 | **Think Before Coding** | 잘못된 가정으로 인한 방향 오류 | 요구사항이 모호하면 즉시 멈추고 질문한다. 추측을 사실처럼 진술하지 않는다. |
| 2 | **Simplicity First** | 불필요한 복잡도 부풀리기 | 새 토큰·컴포넌트를 만들기 전에 기존 것을 먼저 재사용한다. 요청하지 않은 추상화·옵션·파라미터를 추가하지 않는다. |
| 3 | **Surgical Changes** | 요청 범위 밖 코드 변경 | 변경된 모든 줄이 요청 항목과 1:1로 추적 가능해야 한다. 관련 없는 리팩터링·정리·개선을 섞지 않는다. |
| 4 | **Goal-Driven Execution** | 측정 기준 미달인 채로 종료 | 작업마다 측정 가능한 완료 조건을 먼저 정의한다. 자체 검증(lint·test·스냅샷)을 통과하기 전에 "완료"를 선언하지 않는다. |

---

## 표준 워크플로 (Standard Workflow)

모든 컴포넌트 작업은 아래 4단계를 순서대로 거친다. 각 단계는 위 원칙과 1:1 대응한다.

| 단계 | 이름 | 대응 원칙 | 산출물 |
|------|------|-----------|--------|
| 1 | **Clarify** | Think Before Coding (원칙 1) | 모호한 요구사항 해소 — 질문 목록 또는 확정된 스펙 |
| 2 | **Reuse** | Simplicity First (원칙 2) | 재사용 가능한 기존 토큰·컴포넌트 목록, 신규 생성이 필요한 항목만 명시 |
| 3 | **Implement** | Surgical Changes (원칙 3) | 요청 범위에 한정된 코드 변경, 변경 줄과 요청 항목 간 추적 가능 |
| 4 | **Evaluate** | Goal-Driven Execution (원칙 4) | lint·test·스냅샷 자체 검증 통과 확인, 목적 섹션의 완료 기준 충족 여부 보고 |

---

## 강제 계약 (Enforcement Contract)

4원칙은 문서 권고가 아니다. 아래 3중 레이어로 강제된다. 레이어를 우회하는 변경은 허용되지 않는다.

| 레이어 | 수단 | 역할 | 위반 시 결과 |
|--------|------|------|-------------|
| 1 — 선언 | CLAUDE.md | 원칙·규칙의 단일 진실 공급원. 모든 에이전트·훅은 이 파일을 기준으로 동작한다. | 원칙 위반 변경은 Evaluate 단계에서 반려 |
| 2 — 절차 | 에이전트 워크플로 | Clarify→Reuse→Implement→Evaluate 4단계로 원칙을 실행한다. 단계 건너뜀 금지. | 다음 단계 진입 전 이전 단계 산출물 확인 필수 |
| 3 — 자동차단 | pre-commit hook / lint | 토큰 외 시각 값(raw hex·px·rgb·arbitrary Tailwind)을 도구 레벨에서 감지해 exit 1 반환. | commit·PR 즉시 차단 — 사람 리뷰 단계 도달 불가 |

---

## 토큰 규칙 (Token Rules)

- 모든 시각 값(색상·간격·타이포그래피·반경·그림자)은 `src/tokens/*` 토큰만 참조한다.
- **금지 패턴**: raw hex (`#fff`, `#1a2b3c`), `rgb()` / `rgba()`, px 리터럴 (`12px`), arbitrary Tailwind (`bg-[#fff]`, `p-[12px]`, `text-[14px]`)
- 위반 감지 명령: `grep -rE '#[0-9a-fA-F]{3,8}|rgb\(|[0-9]+px|\[.+\]' src/`
- 위반 시 레이어3 hook이 exit 1 반환 → commit·PR 차단.

---

## 에이전트 라우팅 (Agent Routing)

작업 유형에 따라 담당 에이전트를 지정한다. 에이전트 간 역할 중복 금지.

| 작업 유형 | 담당 에이전트 | 진입 단계 |
|-----------|--------------|-----------|
| Figma 토큰 추출·동기화 | `token-guardian` | Clarify → Reuse |
| 토큰 기반 컴포넌트 구현 | `figma-implementer` · `component-builder` | Reuse → Implement |
| Storybook 스토리·autodocs 생성 | `component-builder` | Implement → Evaluate |
| 하드코딩·토큰 위반 감지·보고 | `design-reviewer` | Evaluate |

---

## 스킬 가이드 (Skill Guide)

에이전트는 역할(무엇을 담당)이고, 스킬은 절차(어떻게 실행)다.

| 에이전트 | 역할 | 대응 스킬 | 대응 원칙 |
|----------|------|----------|----------|
| `token-guardian` | Figma 변수 → `src/tokens` 동기화 | `/sync-tokens` | Simplicity First (원칙 2) |
| `figma-implementer` · `component-builder` | 토큰만 참조하는 컴포넌트 구현 | `/figma-to-code` · `/new-component` | Surgical Changes (원칙 3) |
| `component-builder` | Storybook 스토리·autodocs 자동 생성 | `/new-component` | Goal-Driven Execution (원칙 4) |
| `design-reviewer` | 위반 패턴 스캔·PASS/FAIL 보고 | `/review-design` | Think Before Coding (원칙 1) |
