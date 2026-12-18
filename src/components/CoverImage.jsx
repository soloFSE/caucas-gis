import { useState } from 'react';
import Illustration, { hasIllustration } from './Illustration';

export default function CoverImage({ src, alt, color = '#ea580c', className = '' }) {
  const [failed, setFailed] = useState(false);

  if (src?.startsWith('svg:') && hasIllustration(src.slice(4))) {
    return <Illustration id={src.slice(4)} title={alt} className={`block ${className}`} />;
  }

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden ${className}`}
        style={{ background: `linear-gradient(135deg, ${color}, #1e293b)` }}
      >
        <svg className="absolute inset-0 h-full w-full opacity-25" preserveAspectRatio="xMidYMid slice" viewBox="0 0 120 80">
          <defs>
            <pattern id={`orn-${color.slice(1)}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M10 2 L18 10 L10 18 L2 10 Z" fill="none" stroke="#fff" strokeWidth="1" />
              <path d="M10 6 C13 6 14 9 12 10 C14 11 13 14 10 14 C7 14 6 11 8 10 C6 9 7 6 10 6Z" fill="#fff" opacity=".5" />
            </pattern>
          </defs>
          <rect width="120" height="80" fill={`url(#orn-${color.slice(1)})`} />
          <path d="M0 80 L30 45 L45 60 L70 30 L120 80 Z" fill="#fff" opacity=".35" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
