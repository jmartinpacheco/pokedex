import { pokemonService } from '../api/services/pokemonService';
import { IPokemonApiService } from '../api/services/IPokemonApiService';
import { PokeTypeDetailResponse } from '../api/objects/poke';
import { Pokemon } from '../models/PokemonModel';
import { pokemonLocalDataSource } from '../database/pokemonLocalDataSource';
import { IPokemonDataSource } from '../database/IPokemonDataSource';
import { IPokemonRepository } from './IPokemonRepository';

export const createPokemonRepository = (
    apiService: IPokemonApiService = pokemonService,
    localDataSource: IPokemonDataSource = pokemonLocalDataSource,
): IPokemonRepository => {
    // El catálogo de tipos se memoriza para no repetir requests cuando pokemons son del mismo tipo.
    const typeCache = new Map<number, Promise<PokeTypeDetailResponse>>();

    const getPokemonTypeDetail = (id: number): Promise<PokeTypeDetailResponse> => {
        const cached = typeCache.get(id);
        if (cached) {
            return cached;
        }

        const request = apiService.getPokemonType(id).catch((error) => {
            typeCache.delete(id);
            throw error;
        });
        typeCache.set(id, request);
        return request;
    };

    return {
        getPokemonList: async (limit: number, offset: number) => {
            const response = await apiService.getListPokemons(limit, offset);
            return response.results;
        },

        getPokemonDetail: (id: number) => apiService.getPokemonById(id),

        getPokemonTypeDetail,

        getCachedPokemon: (id: number) => localDataSource.getById(id),

        savePokemon: (pokemon: Pokemon) => localDataSource.save(pokemon),
    };
};

export const pokemonRepository: IPokemonRepository = createPokemonRepository();
