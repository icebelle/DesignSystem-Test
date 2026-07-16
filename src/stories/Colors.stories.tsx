import type { Meta, StoryObj } from '@storybook/react'

const meta = {
  title: 'Design Tokens/Colors',
  parameters: { layout: 'padded' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/* ── Sub-components ──────────────────────────────────── */

function Swatch({ label, variable }: { label: string; variable: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.375rem 0' }}>
      <div
        style={{
          width: '3rem',
          height: '3rem',
          flexShrink: 0,
          borderRadius: 'var(--radius-md)',
          border: '0.0625rem solid var(--color-border-subtle)',
          backgroundColor: `var(${variable})`,
        }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.125rem' }}>
        <span
          style={{
            fontSize: '0.8125rem',
            fontWeight: 600,
            color: 'var(--color-text-default)',
            fontFamily: 'var(--font-pretendard)',
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontSize: '0.75rem',
            color: 'var(--color-text-secondary)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {variable}
        </span>
      </div>
    </div>
  )
}

function Section({ title, tokens }: { title: string; tokens: { label: string; variable: string }[] }) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <h3
        style={{
          fontSize: '0.9375rem',
          fontWeight: 600,
          color: 'var(--color-text-default)',
          borderBottom: '0.0625rem solid var(--color-border-subtle)',
          paddingBottom: '0.375rem',
          marginBottom: '0.5rem',
          fontFamily: 'var(--font-pretendard)',
        }}
      >
        {title}
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.25rem' }}>
        {tokens.map((t) => (
          <Swatch key={t.variable} {...t} />
        ))}
      </div>
    </div>
  )
}

/* ── Data ────────────────────────────────────────────── */

const PRIMITIVE_GROUPS = [
  {
    title: 'Static',
    tokens: [
      { label: 'static/white', variable: '--color-static-white' },
      { label: 'static/black', variable: '--color-static-black' },
    ],
  },
  {
    title: 'Blue',
    tokens: [100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => ({
      label: `blue/${n}`,
      variable: `--color-blue-${n}`,
    })),
  },
  {
    title: 'Neutral',
    tokens: [100, 200, 300, 400, 500, 600, 700, 800, 850, 900].map((n) => ({
      label: `neutral/${n}`,
      variable: `--color-neutral-${n}`,
    })),
  },
  {
    title: 'Red',
    tokens: [100, 200, 300, 500, 700].map((n) => ({
      label: `red/${n}`,
      variable: `--color-red-${n}`,
    })),
  },
  {
    title: 'Green',
    tokens: [100, 200, 300, 500, 700].map((n) => ({
      label: `green/${n}`,
      variable: `--color-green-${n}`,
    })),
  },
  {
    title: 'Purple',
    tokens: [100, 200, 300, 500, 700].map((n) => ({
      label: `purple/${n}`,
      variable: `--color-purple-${n}`,
    })),
  },
]

const SEMANTIC_GROUPS = [
  {
    title: 'Text',
    tokens: ['default', 'primary', 'secondary', 'disabled'].map((k) => ({
      label: `text/${k}`,
      variable: `--color-text-${k}`,
    })),
  },
  {
    title: 'Background',
    tokens: ['canvas', 'surface', 'subtle', 'muted', 'inverse'].map((k) => ({
      label: `bg/${k}`,
      variable: `--color-bg-${k}`,
    })),
  },
  {
    title: 'Border',
    tokens: ['subtle', 'default', 'medium', 'strong', 'primary', 'caution', 'inverse'].map((k) => ({
      label: `border/${k}`,
      variable: `--color-border-${k}`,
    })),
  },
  {
    title: 'Icon',
    tokens: ['default', 'subtle', 'accent', 'on-white', 'tertiary'].map((k) => ({
      label: `icon/${k}`,
      variable: `--color-icon-${k}`,
    })),
  },
  {
    title: 'Interactive',
    tokens: ['primary', 'hover', 'light'].map((k) => ({
      label: `interactive/${k}`,
      variable: `--color-interactive-${k}`,
    })),
  },
  {
    title: 'Status',
    tokens: [
      'critical', 'critical-surface',
      'success', 'success-surface',
      'urgent', 'urgent-surface',
      'info', 'info-surface',
    ].map((k) => ({ label: `status/${k}`, variable: `--color-status-${k}` })),
  },
  {
    title: 'Fill',
    tokens: [
      'default', 'white',
      'primary-01', 'primary-02',
      'secondary-01', 'secondary-02',
      'tertiary-01', 'subtle', 'muted',
    ].map((k) => ({ label: `fill/${k}`, variable: `--color-fill-${k}` })),
  },
]

/* ── Stories ─────────────────────────────────────────── */

export const Primitive: Story = {
  name: 'Primitive 팔레트',
  render: () => (
    <div>
      {PRIMITIVE_GROUPS.map((g) => (
        <Section key={g.title} {...g} />
      ))}
    </div>
  ),
}

export const Semantic: Story = {
  name: 'Semantic 토큰',
  render: () => (
    <div>
      {SEMANTIC_GROUPS.map((g) => (
        <Section key={g.title} {...g} />
      ))}
    </div>
  ),
}
