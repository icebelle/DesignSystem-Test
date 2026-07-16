# Design Tokens 매핑 테이블

Figma 소스: [NHN 실습 디자인시스템](https://www.figma.com/design/UfVZDv5Mh86caMe1GuyUMy)
추출 방법: `get_variable_defs` (MCP)
마지막 동기화: 2026-07-16

---

## 색상 (Color) — `src/tokens/colors.tokens.css`

### Primitive 팔레트

#### Static
| Figma 변수 | CSS 변수 | 값 |
|-----------|----------|-----|
| `static/white` | `--color-static-white` | `#ffffff` |
| `static/black` | `--color-static-black` | `#222222` |

#### Blue
| Figma 변수 | CSS 변수 | 값 |
|-----------|----------|-----|
| `blue/100` | `--color-blue-100` | `#e9f1ff` |
| `blue/200` | `--color-blue-200` | `#c8dcff` |
| `blue/300` | `--color-blue-300` | `#a6c6ff` |
| `blue/400` | `--color-blue-400` | `#84b1ff` |
| `blue/500` | `--color-blue-500` | `#609afe` |
| `blue/600` | `--color-blue-600` | `#377cf4` |
| `blue/700` | `--color-blue-700` | `#125de6` |
| `blue/800` | `--color-blue-800` | `#1446c8` |
| `blue/900` | `--color-blue-900` | `#162faa` |

#### Neutral
| Figma 변수 | CSS 변수 | 값 |
|-----------|----------|-----|
| `neutral/100` | `--color-neutral-100` | `#f9f9f9` |
| `neutral/200` | `--color-neutral-200` | `#f4f4f4` |
| `neutral/300` | `--color-neutral-300` | `#eeeeee` |
| `neutral/400` | `--color-neutral-400` | `#e5e5e5` |
| `neutral/500` | `--color-neutral-500` | `#dddddd` |
| `neutral/600` | `--color-neutral-600` | `#cccccc` |
| `neutral/700` | `--color-neutral-700` | `#aaaaaa` |
| `neutral/800` | `--color-neutral-800` | `#777777` |
| `neutral/850` | `--color-neutral-850` | `#444444` |
| `neutral/900` | `--color-neutral-900` | `#555555` |

#### Red
| Figma 변수 | CSS 변수 | 값 |
|-----------|----------|-----|
| `red/100` | `--color-red-100` | `#fff0f0` |
| `red/200` | `--color-red-200` | `#ffd6d6` |
| `red/300` | `--color-red-300` | `#ffadad` |
| `red/500` | `--color-red-500` | `#e14040` |
| `red/700` | `--color-red-700` | `#b31111` |

#### Green
| Figma 변수 | CSS 변수 | 값 |
|-----------|----------|-----|
| `green/100` | `--color-green-100` | `#f2ffe8` |
| `green/200` | `--color-green-200` | `#c4eed4` |
| `green/300` | `--color-green-300` | `#6fd395` |
| `green/500` | `--color-green-500` | `#1ca653` |
| `green/700` | `--color-green-700` | `#1a7a33` |

#### Purple
| Figma 변수 | CSS 변수 | 값 |
|-----------|----------|-----|
| `purple/100` | `--color-purple-100` | `#f6e9ff` |
| `purple/200` | `--color-purple-200` | `#e2c4ff` |
| `purple/300` | `--color-purple-300` | `#bf84f5` |
| `purple/500` | `--color-purple-500` | `#9421db` |
| `purple/700` | `--color-purple-700` | `#6b18a0` |

---

### Semantic 토큰

#### Text
| Figma 변수 | CSS 변수 | 참조 Primitive |
|-----------|----------|----------------|
| `text/default` | `--color-text-default` | `--color-static-black` |
| `text/primary` | `--color-text-primary` | `--color-blue-700` |
| `text/secondary` | `--color-text-secondary` | `--color-neutral-900` |
| `text/disabled` | `--color-text-disabled` | `--color-neutral-700` |

#### Background
| Figma 변수 | CSS 변수 | 참조 Primitive |
|-----------|----------|----------------|
| `bg/canvas` | `--color-bg-canvas` | `--color-static-white` |
| `bg/surface` | `--color-bg-surface` | `--color-neutral-100` |
| `bg/subtle` | `--color-bg-subtle` | `--color-neutral-200` |
| `bg/muted` | `--color-bg-muted` | `--color-neutral-400` |
| `bg/inverse` | `--color-bg-inverse` | `--color-neutral-850` |

#### Border
| Figma 변수 | CSS 변수 | 참조 Primitive |
|-----------|----------|----------------|
| `border/subtle` | `--color-border-subtle` | `--color-neutral-300` |
| `border/default` | `--color-border-default` | `--color-neutral-500` |
| `border/medium` | `--color-border-medium` | `--color-neutral-600` |
| `border/strong` | `--color-border-strong` | `--color-neutral-700` |
| `border/primary` | `--color-border-primary` | `--color-blue-700` |
| `border/caution` | `--color-border-caution` | `--color-red-700` |
| `border/inverse` | `--color-border-inverse` | `--color-static-white` |

#### Icon
| Figma 변수 | CSS 변수 | 참조 Primitive |
|-----------|----------|----------------|
| `icon/default` | `--color-icon-default` | `--color-static-black` |
| `icon/subtle` | `--color-icon-subtle` | `--color-neutral-700` |
| `icon/accent` | `--color-icon-accent` | `--color-blue-700` |
| `icon/on-white` | `--color-icon-on-white` | `--color-neutral-100` |
| `icon/tertiary` | `--color-icon-tertiary` | `--color-neutral-500` |

#### Interactive
| Figma 변수 | CSS 변수 | 참조 Primitive |
|-----------|----------|----------------|
| `interactive/primary` | `--color-interactive-primary` | `--color-blue-700` |
| `interactive/hover` | `--color-interactive-hover` | `--color-blue-800` |
| `interactive/light` | `--color-interactive-light` | `--color-blue-100` |

#### Status
| Figma 변수 | CSS 변수 | 참조 Primitive |
|-----------|----------|----------------|
| `status/critical` | `--color-status-critical` | `--color-red-500` |
| `status/critical-surface` | `--color-status-critical-surface` | `--color-red-100` |
| `status/success` | `--color-status-success` | `--color-green-500` |
| `status/success-surface` | `--color-status-success-surface` | `--color-green-100` |
| `status/urgent` | `--color-status-urgent` | `--color-purple-500` |
| `status/urgent-surface` | `--color-status-urgent-surface` | `--color-purple-100` |
| `status/info` | `--color-status-info` | `--color-blue-400` |
| `status/info-surface` | `--color-status-info-surface` | `--color-blue-100` |

#### Fill
| Figma 변수 | CSS 변수 | 참조 Primitive |
|-----------|----------|----------------|
| `fill/default` | `--color-fill-default` | `--color-static-black` |
| `fill/white` | `--color-fill-white` | `--color-static-white` |
| `fill/primary-01` | `--color-fill-primary-01` | `--color-blue-700` |
| `fill/primary-02` | `--color-fill-primary-02` | `--color-blue-800` |
| `fill/secondary-01` | `--color-fill-secondary-01` | `--color-neutral-800` |
| `fill/secondary-02` | `--color-fill-secondary-02` | `--color-neutral-900` |
| `fill/tertiary-01` | `--color-fill-tertiary-01` | `--color-neutral-100` |
| `fill/subtle` | `--color-fill-subtle` | `--color-neutral-100` |
| `fill/muted` | `--color-fill-muted` | `--color-neutral-400` |

---

## 스페이싱 (Spacing) — `src/tokens/spacing.tokens.css`
> 다음 청크에서 추가 예정

## 타이포그래피 (Typography) — `src/tokens/typography.tokens.css`

Figma 노드: `75:3942` · 폰트: `Pretendard variable` (`--font-pretendard`)
합성 토큰이므로 CSS 변수 대신 Tailwind v4 `@utility` 클래스로 생성.
변환: px → rem (÷16), lineHeight는 고정 rem 값 유지.

### Font Family
| Figma 변수 | CSS 변수 | 값 |
|-----------|----------|-----|
| `family/pretendard` | `--font-pretendard` | `'Pretendard variable', 'Pretendard', ui-sans-serif` |

### Typography @utility 클래스

| Figma 스타일 | 클래스 | size | weight | lineHeight |
|-------------|--------|------|--------|------------|
| `Typography/Display` | `typo-display` | 34px → `2.125rem` | 700 | 50px → `3.125rem` |
| `Typography/Heading 1` | `typo-heading-1` | 22px → `1.375rem` | 400 | 34px → `2.125rem` |
| `Typography/Heading 2` | `typo-heading-2` | 20px → `1.25rem` | 400 | 28px → `1.75rem` |
| `Typography/Heading 3` | `typo-heading-3` | 19px → `1.1875rem` | 700 | 34px → `2.125rem` |
| `Typography/Heading 4` | `typo-heading-4` | 18px → `1.125rem` | 400 | 44px → `2.75rem` |
| `Typography/Body Large` | `typo-body-large` | 16px → `1rem` | 500 | 20px → `1.25rem` |
| `Typography/Body Base` | `typo-body-base` | 15px → `0.9375rem` | 500 | 22px → `1.375rem` |
| `Typography/Body Small` | `typo-body-small` | 14px → `0.875rem` | 400 | 20px → `1.25rem` |
| `Typography/Caption Base` | `typo-caption-base` | 13px → `0.8125rem` | 400 | 20px → `1.25rem` |
| `Typography/Caption Small` | `typo-caption-small` | 12px → `0.75rem` | 400 | 18px → `1.125rem` |

**사용 예시:**
```tsx
<h1 className="typo-display text-text-default">제목</h1>
<p className="typo-body-base text-text-secondary">본문</p>
<span className="typo-caption-small text-text-disabled">캡션</span>
```

## 스페이싱 (Spacing) — `src/tokens/spacing.tokens.css`

Figma 노드: `146:10144`, `155:5240`

### 기준 단위

| CSS 변수 | 값 | 의미 |
|----------|-----|------|
| `--spacing` | `0.0625rem` (1px) | Tailwind 숫자 유틸리티 기준 — `p-N` = `N px` |

Tailwind 숫자 유틸리티와 Figma scale/N 의 1:1 대응:

| Figma 변수 | 값(px) | Tailwind 클래스 |
|-----------|--------|----------------|
| `scale/1` | 1px | `p-1`, `m-1`, `gap-1` … |
| `scale/2` | 2px | `p-2`, `m-2`, `gap-2` … |
| `scale/4` | 4px | `p-4`, `m-4`, `gap-4` … |
| `scale/5` | 5px | `p-5`, `m-5`, `gap-5` … |
| `scale/6` | 6px | `p-6`, `m-6`, `gap-6` … |
| `scale/8` | 8px | `p-8`, `m-8`, `gap-8` … |
| `scale/10` | 10px | `p-10`, `m-10` … |
| `scale/11` | 11px | `p-11`, `m-11` … |
| `scale/12` | 12px | `p-12`, `m-12` … |
| `scale/13` | 13px | `p-13`, `m-13` … |
| `scale/15` | 15px | `p-15`, `m-15` … |
| `scale/16` | 16px | `p-16`, `m-16` … |
| `scale/20` | 20px | `p-20`, `m-20` … |
| `scale/24` | 24px | `p-24`, `m-24` … |
| `scale/25` | 25px | `p-25`, `m-25` … |
| `scale/26` | 26px | `p-26`, `m-26` … |
| `scale/30` | 30px | `p-30`, `m-30` … |
| `scale/50` | 50px | `p-50`, `m-50` … |

> 의미 기반 이름이 필요한 경우 `design-tokens.css`의 `--spacing-xs/sm/md/lg/xl` 토큰 사용.

### Border Radius (Primitive)

| Figma 변수 | CSS 변수 | 값 | Tailwind 클래스 |
|-----------|----------|----|----------------|
| `radius/1` | `--radius-1` | `0.0625rem` (1px) | `rounded-1` |
| `radius/2` | `--radius-2` | `0.125rem` (2px) | `rounded-2` |
| `radius/18` | `--radius-18` | `1.125rem` (18px) | `rounded-18` |

> 의미 기반 radius는 `design-tokens.css`의 `--radius-sm/md/lg/xl/full` 토큰 사용.

## 기타 (Shadow)
> Figma 파일에 shadow 변수 없음 — design-tokens.css의 --shadow-sm/md/lg 유지

---

## 변환 규칙 요약
- Figma 변수명 `/` → CSS `-` (예: `text/primary` → `--color-text-primary`)
- Primitive 팔레트: hex 값 직접 저장 (`*.tokens.css` 파일은 hook 검사 면제)
- Semantic 토큰: `var(--color-primitive)` 참조 — Primitive 값 변경 시 자동 전파
- 타이포그래피: 합성 값(font-size + line-height + weight)이므로 CSS 변수 대신 `@utility` 클래스로 생성
