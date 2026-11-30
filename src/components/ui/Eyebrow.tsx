import type { ReactNode } from 'react'
import { cx } from '../../lib/classNames'

type EyebrowProps = {
  children: ReactNode
  as?: 'p' | 'div'
  light?: boolean
  line?: boolean
}

/** Small uppercase label above a heading. */
export function Eyebrow({ children, as: Tag = 'p', light = false, line = true }: EyebrowProps) {
  return (
    <Tag className={cx('eyebrow', light && 'eyebrow-light')}>
      {line && <span className="eyebrow-line" />}
      {line && ' '}
      {children}
    </Tag>
  )
}
