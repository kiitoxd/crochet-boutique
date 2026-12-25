export function StarAccent({ className = '' }: { className?: string }) {
  return (
    <svg className={`star-accent ${className}`} viewBox="0 0 24 24" width="1em" height="1em" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
