import React, { useState } from 'react';
import { RecipeFilter, RecipeFilterCriteria } from '../molecules/RecipeFilter';
import { RecipeList } from './RecipeList';
import type { Recipe } from '../../types/recipe';
import { IconLoader2, IconSearch } from '@tabler/icons-react';
import { Button } from '../atoms/Button';
import { EmptyState } from '../molecules/EmptyState';
import { StickyPageHeader } from '../layout/StickyPageHeader';
import { useFavorites } from '../../hooks/useFavorites';
import { useRecipes } from '../../hooks/useRecipes';
import { useFilteredRecipes } from '../../hooks/useFilteredRecipes';

export interface RecipeListContainerProps {
    recipes?: Recipe[];
    loading?: boolean;
    error?: string | null;
    onRetry?: () => void;
    authorId?: string;
    onRecipeClick?: (recipe: Recipe) => void;
    onEditRecipe?: (recipe: Recipe) => void;
    onDeleteRecipe?: (recipe: Recipe) => void;
    onTogglePublishRecipe?: (recipe: Recipe) => void;
    stickyFilter?: boolean;
    isStickyFilter?: boolean;
    className?: string;
    viewMode?: 'responsive' | 'list' | 'tile' | 'admin';
    filterPosition?: 'top' | 'bottom';
    showFavoritesFilter?: boolean;
    stickyHeader?: React.ReactNode;
    emptyMessage?: string;
    requireSearchText?: boolean;
    leftAction?: React.ReactNode;
}

export const RecipeListContainer: React.FC<RecipeListContainerProps> = ({
    recipes: propRecipes,
    loading: propLoading,
    error: propError,
    onRetry,
    authorId,
    onRecipeClick,
    onEditRecipe,
    onDeleteRecipe,
    onTogglePublishRecipe,
    stickyFilter,
    isStickyFilter,
    className = '',
    viewMode = 'responsive',
    filterPosition,
    showFavoritesFilter,
    stickyHeader,
    emptyMessage,
    requireSearchText = false,
    leftAction,
}) => {
    const { isFavorite } = useFavorites();

    const shouldFetch = propRecipes === undefined;
    const hookResult = useRecipes(
        { authorId, includeUnpublished: viewMode === 'admin' },
        { enabled: shouldFetch }
    );
    const recipes = propRecipes ?? hookResult.recipes;
    const loading = shouldFetch ? hookResult.loading : Boolean(propLoading);
    const error = shouldFetch ? hookResult.error : (propError ?? null);
    const handleRetry = onRetry ?? (shouldFetch ? hookResult.retry : undefined);

    const [filters, setFilters] = useState<RecipeFilterCriteria>({
        searchText: '',
        maxTimeMinutes: null,
        difficulties: [],
        cuisines: [],
        proteins: [],
        isVeg: false,
        onlyFavorites: false,
    });

    const { filteredRecipes, availableCuisines } = useFilteredRecipes(
        recipes,
        filters,
        isFavorite
    );

    const effectiveFilterPosition =
        filterPosition !== undefined
            ? filterPosition
            : viewMode === 'admin'
                ? 'top'
                : 'bottom';

    const isStickyActive =
        isStickyFilter !== undefined
            ? isStickyFilter
            : stickyFilter !== undefined
                ? stickyFilter
                : effectiveFilterPosition === 'bottom';

    const listBottomPadding =
        effectiveFilterPosition === 'bottom' && isStickyActive ? 'pb-28 sm:pb-32' : 'pb-4';

    const effectiveShowFavorites =
        showFavoritesFilter !== undefined ? showFavoritesFilter : viewMode !== 'admin';

    const filterElement = (
        <RecipeFilter
            onFilterChange={setFilters}
            availableCuisines={availableCuisines}
            position={effectiveFilterPosition}
            sticky={false}
            showFavoritesFilter={effectiveShowFavorites}
            leftAction={leftAction}
        />
    );

    const filterToolbar =
        isStickyActive && effectiveFilterPosition === 'bottom' ? (
            <div
                data-recipe-filter-bar="true"
                className="fixed bottom-0 left-0 right-0 z-30 bg-background/95 backdrop-blur-md border-t border-border/40 py-3 shadow-lg"
            >
                <div className="max-w-lg md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto px-4 w-full">
                    <RecipeFilter
                        onFilterChange={setFilters}
                        availableCuisines={availableCuisines}
                        position="bottom"
                        sticky={false}
                        showFavoritesFilter={effectiveShowFavorites}
                        leftAction={leftAction}
                    />
                </div>
            </div>
        ) : effectiveFilterPosition === 'top' && isStickyActive ? (
            <StickyPageHeader>
                <div data-recipe-filter-bar="true">
                    {stickyHeader && <div className="mb-5">{stickyHeader}</div>}
                    {filterElement}
                </div>
            </StickyPageHeader>
        ) : (
            <div
                data-recipe-filter-bar="true"
                className={
                    effectiveFilterPosition === 'top'
                        ? 'w-full pb-4'
                        : 'w-full pt-4 border-t border-border/40'
                }
            >
                {filterElement}
            </div>
        );

    return (
        <div className={`flex flex-col w-full ${className}`}>
            {effectiveFilterPosition === 'top' && filterToolbar}

            {/* Recipe List Area with bottom padding to ensure content is not obscured when filter is fixed at bottom */}
            <div className={listBottomPadding}>
                {requireSearchText && !filters.searchText.trim() ? (
                    <EmptyState
                        icon={IconSearch}
                        title="Search for recipes"
                        description="Enter a recipe name, ingredient, equipment, or tag to see results."
                    />
                ) : loading ? (
                    <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                        <IconLoader2 className="w-8 h-8 animate-spin text-primary mb-2" stroke={1} />
                        <p className="text-sm">Loading recipes...</p>
                    </div>
                ) : error ? (
                    <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm text-center space-y-2">
                        <p>{error}</p>
                        {handleRetry && (
                            <Button
                                type="button"
                                variant="outline"
                                color="destructive"
                                onClick={handleRetry}
                                text="Try again"
                            />
                        )}
                    </div>
                ) : (
                    <RecipeList
                        recipes={filteredRecipes}
                        onRecipeClick={onRecipeClick}
                        onEditRecipe={onEditRecipe}
                        onDeleteRecipe={onDeleteRecipe}
                        onTogglePublishRecipe={onTogglePublishRecipe}
                        viewMode={viewMode}
                        emptyMessage={
                            emptyMessage ??
                            (filters.onlyFavorites
                                ? 'No favorite recipes found matching your filters.'
                                : 'No recipes found matching your filters.')
                        }
                    />
                )}
            </div>

            {effectiveFilterPosition === 'bottom' && filterToolbar}
        </div>
    );
};
