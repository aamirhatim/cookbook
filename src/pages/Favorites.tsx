import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconHeart } from '@tabler/icons-react';
import { SectionHeader } from '../components/molecules/SectionHeader';
import { RecipeListContainer } from '../components/organisms/RecipeListContainer';
import { useRecipes } from '../hooks/useRecipes';
import { useFavorites } from '../hooks/useFavorites';
import type { Recipe } from '../types/recipe';

export function Favorites() {
    const navigate = useNavigate();
    const { recipes, loading: recipesLoading, error, retry } = useRecipes();
    const { isFavorite, loading: favoritesLoading } = useFavorites();

    const favoriteRecipes = useMemo(
        () => recipes.filter((recipe) => isFavorite(recipe.id)),
        [recipes, isFavorite]
    );

    const handleRecipeClick = (recipe: Recipe) => {
        navigate(`/recipes/${recipe.id}`, { state: { recipe } });
    };

    return (
        <main className="w-full">
            <RecipeListContainer
                stickyHeader={<SectionHeader title="Favorites" icon={IconHeart} className="!mb-0" />}
                recipes={favoriteRecipes}
                loading={recipesLoading || favoritesLoading}
                error={error}
                onRetry={retry}
                filterPosition="top"
                stickyFilter={true}
                showFavoritesFilter={false}
                emptyMessage="No favorite recipes found."
                onRecipeClick={handleRecipeClick}
            />
        </main>
    );
}

export default Favorites;
