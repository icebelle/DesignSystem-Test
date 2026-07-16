/* ── Asset imports ─────────────────────────────────── */
import imgService              from '../../assets/icons/service.svg'
import imgSearch               from '../../assets/icons/search.svg'
import imgFolder               from '../../assets/icons/folder.svg'
import imgStateLeft            from '../../assets/icons/stateLeft.svg'
import imgHamburger            from '../../assets/icons/hamburger.svg'
import imgPlus                 from '../../assets/icons/plus.svg'
import imgDoorayS              from '../../assets/icons/doorayS.svg'
import imgComputeInstanceSBlue from '../../assets/icons/computeInstanceSBlue.svg'
import imgColorDefault         from '../../assets/icons/colorDefault.svg'
import imgComputeImageS        from '../../assets/icons/computeImageS.svg'
import imgComputeAutoScaleS    from '../../assets/icons/computeAutoScaleS.svg'
import imgCloudtrailS          from '../../assets/icons/cloudtrailS.svg'
import imgOnlineContactS       from '../../assets/icons/onlineContactS.svg'
import imgSetting              from '../../assets/icons/setting.svg'
import imgWorkplaceErpS        from '../../assets/icons/workplaceErpS.svg'
import imgCompany              from '../../assets/icons/company.svg'
import imgLock                 from '../../assets/icons/lock.svg'
import imgChevronRight         from '../../assets/icons/chevronRight.svg'
import imgChevronLeft          from '../../assets/icons/chevronLeft.svg'
import imgChevronDoubleLeft    from '../../assets/icons/chevronDoubleLeft.svg'
import imgChevronDoubleRight   from '../../assets/icons/chevronDoubleRight.svg'
import imgArrowDown            from '../../assets/icons/arrowDown.svg'
import imgArrowUp              from '../../assets/icons/arrowUp.svg'
import imgDelete               from '../../assets/icons/delete.svg'
import imgNoticeIcon           from '../../assets/icons/noticeIcon.svg'

/* ── Icon registry ─────────────────────────────────── */
const ICONS = {
  service:              imgService,
  search:               imgSearch,
  folder:               imgFolder,
  stateLeft:            imgStateLeft,
  hamburger:            imgHamburger,
  plus:                 imgPlus,
  doorayS:              imgDoorayS,
  computeInstanceSBlue: imgComputeInstanceSBlue,
  colorDefault:         imgColorDefault,
  computeImageS:        imgComputeImageS,
  computeAutoScaleS:    imgComputeAutoScaleS,
  cloudtrailS:          imgCloudtrailS,
  onlineContactS:       imgOnlineContactS,
  setting:              imgSetting,
  workplaceErpS:        imgWorkplaceErpS,
  company:              imgCompany,
  lock:                 imgLock,
  chevronRight:         imgChevronRight,
  chevronLeft:          imgChevronLeft,
  chevronDoubleLeft:    imgChevronDoubleLeft,
  chevronDoubleRight:   imgChevronDoubleRight,
  arrowDown:            imgArrowDown,
  arrowUp:              imgArrowUp,
  delete:               imgDelete,
  noticeIcon:           imgNoticeIcon,
} as const

export type IconName = keyof typeof ICONS
export const ICON_NAMES = Object.keys(ICONS) as IconName[]

/* ── Size tokens (spacing scale: --spacing = 0.0625rem) ── */
const SIZE_CLASSES = {
  sm: 'w-16 h-16',
  md: 'w-20 h-20',
  lg: 'w-24 h-24',
} as const

/* ── Props ─────────────────────────────────────────── */
export interface IconProps {
  /** 아이콘 이름 */
  name: IconName
  /** 크기 — sm(w-16) | md(w-20, 기본값) | lg(w-24) */
  size?: keyof typeof SIZE_CLASSES
  /** 접근성 레이블 — 지정 시 role="img" 적용 */
  label?: string
  className?: string
}

/* ── Component ─────────────────────────────────────── */
export function Icon({ name, size = 'md', label, className = '' }: IconProps) {
  return (
    <span
      className={`inline-flex shrink-0 ${SIZE_CLASSES[size]}${className ? ` ${className}` : ''}`}
      role={label ? 'img' : 'presentation'}
      aria-label={label}
    >
      <img src={ICONS[name]} alt="" className="w-full h-full object-contain" />
    </span>
  )
}
