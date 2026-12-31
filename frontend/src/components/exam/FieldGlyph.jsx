import React from 'react';

export default function FieldGlyph({ iconKey, size = 20 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.7',
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };

  switch (iconKey) {
    case 'frontend':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 14l-2 2 2 2" />
          <path d="M15 14l2 2-2 2" />
        </svg>
      );
    case 'backend':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="6" rx="1.5" />
          <rect x="4" y="14" width="16" height="6" rx="1.5" />
          <path d="M8 7h.01" />
          <path d="M8 17h.01" />
          <path d="M12 7h5" />
          <path d="M12 17h5" />
        </svg>
      );
    case 'fullstack':
      return (
        <svg {...common}>
          <path d="M12 3l9 4.5-9 4.5-9-4.5z" />
          <path d="M3 12l9 4.5 9-4.5" />
          <path d="M3 16.5l9 4.5 9-4.5" />
        </svg>
      );
    case 'cloud':
      return (
        <svg {...common}>
          <path d="M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.1 8.5 4.2 4.2 0 0 0 7 18z" />
        </svg>
      );
    case 'java':
      return (
        <svg {...common}>
          <path d="M5 10h11v5a5 5 0 0 1-5 5H9a4 4 0 0 1-4-4v-6z" />
          <path d="M16 11h2a2 2 0 0 1 0 4h-2" />
          <path d="M9 4c0 1.5 1.5 1.5 1.5 3" />
          <path d="M13 4c0 1.5 1.5 1.5 1.5 3" />
        </svg>
      );
    case 'python':
      return (
        <svg {...common}>
          <path d="M12 3c-3 0-4 1.2-4 3.5V9h5v1H6.5C4.5 10 3 11.4 3 14s1.5 4 3.5 4H8v-2.2c0-1.6 1.2-2.8 3-2.8h4c1.5 0 2.5-1 2.5-2.5V6.5C17.5 4.2 15.8 3 12 3z" />
          <circle cx="10.2" cy="6" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'devops':
      return (
        <svg {...common}>
          <path d="M8.5 16a4 4 0 1 1 2.8-6.8l1.4 1.6a4 4 0 1 0 2.8 5.2" />
          <path d="M15.5 8a4 4 0 1 1-2.8 6.8l-1.4-1.6" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v8" />
          <path d="M8 12h8" />
        </svg>
      );
  }
}
