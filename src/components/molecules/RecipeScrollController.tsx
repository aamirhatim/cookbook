import type { FC } from 'react';
import {
    IconArrowBigUpLines,
    IconToolsKitchen,
    IconListCheck,
    IconSparkleHighlight,
} from '@tabler/icons-react';
import {
    FloatingDock,
    FloatingDockButton,
    FloatingDockDivider,
} from './FloatingDock';

export interface RecipeScrollControllerProps {
    onScrollToTop: () => void;
    onScrollToIngredients: () => void;
    onScrollToInstructions: () => void;
    onScrollToTips?: () => void;
    className?: string;
}

export const RecipeScrollController: FC<RecipeScrollControllerProps> = ({
    onScrollToTop,
    onScrollToIngredients,
    onScrollToInstructions,
    onScrollToTips,
    className = '',
}) => {
    const handleAction = (callback: () => void) => (e: React.MouseEvent<HTMLButtonElement>) => {
        e.currentTarget.blur();
        callback();
    };

    return (
        <FloatingDock
            as="aside"
            direction="column"
            ariaLabel="Recipe quick scroll controls"
            className={`fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 sm:right-6 z-40 lg:hidden ${className}`.trim()}
        >
            {/* Jump to tips section (if present) */}
            {onScrollToTips && (
                <>
                    <FloatingDockButton
                        onClick={handleAction(onScrollToTips)}
                        onPointerUp={(e) => e.currentTarget.blur()}
                        title="Tips"
                        ariaLabel="Scroll to recipe tips"
                    >
                        <IconSparkleHighlight size={22} stroke={1.5} />
                    </FloatingDockButton>

                    <FloatingDockDivider direction="column" />
                </>
            )}

            {/* Jump to ingredients section */}
            <FloatingDockButton
                onClick={handleAction(onScrollToIngredients)}
                onPointerUp={(e) => e.currentTarget.blur()}
                title="Ingredients"
                ariaLabel="Scroll to ingredients"
            >
                <IconToolsKitchen size={22} stroke={1.5} />
            </FloatingDockButton>

            <FloatingDockDivider direction="column" />

            {/* Jump to instructions section (first unchecked step) */}
            <FloatingDockButton
                onClick={handleAction(onScrollToInstructions)}
                onPointerUp={(e) => e.currentTarget.blur()}
                title="Instructions"
                ariaLabel="Scroll to next instruction step"
            >
                <IconListCheck size={22} stroke={1.5} />
            </FloatingDockButton>

            <FloatingDockDivider direction="column" />

            {/* Jump to top of page */}
            <FloatingDockButton
                onClick={handleAction(onScrollToTop)}
                onPointerUp={(e) => e.currentTarget.blur()}
                title="Top of page"
                ariaLabel="Scroll to top of recipe"
            >
                <IconArrowBigUpLines size={22} stroke={1.5} />
            </FloatingDockButton>
        </FloatingDock>
    );
};
