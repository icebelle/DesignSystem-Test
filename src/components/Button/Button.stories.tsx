import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary'],
      description: '버튼 유형',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: '버튼 크기',
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 여부',
    },
    children: {
      control: 'text',
      description: '버튼 레이블',
    },
    leadingIcon: {
      control: 'select',
      options: [undefined, 'plus', 'search', 'setting', 'delete'],
      description: '앞 아이콘',
    },
    trailingIcon: {
      control: 'select',
      options: [undefined, 'chevronRight', 'chevronLeft', 'arrowDown'],
      description: '뒤 아이콘',
    },
  },
  args: {
    children: '추가',
    variant: 'primary',
    size: 'md',
  },
}
export default meta

type Story = StoryObj<typeof Button>

/* ── 기본 스토리 ──────────────────────────────────── */
export const Primary: Story = {
  args: { variant: 'primary' },
}

export const Secondary: Story = {
  args: { variant: 'secondary' },
}

export const Tertiary: Story = {
  args: { variant: 'tertiary' },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const WithLeadingIcon: Story = {
  args: { leadingIcon: 'plus', children: '추가' },
}

export const WithTrailingIcon: Story = {
  args: { trailingIcon: 'chevronRight', children: '다음' },
}

/* ── 전체 변형 매트릭스 ─────────────────────────── */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-md">
      {(['lg', 'md', 'sm'] as const).map(size => (
        <div key={size} className="flex flex-wrap gap-sm items-center">
          {(['primary', 'secondary', 'tertiary'] as const).map(variant => (
            <Button key={variant} size={size} variant={variant}>
              {variant} / {size}
            </Button>
          ))}
        </div>
      ))}
    </div>
  ),
}

export const AllDisabled: Story = {
  render: () => (
    <div className="flex flex-wrap gap-sm items-center">
      {(['primary', 'secondary', 'tertiary'] as const).map(variant => (
        <Button key={variant} variant={variant} size="md" disabled>
          {variant}
        </Button>
      ))}
    </div>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-sm items-center">
      <Button variant="primary" size="md" leadingIcon="plus">추가</Button>
      <Button variant="secondary" size="md" trailingIcon="chevronRight">다음</Button>
      <Button variant="tertiary" size="md" leadingIcon="search" trailingIcon="arrowDown">검색</Button>
      <Button variant="primary" size="lg" leadingIcon="plus" trailingIcon="chevronRight">항목 추가</Button>
    </div>
  ),
}
