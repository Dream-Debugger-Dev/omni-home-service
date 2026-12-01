const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/**
 * "2026-11-30" -> "30 Nov 2026". Plain string work on purpose: Intl and Date output can
 * differ between the build machine and a visitor's browser, which would break hydration.
 */
export function formatIsoDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  if (!year || !month || !day || month < 1 || month > 12) return iso
  return `${day} ${months[month - 1]} ${year}`
}
