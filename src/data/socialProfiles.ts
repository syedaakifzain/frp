export type SocialPlatform =
  | 'portfolio'
  | 'github'
  | 'linkedin'
  | 'huggingface'
  | 'instagram'
  | 'youtube'
  | 'email';

export type CardAccent = 'blue' | 'magenta' | 'violet' | 'neutral';

export interface SocialProfile {
  id: string;
  platform: SocialPlatform;
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  ctaLabel: string;
  label: string;
  /**
   * Replace placeholder URLs with your real destination URLs.
   * Must be an http(s) URL or mailto: address.
   */
  href: string;
  ariaLabel: string;
  accent: CardAccent;
  featured?: boolean;
  isPlaceholder?: boolean;
}

/**
 * Validates that a profile destination is a safe http(s) URL or mailto: link.
 */
export function isValidSocialHref(href: string): boolean {
  if (!href || typeof href !== 'string') return false;
  if (href.startsWith('mailto:')) {
    return /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/.test(href);
  }
  try {
    const parsed = new URL(href);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Central configuration for social profile destinations.
 * Update these URLs with your real profile links.
 */
export const SOCIAL_PROFILE_URLS: Record<
  'github' | 'portfolio' | 'linkedin' | 'huggingface' | 'email',
  string
> = {
  github: 'https://github.com/syedaakifzain',
  portfolio: 'https://syedaakifzain.vercel.app/',
  linkedin: 'https://www.linkedin.com/in/syed-aakif-zain-ba6314352/',
  huggingface: 'https://huggingface.co/syedaakifzain',
  email: 'mailto:syedaakifzain21@gmail.com',
};

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: 'github',
    platform: 'github',
    eyebrow: 'Open source',
    title: 'GitHub',
    description: 'Repositories, experiments, and code',
    ctaLabel: 'View repositories',
    label: 'GitHub',
    href: SOCIAL_PROFILE_URLS.github,
    ariaLabel: 'Visit GitHub profile (opens in a new tab)',
    accent: 'magenta',
    isPlaceholder: true,
  },
  {
    id: 'portfolio',
    platform: 'portfolio',
    eyebrow: 'Connect with me',
    title: 'Portfolio',
    description: 'Find me across the web',
    ctaLabel: 'Visit portfolio',
    label: 'Portfolio',
    href: SOCIAL_PROFILE_URLS.portfolio,
    ariaLabel: 'Visit featured portfolio website (opens in a new tab)',
    accent: 'blue',
    featured: true,
    isPlaceholder: true,
  },
  {
    id: 'linkedin',
    platform: 'linkedin',
    eyebrow: 'Professional',
    title: 'LinkedIn',
    description: 'Experience, network, and updates',
    ctaLabel: 'Connect on LinkedIn',
    label: 'LinkedIn',
    href: SOCIAL_PROFILE_URLS.linkedin,
    ariaLabel: 'Visit LinkedIn profile (opens in a new tab)',
    accent: 'violet',
    isPlaceholder: true,
  },
  {
    id: 'huggingface',
    platform: 'huggingface',
    eyebrow: 'Models & spaces',
    title: 'Hugging Face',
    description: 'Models, datasets, and demos',
    ctaLabel: 'View Hugging Face',
    label: 'Hugging Face',
    href: SOCIAL_PROFILE_URLS.huggingface,
    ariaLabel: 'Visit Hugging Face profile (opens in a new tab)',
    accent: 'neutral',
    isPlaceholder: true,
  },
  {
    id: 'email',
    platform: 'email',
    eyebrow: 'Direct contact',
    title: 'Email',
    description: 'Start a conversation directly',
    ctaLabel: 'Send an email',
    label: 'Email',
    href: SOCIAL_PROFILE_URLS.email,
    ariaLabel: 'Send an email',
    accent: 'blue',
    isPlaceholder: true,
  },
];
