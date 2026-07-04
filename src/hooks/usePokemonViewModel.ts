import { useCallback, useEffect, useRef, useState } from 'react';
import { Pokemon } from '../models/PokemonModel';
import { getPokemonList } from '../usecases/getPokemonList';
import { IAppNavigation } from '../navigation/IAppNavigation';

export const usePokemonViewModel = (
    navigation: IAppNavigation,
    fetchPokemonList: typeof getPokemonList = getPokemonList,
) => {
    const isMountedRef = useRef(true);
    const [pokemons, setPokemons] = useState<Pokemon[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const handleDetailPokemon = (pokemonId: number) => {
        navigation.goToPokemonDetail(pokemonId);
    };

    const fetchPokemons = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const responseListPokemons = await fetchPokemonList(21, 0);
            if (!isMountedRef.current) return;
            setPokemons(responseListPokemons);
        } catch (error) {
            if (!isMountedRef.current) return;
            setError(error as Error);
        } finally {
            if (isMountedRef.current) {
                setIsLoading(false);
            }
        }
    }, [fetchPokemonList]);

    useEffect(() => {
        isMountedRef.current = true;
        fetchPokemons();
        return () => {
            isMountedRef.current = false;
        };
    }, [fetchPokemons]);

    return {
        pokemons,
        isLoading,
        error,
        fetchPokemons,
        handleDetailPokemon,
    };
};
