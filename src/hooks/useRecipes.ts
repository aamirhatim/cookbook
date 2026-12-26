import { useState, useEffect, useCallback } from 'react';
import { subscribeToRecipes } from '../services/recipes';
import type { Recipe, RecipeFilters } from '../types/recipe';

export interface UseRecipesOptions {
    enabled?: boolean;
}

export interface UseRecipesResult {
    recipes: Recipe[];
    loading: boolean;
    error: string | null;
    retry: () => void;
}

export function useRecipes(
    filters?: RecipeFilters,
    options?: UseRecipesOptions
): UseRecipesResult {
    const enabled = options?.enabled ?? true;
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState<boolean>(enabled);
    const [error, setError] = useState<string | null>(null);
    const [retryKey, setRetryKey] = useState<number>(0);

    const authorId = filters?.authorId;
    const includeUnpublished = filters?.includeUnpublished;

    const retry = useCallback(() => {
        setRetryKey((k) => k + 1);
    }, []);

    useEffect(() => {
        if (!enabled) {
            setLoading(false);
            setError(null);
            return;
        }

        setLoading(true);
        setError(null);

        const queryFilters: RecipeFilters = {
            ...(authorId ? { authorId } : {}),
            ...(includeUnpublished !== undefined ? { includeUnpublished } : {}),
        };

        const unsubscribe = subscribeToRecipes(
            queryFilters,
            (fetched, metadata) => {
                const isOffline =
                    typeof navigator !== 'undefined' && navigator.onLine === false;
                if (fetched.length === 0 && metadata?.fromCache && !isOffline) {
                    // Cold empty local cache; wait for server confirmation
                    return;
                }

                setRecipes(fetched);
                setLoading(false);
            },
            (err) => {
                console.error('Error in useRecipes subscription:', err);
                setError('Failed to load recipes. Please try again.');
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, [enabled, authorId, includeUnpublished, retryKey]);

    return { recipes, loading, error, retry };
}
