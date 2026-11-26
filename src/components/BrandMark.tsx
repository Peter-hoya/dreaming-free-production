export function BrandMark() {
  return (
    <svg
      className="brand-mark-svg"
      width="28"
      height="28"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="nuvio-mark-grad" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#941955" />
          <stop offset="100%" stopColor="#680a38" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#nuvio-mark-grad)" />
      <path d="M18 46V18h7.4l13.2 17.6V18H46v28h-7.2L25.4 28.2V46H18Z" fill="#fcf6f3" />
      <circle cx="46" cy="18" r="3.4" fill="#f2dace" />
    </svg>
  );
}
