# Design Tokens

`src/tokens/design-tokens.css` 가 토큰의 단일 진실 공급원(SSOT)이다.
도메인별 분리가 필요하면 `*.tokens.css` 파일을 추가하고 `src/index.css`에서 임포트한다.

---

## 네이밍 규칙

토큰 이름은 **역할(role)** 을 표현해야 한다. 시각 값을 직접 표현하면 안 된다.

| 올바름 | 금지 |
|--------|------|
| `--color-primary` | `--color-blue` |
| `--color-content-muted` | `--color-gray-500` |
| `--spacing-md` | `--spacing-16px` |
| `--radius-lg` | `--radius-8` |

## 카테고리 접두사

| 접두사 | 대상 | 예시 |
|--------|------|------|
| `--color-*` | 색상 | `--color-primary`, `--color-border` |
| `--spacing-*` | 간격 | `--spacing-sm`, `--spacing-xl` |
| `--radius-*` | 모서리 반경 | `--radius-md`, `--radius-full` |
| `--font-*` | 폰트 패밀리 | `--font-sans`, `--font-mono` |
| `--shadow-*` | 그림자 | `--shadow-sm`, `--shadow-lg` |
| `--breakpoint-*` | 반응형 분기점 | `--breakpoint-md`, `--breakpoint-xl` |

스케일: `xs` → `sm` → `md` → `lg` → `xl` → `2xl` → `3xl`

---

## 금지 패턴 (토큰 값)

| 금지 | 대안 |
|------|------|
| `#1a2b3c` (hex) | `oklch(...)` |
| `rgb(26, 43, 60)` | `oklch(...)` |
| `rgba(0,0,0,0.5)` | `oklch(0% 0 0 / 0.5)` |

px 값은 색상이 아닌 structural 값(radius rem 대신 허용, shadow 치수, breakpoint)에만 허용된다.

---

## 파일 분리

```css
/* src/tokens/brand.tokens.css */
@theme {
  --color-brand-accent: oklch(60% 0.25 310);
}
```

`src/index.css`에서 임포트:
```css
@import "./tokens/design-tokens.css";
@import "./tokens/brand.tokens.css";
```

분리된 `*.tokens.css` 파일은 hardcode hook 검사에서 자동 면제된다.

---

## 참조 방법

### Tailwind v4 유틸리티 클래스
`@theme`의 `--color-*`, `--spacing-*`, `--radius-*`은 자동으로 Tailwind 유틸리티로 변환된다.

```tsx
<div className="bg-surface text-content rounded-md" />
<button className="bg-primary text-on-primary rounded-lg" />
```

### CSS 변수 직접 참조
```css
.custom { background: var(--color-surface); padding: var(--spacing-md); }
```
