import { cx } from '../../lib/classNames'

type WordmarkProps = {
  className?: string
  label?: string
  onClick?: () => void
}

/** Temporary typographic wordmark. Not a final logo (see docs/design/DESIGN_SYSTEM.md). */
export function Wordmark({ className, label, onClick }: WordmarkProps) {
  return (
    <a className={cx('wordmark', className)} href="#top" aria-label={label} onClick={onClick}>
      <span className="wordmark-symbol" aria-hidden="true"><span /><span /><span /></span>
      <span>omni<span className="wordmark-light">.</span><small>HOME SERVICE</small></span>
    </a>
  )
}
