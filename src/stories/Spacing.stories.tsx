import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Design Tokens/Spacing',
  parameters: { layout: 'padded' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/* ── Sub-components ──────────────────────────────────── */

function ScaleRow({ scale }: { scale: number }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '0.375rem 0',
        borderBottom: '0.0625rem solid var(--color-border-subtle)',
      }}
    >
      <span
        style={{
          fontSize: '0.8125rem',
          color: 'var(--color-text-secondary)',
          fontFamily: 'var(--font-mono)',
          flexShrink: 0,
          width: '4.5rem',
        }}
      >
        scale/{scale}
      </span>
      <span
        style={{
          fontSize: '0.75rem',
          color: 'var(--color-text-disabled)',
          fontFamily: 'var(--font-mono)',
          flexShrink: 0,
          width: '2.5rem',
        }}
      >
        {scale}px
      </span>
      {/* Bar: 4× magnified so small scale values remain visible */}
      <div
        style={{
          height: '1rem',
          borderRadius: 'var(--radius-sm)',
          flexShrink: 0,
          backgroundColor: 'var(--color-interactive-primary)',
          width: `calc(${scale} * 0.25rem)`,
        }}
      />
    </div>
  )
}

function SemanticRow({ name, variable, px }: { name: string; variable: string; px: number }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '0.375rem 0',
        borderBottom: '0.0625rem solid var(--color-border-subtle)',
      }}
    >
      <span
        style={{
          fontSize: '0.8125rem',
          color: 'var(--color-text-secondary)',
          fontFamily: 'var(--font-mono)',
          flexShrink: 0,
          width: '6.5rem',
        }}
      >
        {name}
      </span>
      <span
        style={{
          fontSize: '0.75rem',
          color: 'var(--color-text-disabled)',
          fontFamily: 'var(--font-mono)',
          flexShrink: 0,
          width: '3rem',
        }}
      >
        {px}px
      </span>
      <div
        style={{
          height: '1rem',
          borderRadius: 'var(--radius-sm)',
          flexShrink: 0,
          backgroundColor: 'var(--color-interactive-hover)',
          width: `var(${variable})`,
        }}
      />
    </div>
  )
}

/* ── Stories ─────────────────────────────────────────── */

export const Scale: Story = {
  name: 'Figma scale/* (1-px base)',
  render: () => (
    <div>
      <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-pretendard)', marginBottom: '1rem' }}>
        --spacing: 0.0625rem — Tailwind p-N = N px &nbsp;|&nbsp; 막대는 4× 배율 표시
      </p>
      <div>
        {[1, 2, 4, 5, 6, 8, 10, 11, 12, 13, 15, 16, 20, 24, 25, 26, 30, 50].map((s) => (
          <ScaleRow key={s} scale={s} />
        ))}
      </div>
    </div>
  ),
}

export const Semantic: Story = {
  name: 'Semantic 토큰 (의미 기반)',
  render: () => (
    <div>
      <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-pretendard)', marginBottom: '1rem' }}>
        design-tokens.css — --spacing-xs/sm/md/lg/xl/2xl/3xl
      </p>
      <div>
        {[
          { name: '--spacing-xs',  variable: '--spacing-xs',  px: 4  },
          { name: '--spacing-sm',  variable: '--spacing-sm',  px: 8  },
          { name: '--spacing-md',  variable: '--spacing-md',  px: 16 },
          { name: '--spacing-lg',  variable: '--spacing-lg',  px: 24 },
          { name: '--spacing-xl',  variable: '--spacing-xl',  px: 32 },
          { name: '--spacing-2xl', variable: '--spacing-2xl', px: 48 },
          { name: '--spacing-3xl', variable: '--spacing-3xl', px: 64 },
        ].map((r) => (
          <SemanticRow key={r.variable} {...r} />
        ))}
      </div>
    </div>
  ),
}
