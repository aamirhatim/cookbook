import { useNavigate } from 'react-router-dom';
import { IconSearch } from '@tabler/icons-react';
import { SectionHeader } from '../components/molecules/SectionHeader';
import { RecipeListContainer } from '../components/organisms/RecipeListContainer';
import type { Recipe } from '../types/recipe';

export function Search() {
    const navigate = useNavigate();

    const handleRecipeClick = (recipe: Recipe) => {
        navigate(`/recipes/${recipe.id}`, { state: { recipe } });
    };

    return (
        <main className="w-full">
            <RecipeListContainer
                stickyHeader={<SectionHeader title="Search" icon={IconSearch} className="!mb-0" />}
                filterPosition="top"
                stickyFilter={true}
                requireSearchText={true}
                onRecipeClick={handleRecipeClick}
            />
        </main>
    );
}

export default Search;
