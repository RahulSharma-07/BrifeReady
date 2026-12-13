import * as React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'confirmed' | 'unclear' | 'missing' | 'high' | 'medium' | 'low' | 'outline' | 'vague';
}

const variantStyles: Record<string, React.CSSProperties> = {
  default:   { background: 'rgba(39,24,126,0.12)', color: '#27187E' },
  confirmed: { background: 'rgba(39,24,126,0.08)', color: '#27187E' },
  unclear:   { background: 'rgba(39,24,126,0.08)', color: '#27187E' },
  missing:   { background: 'rgba(39,24,126,0.08)', color: '#27187E' },
  high:      { background: 'rgba(39,24,126,0.12)', color: '#27187E' },
  medium:    { background: 'rgba(39,24,126,0.1)', color: '#27187E' },
  low:       { background: 'rgba(39,24,126,0.08)', color: '#27187E' },
  outline:   { background: 'transparent', color: '#27187E', border: '1px solid rgba(39,24,126,0.14)' },
  vague:     { background: 'rgba(39,24,126,0.08)', color: '#27187E' },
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
      {...props}
    />
  );
}

export { Badge };
