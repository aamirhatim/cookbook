import { useLocation, useNavigate } from 'react-router-dom';
import {
    IconHome2,
    IconHeart,
    IconHeartFilled,
    IconSearch,
    IconUser,
    type Icon,
    type IconProps,
} from '@tabler/icons-react';
import type { ComponentType } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useAuthModal } from './useAuthModal';

export interface AppNavItem {
    id: 'home' | 'favorites' | 'search' | 'account';
    label: string;
    icon: ComponentType<IconProps> | Icon;
    activeIcon?: ComponentType<IconProps> | Icon;
    isActive: boolean;
    onClick: () => void;
}

/**
 * Shared navigation items, active states, auth guards, and scroll-to-top behavior
 * consumed by both MobileBottomNav and the desktop Navbar sidebar.
 */
export function useAppNavigation(): AppNavItem[] {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { openLoginModal, requireAuth } = useAuthModal();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const isHome = location.pathname === '/';
    const isFavorites = location.pathname === '/favorites';
    const isSearch = location.pathname === '/search';
    const isAccount = location.pathname === '/account';

    return [
        {
            id: 'home',
            label: 'Home',
            icon: IconHome2,
            isActive: isHome,
            onClick: () => {
                if (isHome) {
                    scrollToTop();
                    return;
                }
                navigate('/');
            },
        },
        {
            id: 'favorites',
            label: 'Favorites',
            icon: IconHeart,
            activeIcon: IconHeartFilled,
            isActive: isFavorites,
            onClick: () => {
                if (isFavorites) {
                    scrollToTop();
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
            },
        },
        {
            id: 'search',
            label: 'Search',
            icon: IconSearch,
            isActive: isSearch,
            onClick: () => {
                if (isSearch) {
                    scrollToTop();
                    return;
                }
                navigate('/search');
            },
        },
        {
            id: 'account',
            label: 'Account',
            icon: IconUser,
            isActive: isAccount,
            onClick: () => {
                if (isAccount) {
                    scrollToTop();
                    return;
                }
                if (user) {
                    navigate('/account');
                } else {
                    openLoginModal();
                }
            },
        },
    ];
}
