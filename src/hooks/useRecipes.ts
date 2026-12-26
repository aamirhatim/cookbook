import { useState, useEffect, useCallback } from 'react';
import { subscribeToRecipes } from '../services/recipes';
import type { Recipe, RecipeFilters } from '../types/recipe';

const COLD_LOAD_TIMEOUT_MS = 10_000;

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
    const authorId = filters?.authorId;
    const includeUnpublished = filters?.includeUnpublished;

    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [retryKey, setRetryKey] = useState<number>(0);
    const [settledKey, setSettledKey] = useState<string | null>(null);

    const subscriptionKey = enabled
        ? `${authorId ?? ''}|${String(includeUnpublished ?? '')}|${retryKey}`
        : null;

    const loading = enabled && settledKey !== subscriptionKey;

    const retry = useCallback(() => {
        setRetryKey((k) => k + 1);
    }, []);

    useEffect(() => {
        if (!subscriptionKey) {
            setError(null);
            return;
        }

        let isActive = true;
        let hasSettled = false;
        let timeoutId: ReturnType<typeof setTimeout> | null = null;

        const clearColdLoadTimer = () => {
            if (timeoutId !== null) {
                clearTimeout(timeoutId);
                timeoutId = null;
            }
        };

        const handleOffline = () => {
            if (!isActive || hasSettled) return;
            clearColdLoadTimer();
            hasSettled = true;
            setRecipes([]);
            setError(null);
            setSettledKey(subscriptionKey);
        };

        setError(null);

        if (typeof window !== 'undefined') {
            window.addEventListener('offline', handleOffline);
        }

        const queryFilters: RecipeFilters = {
            ...(authorId ? { authorId } : {}),
            ...(includeUnpublished !== undefined ? { includeUnpublished } : {}),
        };

        const unsubscribe = subscribeToRecipes(
            queryFilters,
            (fetched, metadata) => {
                if (!isActive) return;

                const isOffline =
                    typeof navigator !== 'undefined' && navigator.onLine === false;

                if (fetched.length === 0 && metadata?.fromCache && !isOffline) {
                    // Cold empty local cache; wait for server confirmation up to timeout
                    if (timeoutId === null && !hasSettled) {
                        timeoutId = setTimeout(() => {
                            if (!isActive || hasSettled) return;
                            setError(
                                'Taking longer than expected to load recipes. Please check your connection and try again.'
                            );
                            setSettledKey(subscriptionKey);
                        }, COLD_LOAD_TIMEOUT_MS);
                    }
                    return;
                }

                clearColdLoadTimer();
                setError(null);

                // Skip redundant state updates on metadata-only snapshots after initial load
                if (hasSettled && metadata && !metadata.hasDocChanges) {
                    return;
                }

                hasSettled = true;
                setRecipes(fetched);
                setSettledKey(subscriptionKey);
            },
            (err) => {
                if (!isActive) return;
                clearColdLoadTimer();
                hasSettled = true;
                console.error('Error in useRecipes subscription:', err);
                setError('Failed to load recipes. Please try again.');
                setSettledKey(subscriptionKey);
            }
        );

        return () => {
            isActive = false;
            clearColdLoadTimer();
            if (typeof window !== 'undefined') {
                window.removeEventListener('offline', handleOffline);
            }
            unsubscribe();
        };
    }, [subscriptionKey, authorId, includeUnpublished]);

    return { recipes, loading, error, retry };
}
