import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Design Tokens/Radius',
  parameters: { layout: 'padded' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/* ── Sub-components ──────────────────────────────────── */

function RadiusBox({
  radiusToken,
  label,
  token,
  value,
}: {
  radiusToken: string
  label: string
  token: string
  value: string
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.5rem' }}>
      <div
        style={{
          width: '5rem',
          height: '5rem',
          borderRadius: `var(${radiusToken})`,
          border: '0.125rem solid var(--color-interactive-primary)',
          backgroundColor: 'var(--color-interactive-light)',
        }}
      />
      <div>
        <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-text-default)', fontFamily: 'var(--font-pretendard)', margin: 0 }}>
          {label}
        </p>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)', margin: '0.125rem 0' }}>
          {token}
        </p>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-disabled)', fontFamily: 'var(--font-mono)', margin: 0 }}>
          {value}
        </p>
      </div>
    </div>
  )
}

/* ── Stories ─────────────────────────────────────────── */

export const Primitive: Story = {
  name: 'Primitive (Figma radius/*)',
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
      <RadiusBox radiusToken="--radius-1"  label="rounded-1"  token="--radius-1"  value="0.0625rem" />
      <RadiusBox radiusToken="--radius-2"  label="rounded-2"  token="--radius-2"  value="0.125rem"  />
      <RadiusBox radiusToken="--radius-18" label="rounded-18" token="--radius-18" value="1.125rem"  />
    </div>
  ),
}

export const Semantic: Story = {
  name: 'Semantic (의미 기반)',
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
      <RadiusBox radiusToken="--radius-sm"   label="rounded-sm"   token="--radius-sm"   value="0.25rem"  />
      <RadiusBox radiusToken="--radius-md"   label="rounded-md"   token="--radius-md"   value="0.375rem" />
      <RadiusBox radiusToken="--radius-lg"   label="rounded-lg"   token="--radius-lg"   value="0.5rem"   />
      <RadiusBox radiusToken="--radius-xl"   label="rounded-xl"   token="--radius-xl"   value="0.75rem"  />
      <RadiusBox radiusToken="--radius-full" label="rounded-full" token="--radius-full" value="9999rem"  />
    </div>
  ),
}

// Pixel reference values for display only (numbers interpolated in JSX)
const COMPARISON = [
  { radiusToken: 'none',          label: 'none', px: 0   },
  { radiusToken: '--radius-sm',   label: 'sm',   px: 4   },
  { radiusToken: '--radius-md',   label: 'md',   px: 6   },
  { radiusToken: '--radius-lg',   label: 'lg',   px: 8   },
  { radiusToken: '--radius-xl',   label: 'xl',   px: 12  },
  { radiusToken: '--radius-18',   label: '18',   px: 18  },
  { radiusToken: '--radius-full', label: 'full', px: 9999 },
]

export const Comparison: Story = {
  name: '비교 (나란히)',
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'flex-end' }}>
      {COMPARISON.map(({ radiusToken, label, px }) => (
        <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <div
            style={{
              width: '3rem',
              height: '3rem',
              borderRadius: radiusToken === 'none' ? '0' : `var(${radiusToken})`,
              border: '0.125rem solid var(--color-interactive-primary)',
              backgroundColor: 'var(--color-interactive-light)',
            }}
          />
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)' }}>
            {label}
          </span>
          <span style={{ fontSize: '0.6875rem', color: 'var(--color-text-disabled)', fontFamily: 'var(--font-mono)' }}>
            {px}px
          </span>
        </div>
      ))}
    </div>
  ),
}
