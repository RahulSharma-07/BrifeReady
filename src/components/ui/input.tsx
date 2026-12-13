import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-xl border border-[#27187E]/15 bg-[#F7F7FF]/90 px-3 py-2',
          'text-sm text-[#27187E] placeholder:text-[#27187E]/60',
          'transition-all duration-200',
          'focus:outline-none focus:border-[#27187E]/60 focus:ring-1 focus:ring-[#27187E]/30',
          'disabled:cursor-not-allowed disabled:opacity-40',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
