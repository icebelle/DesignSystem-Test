import type { Meta, StoryObj } from '@storybook/react'
import type { CSSProperties } from 'react'

const meta = {
  title: 'Design Tokens/Typography',
  parameters: { layout: 'padded' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/* ── Token map (mirrors typography.tokens.css @utility values) ─ */

const TYPO: Record<string, CSSProperties> = {
  display:        { fontSize: '2.125rem', fontWeight: 700, lineHeight: '3.125rem' },
  'heading-1':    { fontSize: '1.375rem', fontWeight: 400, lineHeight: '2.125rem' },
  'heading-2':    { fontSize: '1.25rem',  fontWeight: 400, lineHeight: '1.75rem'  },
  'heading-3':    { fontSize: '1.1875rem',fontWeight: 700, lineHeight: '2.125rem' },
  'heading-4':    { fontSize: '1.125rem', fontWeight: 400, lineHeight: '2.75rem'  },
  'body-large':   { fontSize: '1rem',     fontWeight: 500, lineHeight: '1.25rem'  },
  'body-base':    { fontSize: '0.9375rem',fontWeight: 500, lineHeight: '1.375rem' },
  'body-small':   { fontSize: '0.875rem', fontWeight: 400, lineHeight: '1.25rem'  },
  'caption-base': { fontSize: '0.8125rem',fontWeight: 400, lineHeight: '1.25rem'  },
  'caption-small':{ fontSize: '0.75rem',  fontWeight: 400, lineHeight: '1.125rem' },
}

// size/weight/lh are raw numbers (px) used only as display labels
const TYPO_TOKENS = [
  { key: 'display',       label: 'Display',       size: 34, weight: 700, lh: 50 },
  { key: 'heading-1',     label: 'Heading 1',     size: 22, weight: 400, lh: 34 },
  { key: 'heading-2',     label: 'Heading 2',     size: 20, weight: 400, lh: 28 },
  { key: 'heading-3',     label: 'Heading 3',     size: 19, weight: 700, lh: 34 },
  { key: 'heading-4',     label: 'Heading 4',     size: 18, weight: 400, lh: 44 },
  { key: 'body-large',    label: 'Body Large',    size: 16, weight: 500, lh: 20 },
  { key: 'body-base',     label: 'Body Base',     size: 15, weight: 500, lh: 22 },
  { key: 'body-small',    label: 'Body Small',    size: 14, weight: 400, lh: 20 },
  { key: 'caption-base',  label: 'Caption Base',  size: 13, weight: 400, lh: 20 },
  { key: 'caption-small', label: 'Caption Small', size: 12, weight: 400, lh: 18 },
]

/* ── Sub-components ──────────────────────────────────── */

function TypoRow({ tokenKey, label, size, weight, lh }: {
  tokenKey: string; label: string; size: number; weight: number; lh: number
}) {
  const typoStyle = TYPO[tokenKey]
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: '1.5rem',
        padding: '1rem 0',
        borderBottom: '0.0625rem solid var(--color-border-subtle)',
      }}
    >
      <div style={{ flexShrink: 0, width: '7rem' }}>
        <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-text-primary)', fontFamily: 'var(--font-pretendard)', marginBottom: '0.25rem' }}>
          {label}
        </p>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)' }}>
          .typo-{tokenKey}
        </p>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-disabled)', fontFamily: 'var(--font-mono)', marginTop: '0.125rem' }}>
          {size}px / {weight} / {lh}px
        </p>
      </div>
      <p
        style={{
          ...typoStyle,
          color: 'var(--color-text-default)',
          fontFamily: 'var(--font-pretendard)',
          margin: 0,
        }}
      >
        가나다라마바사 Design System
      </p>
    </div>
  )
}

/* ── Stories ─────────────────────────────────────────── */

export const AllStyles: Story = {
  name: '전체 타이포그래피 스타일',
  render: () => (
    <div>
      <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-pretendard)', marginBottom: '1.25rem' }}>
        font-family: Pretendard variable (--font-pretendard)
      </p>
      <div>
        {TYPO_TOKENS.map((t) => (
          <TypoRow key={t.key} tokenKey={t.key} label={t.label} size={t.size} weight={t.weight} lh={t.lh} />
        ))}
      </div>
    </div>
  ),
}

export const Korean: Story = {
  name: '한글 샘플',
  render: () => (
    <article style={{ color: 'var(--color-text-default)', fontFamily: 'var(--font-pretendard)' }}>
      <p style={{ ...TYPO['display'],    marginBottom: '1rem'   }}>디자인 시스템</p>
      <p style={{ ...TYPO['heading-1'], marginBottom: '0.75rem' }}>제목 1단계 — 서비스 이름</p>
      <p style={{ ...TYPO['heading-2'], marginBottom: '0.75rem' }}>제목 2단계 — 섹션 제목</p>
      <p style={{ ...TYPO['body-base'], color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
        본문 텍스트는 가독성을 최우선으로 합니다. 줄 간격과 자간이 최적화되어 있으며
        긴 문단에서도 편안한 읽기 경험을 제공합니다.
      </p>
      <p style={{ ...TYPO['caption-base'], color: 'var(--color-text-disabled)' }}>
        캡션 — 보조 정보 및 레이블
      </p>
    </article>
  ),
}
