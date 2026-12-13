import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'flex w-full rounded-xl border border-[#27187E]/15 bg-[#F7F7FF]/90 px-4 py-3',
          'text-sm text-[#27187E] placeholder:text-[#27187E]/60',
          'transition-all duration-200 resize-none',
          'focus:outline-none focus:border-[#27187E]/60 focus:ring-1 focus:ring-[#27187E]/30 focus:bg-[#F7F7FF]',
          'disabled:cursor-not-allowed disabled:opacity-40',
          'min-h-[120px]',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export { Textarea };
