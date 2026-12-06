import type { SocialPlatform } from '../data/socialProfiles';

interface PlatformIconProps {
  platform: SocialPlatform;
  className?: string;
}

export function PlatformIcon({ platform, className }: PlatformIconProps) {
  switch (platform) {
    case 'github':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.52.1.71-.23.71-.5v-1.76c-2.92.63-3.54-1.41-3.54-1.41-.48-1.21-1.16-1.53-1.16-1.53-.95-.65.07-.64.07-.64 1.05.07 1.6 1.08 1.6 1.08.93 1.6 2.45 1.14 3.05.87.09-.68.36-1.14.66-1.4-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.09 1.08-2.82-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10.05 10.05 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.79.67.73 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.71.97.71 1.96v2.9c0 .28.19.61.72.5A10.51 10.51 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
        </svg>
      );

    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path d="M6.44 8.65a2.12 2.12 0 1 1 0-4.24 2.12 2.12 0 0 1 0 4.24ZM4.62 19.5V10.1h3.64v9.4H4.62Zm5.95 0V10.1h3.49v1.29h.05c.49-.92 1.68-1.89 3.45-1.89 3.69 0 4.37 2.43 4.37 5.59v4.41h-3.64v-3.91c0-.93-.02-2.13-1.3-2.13-1.3 0-1.5 1.02-1.5 2.06v3.98h-3.64Z" />
        </svg>
      );

    case 'huggingface':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <circle cx="12" cy="11.5" r="7.5" />
          <circle cx="9.2" cy="10" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.8" cy="10" r="1" fill="currentColor" stroke="none" />
          <path d="M9.5 13.5a3 3 0 0 0 5 0" />
          <path d="M5.5 14.5c-1.5.5-2.5 2-2 3.5s2 2 3.5 1.5" />
          <path d="M18.5 14.5c1.5.5 2.5 2 2 3.5s-2 2-3.5 1.5" />
        </svg>
      );

    case 'email':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );

    case 'portfolio':
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8" />
          <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
        </svg>
      );
  }
}
