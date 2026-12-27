import type { FC } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    IconHome2,
    IconHeart,
    IconHeartFilled,
    IconSearch,
    IconUser,
} from '@tabler/icons-react';
import { useAuth } from '../../contexts/AuthContext';
import { useAuthModal } from '../../hooks/useAuthModal';

export const MobileBottomNav: FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { openLoginModal, requireAuth } = useAuthModal();

    const isHome = location.pathname === '/';
    const isFavorites = location.pathname === '/favorites';
    const isSearch = location.pathname === '/search';
    const isAccount = location.pathname === '/account';

    const handleHomeClick = () => {
        if (isHome) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        navigate('/');
    };

    const handleFavoritesClick = () => {
        if (isFavorites) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        if (user) {
            navigate('/favorites');
        } else {
            requireAuth(() => navigate('/favorites'), {
                title: 'View Favorites',
                description: 'Sign in or create an account to view your favorited recipes.',
            });
        }
    };

    const handleSearchClick = () => {
        if (isSearch) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        navigate('/search');
    };

    const handleAccountClick = () => {
        if (isAccount) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        if (user) {
            navigate('/account');
        } else {
            openLoginModal();
        }
    };

    const getItemClasses = (active: boolean) =>
        `w-12 h-12 flex items-center justify-center rounded-xl select-none transition-all duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            active
                ? 'bg-primary/15 text-primary'
                : 'text-muted-foreground hover:text-foreground hover:bg-surface-hover/70'
        }`;

    return (
        <nav
            aria-label="Mobile navigation"
            className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 lg:hidden flex items-center gap-1 px-2 py-1.5 rounded-2xl bg-surface/90 backdrop-blur-md border border-border shadow-lg shadow-black/5 dark:shadow-black/20"
        >
            <button
                type="button"
                onClick={handleHomeClick}
                aria-label="Home"
                title="Home"
                aria-current={isHome ? 'page' : undefined}
                className={getItemClasses(isHome)}
            >
                <IconHome2 size={22} stroke={isHome ? 2.1 : 1.5} />
            </button>

            <button
                type="button"
                onClick={handleFavoritesClick}
                aria-label="Favorites"
                title="Favorites"
                aria-current={isFavorites ? 'page' : undefined}
                className={getItemClasses(isFavorites)}
            >
                {isFavorites ? (
                    <IconHeartFilled size={22} />
                ) : (
                    <IconHeart size={22} stroke={1.5} />
                )}
            </button>

            <button
                type="button"
                onClick={handleSearchClick}
                aria-label="Search"
                title="Search"
                aria-current={isSearch ? 'page' : undefined}
                className={getItemClasses(isSearch)}
            >
                <IconSearch size={22} stroke={isSearch ? 2.1 : 1.5} />
            </button>

            <button
                type="button"
                onClick={handleAccountClick}
                aria-label="Account"
                title="Account"
                aria-current={isAccount ? 'page' : undefined}
                className={getItemClasses(isAccount)}
            >
                <IconUser size={22} stroke={isAccount ? 2.1 : 1.5} />
            </button>
        </nav>
    );
};

export default MobileBottomNav;
