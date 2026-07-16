import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Modal } from './Modal'
import { Button } from '../Button/Button'
import { Icon } from '../Icon/Icon'

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    isOpen:  { control: 'boolean' },
    title:   { control: 'text' },
    onClose: { action: 'closed' },
  },
}
export default meta

type Story = StoryObj<typeof Modal>

/* ── 기본 모달 ─────────────────────────────────────── */
export const Default: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>모달 열기</Button>
        <Modal
          {...args}
          isOpen={open}
          onClose={() => setOpen(false)}
          title="기본 모달"
          footer={
            <>
              <Button variant="secondary" size="lg" onClick={() => setOpen(false)}>취소</Button>
              <Button variant="primary"   size="lg" onClick={() => setOpen(false)}>확인</Button>
            </>
          }
        >
          <p className="font-sans text-xs text-content-muted py-lg">
            모달 본문 영역입니다. children으로 원하는 콘텐츠를 전달하세요.
          </p>
        </Modal>
      </>
    )
  },
}

/* ── Server Security Check (Figma 원본 재현) ────────── */

/* 스텝 배지 — size-46: 46 × 0.0625rem = 2.875rem */
function StepBadge({ step, label, active }: { step: number; label: string; active: boolean }) {
  return (
    <div className="flex flex-col gap-10 items-center w-98">
      <div
        className={[
          'size-46 rounded-full flex items-center justify-center',
          active ? 'bg-primary' : 'bg-surface-overlay',
        ].join(' ')}
      >
        <span
          className={[
            'font-sans text-lg font-normal',
            active ? 'text-on-primary' : 'text-content',
          ].join(' ')}
        >
          {step}
        </span>
      </div>
      <span className="font-sans text-xs text-content text-center w-full">{label}</span>
    </div>
  )
}

/* 안내 행 */
function NoticeRow({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-5 min-h-32">
      <div className="flex items-center h-32 shrink-0">
        <Icon name="noticeIcon" size="sm" className="size-13" />
      </div>
      <p className="font-sans text-xs text-content-muted whitespace-nowrap py-6">{text}</p>
    </div>
  )
}

export const ServerSecurityCheck: Story = {
  render: () => {
    const [open, setOpen] = useState(true)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Server Security Check 열기</Button>
        <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Server Security Check"
          footer={
            <>
              <Button variant="secondary" size="lg" onClick={() => setOpen(false)}>취소</Button>
              <Button variant="primary"   size="lg" onClick={() => setOpen(false)}>다음</Button>
            </>
          }
        >
          {/* 스텝 인디케이터 — h-133: 133 × 0.0625rem = 8.3125rem ≈ 133 scale units */}
          <div className="relative h-133 border-b border-border">
            <div className="absolute top-32 left-1/2 -translate-x-1/2 flex items-center">
              <StepBadge step={1} label="결제 수단 등록"    active />
              <div className="w-90 h-px bg-surface-overlay" />
              <StepBadge step={2} label="조직/프로젝트 확인" active={false} />
            </div>
          </div>

          {/* 결제 수단 섹션 */}
          <div className="flex flex-col gap-5 pt-24 pb-10">
            <p className="font-sans text-sm font-medium text-content">결제 수단</p>

            {/* 안내 목록 */}
            <div className="flex flex-col">
              <NoticeRow text={`팝업이 차단된 경우, "팝업을 항상 허용" 옵션을 열어주신 후 결제 수단 추가/변경을 부탁드립니다.`} />
              <NoticeRow text="팝업이 차단된 결제 수단은 NHN Cloud 서비스를 이용하기 위해 반드시 등록해야 합니다." />
              <NoticeRow text="결제 수단은 NHN Cloud 서비스를 이용하기 위해 반드시 등록해야 합니다." />
              <NoticeRow text="동일한 결제 수단은 최대 3개의 계정에 등록할 수 있습니다." />
            </div>

            {/* 카드 추가 플레이스홀더 */}
            <div className="border border-border flex items-center justify-center py-33">
              <div className="flex items-center bg-surface-elevated rounded-full px-10 h-40">
                <Icon name="plus" size="md" />
              </div>
            </div>
          </div>
        </Modal>
      </>
    )
  },
}
