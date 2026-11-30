import { ArrowUpRight } from 'lucide-react'
import { business } from '../../config/business'
import { phoneDisplay, phoneHref } from '../../lib/contact'

export function TopBar() {
  return (
    <div className="topline">
      <span><span className="topline-dot" /> Professional home deep cleaning in {business.city}</span>
      <a href={phoneHref}>Call {phoneDisplay} <ArrowUpRight size={14} /></a>
    </div>
  )
}
