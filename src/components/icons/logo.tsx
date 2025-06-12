import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      fill="none"
      aria-label="Shadows of the Grid Logo"
      {...props}
    >
      <rect width="100" height="100" rx="12" fill="hsl(var(--sidebar-background))" />
      <path
        d="M30 70 L30 30 L50 30 L50 50 L70 50 L70 70 Z"
        stroke="hsl(var(--primary))"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M50 30 L70 30 L70 50"
        stroke="hsl(var(--accent))"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="30" cy="70" r="5" fill="hsl(var(--accent))" />
      <circle cx="70" cy="30" r="5" fill="hsl(var(--primary))" />
    </svg>
  );
}
