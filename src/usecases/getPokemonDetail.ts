import { Pokemon } from '../models/PokemonModel';
import { TypesPoke } from '../models/TypePokemonModel';
import { PokeResponseDetail } from '../api/objects/poke';
import { IPokemonRepository } from '../repositories/IPokemonRepository';
import { pokemonRepository } from '../repositories/pokemonRepository';

export const parseIdFromUrl = (url?: string): number => Number(url?.split('/').filter(Boolean).pop());

const buildPokemonTypes = async (
    repository: IPokemonRepository,
    pokeDetail: PokeResponseDetail,
): Promise<TypesPoke[]> => {
    if ((pokeDetail.types?.length ?? 0) === 0) {
        return [];
    }

    return Promise.all(
        pokeDetail.types!.map(async (type) => {
            const pokemonTypeId = parseIdFromUrl(type.type.url);
            const pokeTypeDetailResponse = await repository.getPokemonTypeDetail(pokemonTypeId);
            return {
                name: type.type.name,
                image: pokeTypeDetailResponse.sprites['generation-viii']['sword-shield'].symbol_icon,
            };
        }),
    );
};

/** Arma el modelo de dominio de un pokemon a partir de las respuestas de la API. */
const buildPokemonFromApi = async (repository: IPokemonRepository, id: number): Promise<Pokemon> => {
    const pokeDetail = await repository.getPokemonDetail(id);
    const types = await buildPokemonTypes(repository, pokeDetail);

    return {
        id,
        name: pokeDetail.name ?? '',
        image: pokeDetail.sprites?.front_default ?? '',
        height: pokeDetail.height ?? 0,
        weight: pokeDetail.weight ?? 0,
        experience: pokeDetail.base_experience ?? 0,
        abilities: pokeDetail.abilities?.map((ability) => ({ name: ability.ability.name })) ?? [],
        types,
        stats: pokeDetail.stats?.map((stat) => ({ name: stat.stat.name, value: stat.base_stat })) ?? [],
    };
};

/**
 * Caso de uso: obtiene el detalle de un pokemon
 */
export const getPokemonDetail = async (
    id: number,
    repository: IPokemonRepository = pokemonRepository,
): Promise<Pokemon> => {
    const cached = await repository.getCachedPokemon(id);
    if (cached) {
        return cached;
    }

    const pokemon = await buildPokemonFromApi(repository, id);
    await repository.savePokemon(pokemon);
    return pokemon;
};
