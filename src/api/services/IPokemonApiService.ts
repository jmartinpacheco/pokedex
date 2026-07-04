import { PokeResponse, PokeResponseDetail, PokeTypeDetailResponse } from '../objects/poke';

export interface IPokemonApiService {
    getListPokemons(limit: number, offset: number): Promise<PokeResponse>;
    getPokemonById(id: number): Promise<PokeResponseDetail>;
    getPokemonType(id: number): Promise<PokeTypeDetailResponse>;
}
