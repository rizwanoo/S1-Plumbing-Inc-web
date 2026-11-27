import React from 'react';
import { PageRoute } from '../data/brandData';

interface BorderlessCtaProps {
  label: string;
  to?: PageRoute;
  hash?: string;
  href?: string;
  external?: boolean;
  variant?: 'light' | 'dark' | 'blue' | 'copper';
  onNavigate?: (route: PageRoute, hash?: string) => void;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<BorderlessCtaProps['variant']>, string> = {
  light: 'text-white hover:text-[#2FA6A0]',
  dark: 'text-[#17354D] hover:text-[#2876A5]',
  blue: 'text-[#2876A5] hover:text-[#17354D]',
  copper: 'text-[#B97851] hover:text-[#17354D]',
};

export const BorderlessCta: React.FC<BorderlessCtaProps> = ({
  label,
  to,
  hash,
  href,
  external = false,
  variant = 'dark',
  onNavigate,
  onClick,
  type = 'button',
  className = '',
}) => {
  const colorClass = VARIANT_CLASSES[variant];

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        className={`s1-cta ${colorClass} ${className}`}
      >
        <span>{label}</span>
        <span className="s1-cta-arrow" aria-hidden="true">
          →
        </span>
      </a>
    );
  }

  if (to && onNavigate) {
    return (
      <a
        href={hash ? `${to}#${hash}` : to}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(to, hash);
          onClick?.();
        }}
        className={`s1-cta ${colorClass} ${className}`}
      >
        <span>{label}</span>
        <span className="s1-cta-arrow" aria-hidden="true">
          →
        </span>
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`s1-cta ${colorClass} ${className}`}
    >
      <span>{label}</span>
      <span className="s1-cta-arrow" aria-hidden="true">
        →
      </span>
    </button>
  );
};
