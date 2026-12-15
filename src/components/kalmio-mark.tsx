type KalmioMarkProps = {
  className?: string;
};

export function KalmioMark({ className = "size-9" }: KalmioMarkProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      <rect x="1" y="1" width="38" height="38" rx="12" fill="var(--primary)" />
      <path
        d="M14 10v20m0-10 13-10m-13 10 13 10"
        stroke="var(--primary-foreground)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
