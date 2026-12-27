import React from 'react';
import type { Icon, IconProps } from '@tabler/icons-react';

export interface EmptyStateProps {
    /** Optional icon displayed inside a subtle circular badge */
    icon?: React.ComponentType<IconProps> | Icon;
    /** Primary heading text */
    title?: React.ReactNode;
    /** Secondary helper text */
    description?: React.ReactNode;
    /** Optional action button or link rendered below the text */
    action?: React.ReactNode;
    /** Use tighter padding suitable for inline form sections */
    compact?: boolean;
    /** Additional classes on the outer container */
    className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
    icon: IconComponent,
    title,
    description,
    action,
    compact = false,
    className = '',
}) => {
    return (
        <div
            className={`flex flex-col items-center justify-center text-center rounded-xl bg-surface border border-dashed border-border ${
                compact ? 'p-4 gap-2' : 'p-8 sm:p-12'
            } ${className}`.trim()}
        >
            {IconComponent && (
                <div className="w-12 h-12 rounded-full bg-surface-hover flex items-center justify-center text-muted-foreground mb-3">
                    <IconComponent className="w-6 h-6" stroke={1} />
                </div>
            )}
            {title && <p className="text-sm font-medium text-foreground">{title}</p>}
            {description && (
                <p className={`text-xs text-muted-foreground ${title ? 'mt-1' : ''}`}>
                    {description}
                </p>
            )}
            {action && <div className={title || description ? 'mt-2' : ''}>{action}</div>}
        </div>
    );
};

export default EmptyState;
