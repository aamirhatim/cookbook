import React from 'react';

export interface FloatingDockProps {
    /** Layout direction of dock items */
    direction?: 'row' | 'column';
    /** Semantic wrapper element */
    as?: 'nav' | 'aside' | 'div';
    /** Accessible landmark label */
    ariaLabel?: string;
    /** Positioning and extra classes */
    className?: string;
    children: React.ReactNode;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
    direction = 'row',
    as: Component = 'div',
    ariaLabel,
    className = '',
    children,
}) => {
    const layoutClasses =
        direction === 'column'
            ? 'flex-col p-1 gap-0.5'
            : 'flex-row px-2 py-1.5 gap-1';

    return (
        <Component
            aria-label={ariaLabel}
            className={`flex items-center rounded-2xl bg-surface/90 backdrop-blur-md border border-border shadow-lg shadow-black/5 dark:shadow-black/20 ${layoutClasses} ${className}`.trim()}
        >
            {children}
        </Component>
    );
};

export interface FloatingDockButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** Highlights button as the current route / active item */
    active?: boolean;
    /** Accessible label and default tooltip */
    ariaLabel: string;
}

export const FloatingDockButton: React.FC<FloatingDockButtonProps> = ({
    active = false,
    ariaLabel,
    title,
    type = 'button',
    className = '',
    onClick,
    children,
    ...rest
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            aria-label={ariaLabel}
            title={title || ariaLabel}
            aria-current={active ? 'page' : undefined}
            className={`w-11 h-11 flex items-center justify-center rounded-xl select-none transition-all duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                active
                    ? 'bg-primary/15 text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-surface-hover/70 active:bg-primary/15 active:text-primary'
            } ${className}`.trim()}
            {...rest}
        >
            {children}
        </button>
    );
};

export const FloatingDockDivider: React.FC<{ direction?: 'row' | 'column' }> = ({
    direction = 'column',
}) => (
    <div
        aria-hidden="true"
        className={direction === 'column' ? 'w-5 h-px bg-border/60' : 'h-5 w-px bg-border/60'}
    />
);
