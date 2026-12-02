import { createLucideIcon } from 'lucide-react'

/**
 * A striped rug with fringe along one end.
 * lucide-react has no carpet icon (its grid icon reads as a table), so this one is drawn with
 * lucide's own icon builder: same 24px grid, stroke and props as the rest of the set. Fringe on
 * one end only is deliberate: a rug with pins on both ends reads as a microchip.
 */
export const CarpetIcon = createLucideIcon('Carpet', [
  ['rect', { x: '3', y: '4', width: '18', height: '12', rx: '1.2', key: 'rug-body' }],
  ['path', { d: 'M6.5 8h11M6.5 12h11', key: 'rug-bands' }],
  ['path', { d: 'M5.5 16v4M8.75 16v4M12 16v4M15.25 16v4M18.5 16v4', key: 'rug-fringe' }],
])
