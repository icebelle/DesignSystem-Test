import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useState } from 'react'
import { Modal } from './components/Modal/Modal'
import { Button } from './components/Button/Button'
import { Icon } from './components/Icon/Icon'

function HomePage() {
  return (
    <main className="mx-auto max-w-screen-lg px-6 py-8">
      <p className="text-content-muted">
        Figma → 토큰 → 컴포넌트 파이프라인
      </p>
      <Link to="/modal" className="mt-4 inline-block text-primary underline">
        /modal 페이지로 이동
      </Link>
    </main>
  )
}

function ModalPage() {
  const [open, setOpen] = useState(true)
  return (
    <main className="flex items-center justify-center min-h-screen bg-surface-elevated">
      {!open && (
        <Button variant="primary" size="lg" onClick={() => setOpen(true)}>
          Server Security Check 열기
        </Button>
      )}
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
        <StepIndicator />
        <PaymentSection />
      </Modal>
    </main>
  )
}

/* ── Server Security Check 내부 컴포넌트 ──────────── */
function StepIndicator() {
  return (
    <div className="relative h-133 border-b border-border">
      <div className="absolute top-32 left-1/2 -translate-x-1/2 flex items-center">
        <StepBadge step={1} label="결제 수단 등록" active />
        <div className="w-90 h-px bg-surface-overlay" />
        <StepBadge step={2} label="조직/프로젝트 확인" active={false} />
      </div>
    </div>
  )
}

function StepBadge({ step, label, active }: { step: number; label: string; active: boolean }) {
  return (
    <div className="flex flex-col gap-10 items-center w-98">
      <div className={[
        'size-46 rounded-full flex items-center justify-center',
        active ? 'bg-primary' : 'bg-surface-overlay',
      ].join(' ')}>
        <span className={['font-sans text-lg font-normal', active ? 'text-on-primary' : 'text-content'].join(' ')}>
          {step}
        </span>
      </div>
      <span className="font-sans text-xs text-content text-center w-full">{label}</span>
    </div>
  )
}

const NOTICES = [
  '팝업이 차단된 경우, "팝업을 항상 허용" 옵션을 열어주신 후 결제 수단 추가/변경을 부탁드립니다.',
  '팝업이 차단된 결제 수단은 NHN Cloud 서비스를 이용하기 위해 반드시 등록해야 합니다.',
  '결제 수단은 NHN Cloud 서비스를 이용하기 위해 반드시 등록해야 합니다.',
  '동일한 결제 수단은 최대 3개의 계정에 등록할 수 있습니다.',
] as const

function PaymentSection() {
  return (
    <div className="flex flex-col gap-5 pt-24 pb-10">
      <p className="font-sans text-sm font-medium text-content">결제 수단</p>
      <ul className="flex flex-col">
        {NOTICES.map((text, i) => (
          <li key={i} className="flex items-center gap-5 min-h-32">
            <span className="flex items-center h-32 shrink-0">
              <NoticeIcon />
            </span>
            <span className="font-sans text-xs text-content-muted py-6">{text}</span>
          </li>
        ))}
      </ul>
      <div className="border border-border flex items-center justify-center py-33">
        <button
          type="button"
          aria-label="결제 수단 추가"
          className="flex items-center justify-center h-40 px-10 rounded-full bg-surface-elevated"
        >
          <PlusIcon />
        </button>
      </div>
    </div>
  )
}

function NoticeIcon() {
  return <Icon name="noticeIcon" size="sm" className="size-13" />
}

function PlusIcon() {
  return <Icon name="plus" size="md" />
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-surface text-content">
        <header className="border-b border-border">
          <div className="mx-auto max-w-screen-lg px-6 py-4">
            <h1 className="text-xl font-semibold text-primary">
              Design System Harness
            </h1>
          </div>
        </header>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/modal" element={<ModalPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
