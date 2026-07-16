import type { Meta, StoryObj } from '@storybook/react'
import { Icon, ICON_NAMES } from './Icon'

const meta = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { name: 'search' as const, size: 'md' as const },
  argTypes: {
    name: {
      control: 'select',
      options: ICON_NAMES,
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
    },
    label: { control: 'text' },
  },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: '기본',
  args: { name: 'search', size: 'md' },
}

export const Sizes: Story = {
  name: '크기 비교',
  render: () => (
    <div className="flex items-center gap-32">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} className="flex flex-col items-center gap-8">
          <Icon name="search" size={size} />
          <span
            className="typo-caption-small"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {size}
          </span>
        </div>
      ))}
    </div>
  ),
}

export const Gallery: Story = {
  name: '아이콘 갤러리',
  render: () => (
    <div className="grid grid-cols-5 gap-12">
      {ICON_NAMES.map((name) => (
        <div
          key={name}
          className="flex flex-col items-center gap-8 p-12 rounded-2 border border-border-subtle"
        >
          <Icon name={name} size="md" />
          <span
            className="typo-caption-small text-center w-full"
            style={{ color: 'var(--color-text-secondary)', overflowWrap: 'break-word' }}
          >
            {name}
          </span>
        </div>
      ))}
    </div>
  ),
}
