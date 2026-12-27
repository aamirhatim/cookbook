import type { FC } from 'react';
import { FloatingDock, FloatingDockButton } from '../molecules/FloatingDock';
import { useAppNavigation } from '../../hooks/useAppNavigation';

export const MobileBottomNav: FC = () => {
    const navItems = useAppNavigation();

    return (
        <FloatingDock
            as="nav"
            direction="row"
            ariaLabel="Mobile navigation"
            className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 lg:hidden"
        >
            {navItems.map(({ id, label, icon: Icon, activeIcon: ActiveIcon, isActive, onClick }) => {
                const IconToRender = isActive && ActiveIcon ? ActiveIcon : Icon;
                return (
                    <FloatingDockButton
                        key={id}
                        active={isActive}
                        ariaLabel={label}
                        onClick={onClick}
                    >
                        <IconToRender
                            size={22}
                            stroke={isActive ? 2.1 : 1.5}
                        />
                    </FloatingDockButton>
                );
            })}
        </FloatingDock>
    );
};

export default MobileBottomNav;
