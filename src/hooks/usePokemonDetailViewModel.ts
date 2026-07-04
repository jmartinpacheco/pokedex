import { useCallback, useEffect, useRef, useState } from 'react';
import { Pokemon } from '../models/PokemonModel';
import { getPokemonDetail } from '../usecases/getPokemonDetail';
import { IAppNavigation } from '../navigation/IAppNavigation';

export const usePokemonDetailViewModel = (
    id: number,
    navigation: IAppNavigation,
    fetchPokemonDetail: typeof getPokemonDetail = getPokemonDetail,
) => {
    const isMountedRef = useRef(true);
    const [pokemon, setPokemon] = useState<Pokemon | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const handleClosePokemonDetail = () => {
        navigation.goBack();
    };

    const loadPokemonDetail = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await fetchPokemonDetail(id);
            if (!isMountedRef.current) return;
            setPokemon(result);
        } catch (error) {
            if (!isMountedRef.current) return;
            setError(error as Error);
        } finally {
            if (isMountedRef.current) {
                setIsLoading(false);
            }
        }
    }, [id, fetchPokemonDetail]);

    useEffect(() => {
        isMountedRef.current = true;
        loadPokemonDetail();
        return () => {
            isMountedRef.current = false;
        };
    }, [loadPokemonDetail]);

    return {
        pokemon,
        isLoading,
        error,
        handleClosePokemonDetail,
    };
};
