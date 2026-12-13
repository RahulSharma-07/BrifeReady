import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive' | 'secondary' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon' | 'xs';
  asChild?: boolean;
}

const styles: Record<string, React.CSSProperties> = {
  default:     { background: '#27187E', color: '#F7F7FF', border: 'none' },
  outline:     { background: '#F7F7FF', color: '#27187E', border: '1px solid rgba(39,24,126,0.14)' },
  ghost:       { background: 'transparent', color: '#27187E', border: 'none' },
  destructive: { background: '#27187E', color: '#F7F7FF', border: 'none' },
  secondary:   { background: 'rgba(39,24,126,0.06)', color: '#27187E', border: '1px solid rgba(39,24,126,0.14)' },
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
