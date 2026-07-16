import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Design Tokens/Elevation',
  parameters: { layout: 'padded' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/* ── Sub-components ──────────────────────────────────── */

function ElevationCard({
  shadowToken,
  token,
  description,
}: {
  shadowToken: string
  token: string
  description: string
}) {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-bg-canvas)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.5rem',
        boxShadow: `var(${shadowToken})`,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
      }}
    >
      <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--color-text-default)', fontFamily: 'var(--font-pretendard)', margin: 0 }}>
        {token}
      </p>
      <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)', margin: 0 }}>
        box-shadow: var({token})
      </p>
      <p style={{ fontSize: '0.75rem', color: 'var(--color-text-disabled)', fontFamily: 'var(--font-pretendard)', margin: 0 }}>
        {description}
      </p>
    </div>
  )
}

/* ── Stories ─────────────────────────────────────────── */

export const Shadows: Story = {
  name: '그림자 토큰',
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '2.5rem',
        padding: '2rem',
        borderRadius: 'var(--radius-xl)',
        backgroundColor: 'var(--color-bg-subtle)',
      }}
    >
      <ElevationCard
        shadowToken="--shadow-sm"
        token="--shadow-sm"
        description="카드, 드롭다운 등 낮은 고도"
      />
      <ElevationCard
        shadowToken="--shadow-md"
        token="--shadow-md"
        description="모달, 팝오버 등 중간 고도"
      />
      <ElevationCard
        shadowToken="--shadow-lg"
        token="--shadow-lg"
        description="토스트, 다이얼로그 등 높은 고도"
      />
    </div>
  ),
}

export const Comparison: Story = {
  name: '비교 (나란히)',
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '2rem',
        padding: '2rem',
        borderRadius: 'var(--radius-xl)',
        backgroundColor: 'var(--color-bg-subtle)',
      }}
    >
      {(['--shadow-sm', '--shadow-md', '--shadow-lg'] as const).map((token) => (
        <div
          key={token}
          style={{
            backgroundColor: 'var(--color-bg-canvas)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            boxShadow: `var(${token})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)' }}>
            {token}
          </span>
        </div>
      ))}
    </div>
  ),
}
