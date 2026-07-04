import { Pokemon } from '../models/PokemonModel';
import { IPokemonRepository } from '../repositories/IPokemonRepository';
import { pokemonRepository } from '../repositories/pokemonRepository';
import { mapWithConcurrency } from '../utils/concurrency';
import { getPokemonDetail, parseIdFromUrl } from './getPokemonDetail';

const DETAIL_FETCH_CONCURRENCY = 5;

/**
 * Caso de uso: obtiene la lista de pokemons
 */
export const getPokemonList = async (
    limit: number,
    offset: number,
    repository: IPokemonRepository = pokemonRepository,
): Promise<Pokemon[]> => {
    const results = await repository.getPokemonList(limit, offset);
    return mapWithConcurrency(results, DETAIL_FETCH_CONCURRENCY, (pokemon) =>
        getPokemonDetail(parseIdFromUrl(pokemon.url), repository),
    );
};
