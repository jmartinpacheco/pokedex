import { apiClient } from '../client';
import { PokeResponse, PokeResponseDetail, PokeTypeDetailResponse } from '../objects/poke';
import { IPokemonApiService } from './IPokemonApiService';

export const pokemonService: IPokemonApiService = {
    getListPokemons: (limit: number, offset: number) =>
        apiClient.get<PokeResponse>(`pokemon?limit=${limit}&offset=${offset}`),
    getPokemonById: (id: number) => apiClient.get<PokeResponseDetail>(`pokemon/${id}`),
    getPokemonType: (id: number) => apiClient.get<PokeTypeDetailResponse>(`type/${id}`),
};
