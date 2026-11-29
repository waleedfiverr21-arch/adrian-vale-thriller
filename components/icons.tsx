export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M16 1v9m0 12v9M1 16h9m12 0h9"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </svg>
  );
}
export function BookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <path
        d="M3 4h6a4 4 0 0 1 3 2v15a4 4 0 0 0-3-2H3V4Zm18 0h-6a4 4 0 0 0-3 2v15a4 4 0 0 1 3-2h6V4Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="6" />
      <path d="m15 15 6 6" />
    </svg>
  );
}
