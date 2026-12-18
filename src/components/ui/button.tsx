'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive' | 'secondary' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon' | 'xs';
  asChild?: boolean;
}

const styles: Record<string, React.CSSProperties> = {
  default:     { background: '#27187E', color: 'white', border: 'none' },
  outline:     { background: 'white', color: '#374151', border: '1px solid #E2E8E0' },
  ghost:       { background: 'transparent', color: '#6B7280', border: 'none' },
  destructive: { background: '#DC2626', color: 'white', border: 'none' },
  secondary:   { background: '#F3F4F6', color: '#374151', border: '1px solid #E2E8E0' },
  link:        { background: 'transparent', color: '#27187E', border: 'none', padding: 0, textDecoration: 'underline' },
};

const sizes: Record<string, React.CSSProperties> = {
  default: { padding: '8px 16px', fontSize: 13, borderRadius: 8 },
  sm:      { padding: '5px 11px', fontSize: 12, borderRadius: 7 },
  lg:      { padding: '10px 20px', fontSize: 15, borderRadius: 9 },
  icon:    { padding: '8px', fontSize: 13, borderRadius: 8, width: 36, height: 36 },
  xs:      { padding: '3px 8px', fontSize: 11, borderRadius: 6 },
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', asChild: _asChild, style, ...props }, ref) => {
    return (
      <button
        ref={ref}
        style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          gap: 6, fontWeight: 500, cursor: 'pointer',
          ...styles[variant],
          ...sizes[size],
          ...(props.disabled ? { opacity: 0.5, cursor: 'default' } : {}),
          ...style,
        }}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };
