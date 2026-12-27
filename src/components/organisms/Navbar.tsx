import { Link, useLocation } from 'react-router-dom';
import { IconButton } from '../atoms/IconButton';
import { useAppNavigation } from '../../hooks/useAppNavigation';

export function Navbar({ className = '' }: { className?: string } = {}) {
    const location = useLocation();
    const navItems = useAppNavigation();
    const isHome = location.pathname === '/';

    return (
        <header
            aria-label="Page Header"
            className={`pt-2 flex justify-between items-end lg:items-center gap-4 lg:pt-0 lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:flex-col lg:justify-between lg:w-16 xl:w-20 lg:shrink-0 lg:py-2 lg:px-2 ${className}`.trim()}
        >
            <div className="min-w-0 flex-1 lg:flex-none lg:w-full lg:flex lg:flex-col lg:items-center">
                <Link
                    to="/"
                    aria-label="The Cookbook - Home"
                    className="inline-block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg transition-transform active:scale-[0.98]"
                >
                    {isHome ? (
                        <h1 className="text-4xl sm:text-5xl bungee-tint-regular palette-bungee-culinary text-foreground lg:writing-vertical-upright lg:text-5xl xl:text-6xl lg:tracking-tight lg:uppercase select-none text-left lg:text-center group-hover:opacity-90 transition-opacity">
                            The Cookbook
                        </h1>
                    ) : (
                        <span className="text-4xl sm:text-5xl bungee-tint-regular palette-bungee-culinary text-foreground lg:writing-vertical-upright lg:text-5xl xl:text-6xl lg:tracking-tight lg:uppercase select-none text-left lg:text-center block group-hover:opacity-90 transition-opacity">
                            The Cookbook
                        </span>
                    )}
                </Link>
            </div>

            <nav
                aria-label="Desktop navigation"
                className="hidden lg:flex shrink-0 items-center gap-2 self-end lg:self-auto lg:mt-auto lg:w-full lg:flex-col lg:gap-2 lg:items-center lg:justify-center"
            >
                {navItems.map(({ id, label, icon, activeIcon, isActive, onClick }) => (
                    <IconButton
                        key={id}
                        icon={icon}
                        activeIcon={activeIcon}
                        onClick={onClick}
                        title={label}
                        ariaLabel={label}
                        active={isActive}
                        aria-current={isActive ? 'page' : undefined}
                    />
                ))}
            </nav>
        </header>
    );
}

export default Navbar;
