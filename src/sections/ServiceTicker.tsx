import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { Sparkle } from '../components/ui/Sparkle'
import { sectionIds } from '../data/navigation'
import { services } from '../data/services'
import { cx } from '../lib/classNames'

/**
 * A band of the approved services moving sideways, from src/data/services.ts (nothing unrelated).
 * The second copy of the list only makes the loop seamless and is hidden from assistive technology.
 * Moving content that starts by itself needs a way to stop it, so there is a pause button (its label
 * changes between "Pause" and "Play"; it is not a pressed-state toggle). Resting the pointer on the
 * names pauses them too. For visitors who ask for reduced motion nothing moves: the band becomes a
 * still, wrapped list and the button is hidden (see styles/sections/ticker.css).
 */
export function ServiceTicker() {
  const [paused, setPaused] = useState(false)
  const loop = (hidden: boolean) => (
    <ul className="ticker-list" aria-hidden={hidden || undefined}>
      {services.map((service) => (
        <li key={service.id}>
          {service.title}
          <Sparkle className="ticker-spark" />
        </li>
      ))}
    </ul>
  )

  return (
    <section className={cx('ticker', paused && 'is-paused')} id={sectionIds.ticker} aria-label="Our cleaning services">
      <div className="ticker-viewport">
        <div className="ticker-track">
          {loop(false)}
          {loop(true)}
        </div>
      </div>
      <button
        type="button"
        className="ticker-toggle"
        aria-label={paused ? 'Play the scrolling list of services' : 'Pause the scrolling list of services'}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
      </button>
    </section>
  )
}
