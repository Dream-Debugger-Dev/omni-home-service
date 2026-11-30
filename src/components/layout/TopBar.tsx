import { ArrowUpRight } from 'lucide-react'
import { phoneHref } from '../../lib/contact'

export function TopBar() {
  return (
    <div className="topline">
      <span><span className="topline-dot" /> A little more care for the spaces you call yours</span>
      <a href={phoneHref}>Speak with our team <ArrowUpRight size={13} /></a>
    </div>
  )
}
