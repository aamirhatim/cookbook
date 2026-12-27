import React from 'react';
import type { Icon, IconProps } from '@tabler/icons-react';

export interface SectionHeaderProps {
    /** Title text displayed in the header */
    title: string;
    /** Heading element level for semantic hierarchy */
    as?: 'h1' | 'h2';
    /** Remove default bottom margin when spacing is managed by a parent wrapper */
    noMargin?: boolean;
    /** Optional icon displayed before the title */
    icon?: React.ComponentType<IconProps> | Icon | React.ReactNode;
    /** Optional content rendered on the right side of the header bar (e.g. navigation buttons) */
    rightAction?: React.ReactNode;
    /** Optional className for the root wrapper */
    className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
    title,
    as: HeadingTag = 'h2',
    noMargin = false,
    icon,
    rightAction,
    className = '',
}) => {
    const renderIcon = () => {
        if (!icon) return null;
        if (React.isValidElement(icon)) {
            return icon;
        }
        const IconComponent = icon as React.ComponentType<IconProps>;
        return <IconComponent className="w-6 h-6 text-foreground shrink-0" stroke={1} />;
    };

    return (
        <div
            className={`flex items-center justify-between min-h-9 px-1 gap-4 ${
                noMargin ? '' : 'mb-3'
            } ${className}`.trim()}
        >
            <div className="flex items-center gap-3 min-w-0">
                {renderIcon()}
                <HeadingTag className="text-xl sm:text-2xl bungee-regular text-foreground min-w-0 relative z-[1]">
                    <span className="block truncate">{title}</span>
                </HeadingTag>
            </div>

            {rightAction && (
                <div className="flex items-center gap-2 shrink-0">
                    {rightAction}
                </div>
            )}
        </div>
    );
};

export default SectionHeader;
