export function OliveBranchSVG({
  className = 'w-28 h-28 text-[#657044]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 104C46 84 94 56 168 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M44 84C35 66 36 47 46 38C55 47 56 66 44 84Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M66 72C76 86 92 92 104 88C96 74 82 68 66 72Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M84 61C77 43 80 25 91 16C100 26 98 44 84 61Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M110 47C121 61 138 66 151 61C142 47 126 42 110 47Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M126 39C123 24 128 11 139 6C145 16 141 29 126 39Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <circle cx="57" cy="79" r="4.5" fill="currentColor" fillOpacity="0.28" />
      <circle cx="101" cy="54" r="4" fill="currentColor" fillOpacity="0.28" />
    </svg>
  );
}

export function BrandMark({
  className = 'h-7 w-7 text-[#651F1D]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 27H31"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M8 27V19C8 13.477 12.477 9 18 9C23.523 9 28 13.477 28 19V27"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M18 15C16.2 17.6 15 19.6 15 21.4C15 23.1 16.35 24.4 18 24.4C19.65 24.4 21 23.1 21 21.4C21 19.6 19.8 17.6 18 15Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.14"
      />
    </svg>
  );
}
