/** Small four-point sparkle, echoing the sparkles in the Omni logo. Decorative only. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M12 0c.7 6.2 2.9 10.4 12 12-9.1 1.6-11.3 5.8-12 12-.7-6.2-2.9-10.4-12-12C9.1 10.4 11.3 6.2 12 0Z" />
    </svg>
  )
}
