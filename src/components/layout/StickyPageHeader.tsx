import React from 'react';

export interface StickyPageHeaderProps {
    /** Semantic wrapper element */
    as?: 'div' | 'header';
    /** Render subtle bottom divider line */
    bordered?: boolean;
    /** z-index utility class */
    zIndexClass?: string;
    /** Additional classes on the sticky container */
    className?: string;
    /** Optional data attributes or children */
    children: React.ReactNode;
}

export const StickyPageHeader: React.FC<StickyPageHeaderProps> = ({
    as: Component = 'div',
    bordered = true,
    zIndexClass = 'z-20',
    className = '',
    children,
}) => {
    return (
        <Component
            className={`sticky top-0 ${zIndexClass} bg-background/95 backdrop-blur-md -mx-4 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 mb-4 lg:mx-0 lg:px-0 lg:pt-3 ${
                bordered ? 'border-b border-border/40' : ''
            } ${className}`.trim()}
        >
            {children}
        </Component>
    );
};

export default StickyPageHeader;
