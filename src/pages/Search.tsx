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
        <div className="w-full">
            <RecipeListContainer
                stickyHeader={<SectionHeader title="Search" icon={IconSearch} as="h1" noMargin />}
                filterPosition="top"
                stickyFilter={true}
                requireSearchText={true}
                onRecipeClick={handleRecipeClick}
            />
        </div>
    );
}

export default Search;
