'use client';

import * as React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'confirmed' | 'unclear' | 'missing' | 'high' | 'medium' | 'low' | 'outline' | 'vague';
}

const variantStyles: Record<string, React.CSSProperties> = {
  default:   { background: 'rgba(39,24,126,0.12)', color: '#27187E' },
  confirmed: { background: '#ECFDF5', color: '#27187E' },
  unclear:   { background: '#FEF3C7', color: '#D97706' },
  missing:   { background: '#FEF2F2', color: '#DC2626' },
  high:      { background: '#FEF2F2', color: '#DC2626' },
  medium:    { background: '#FEF3C7', color: '#D97706' },
  low:       { background: '#EFF6FF', color: '#2563EB' },
  outline:   { background: 'transparent', color: '#6B7280', border: '1px solid #E2E8E0' },
  vague:     { background: '#F5F3FF', color: '#7C3AED' },
};

function Badge({ className, variant = 'default', style, ...props }: BadgeProps) {
  return (
    <div
      style={{
        display: 'inline-flex', alignItems: 'center',
        padding: '2px 8px', borderRadius: 20,
        fontSize: 10, fontWeight: 600,
        ...variantStyles[variant],
        ...style,
      }}
      className={className}
      {...props}
    />
  );
}

export { Badge };
