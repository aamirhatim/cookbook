import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    error?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className = '', error, ...props }, ref) => {
        return (
            <textarea
                ref={ref}
                className={`w-full min-w-0 min-h-[80px] rounded-lg border bg-surface px-3 py-2 text-base text-foreground ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${
                    error ? 'border-destructive focus-visible:ring-destructive' : 'border-border'
                } ${className}`}
                {...props}
            />
        );
    }
);
Textarea.displayName = 'Textarea';
