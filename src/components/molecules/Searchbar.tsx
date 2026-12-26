import React from 'react';
import { IconSearch, IconX } from '@tabler/icons-react';

export interface SearchbarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
    onClear?: () => void;
    autoFocus?: boolean;
    onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
}

export const Searchbar: React.FC<SearchbarProps> = ({
    value,
    onChange,
    placeholder = 'Search recipes...',
    className = '',
    disabled = false,
    onClear,
    autoFocus = false,
    onFocus,
}) => {
    const handleClear = () => {
        onChange('');
        if (onClear) onClear();
    };

    return (
        <div className={`relative flex items-center w-full min-w-0 ${className}`}>
            <div className="absolute left-3.5 pointer-events-none text-muted-foreground flex items-center justify-center">
                <IconSearch className="w-5 h-5" stroke={1} />
            </div>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                disabled={disabled}
                autoFocus={autoFocus}
                onFocus={onFocus}
                className="w-full min-h-[44px] pl-11 pr-11 py-2.5 text-base rounded-lg bg-surface border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            />
            {value && (
                <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear search"
                    className="absolute right-0.5 w-11 h-11 flex items-center justify-center text-muted-foreground hover:text-foreground rounded-full hover:bg-surface-hover transition-colors"
                >
                    <IconX className="w-4 h-4" stroke={1} />
                </button>
            )}
        </div>
    );
};
