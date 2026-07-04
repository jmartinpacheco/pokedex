import { Pokemon } from '../models/PokemonModel';
import { PokeSimple, PokeResponseDetail, PokeTypeDetailResponse } from '../api/objects/poke';

/**
 * Puerto de acceso a datos (API + SQLite)
 */
export interface IPokemonRepository {
    getPokemonList(limit: number, offset: number): Promise<PokeSimple[]>;
    getPokemonDetail(id: number): Promise<PokeResponseDetail>;
    getPokemonTypeDetail(id: number): Promise<PokeTypeDetailResponse>;
    getCachedPokemon(id: number): Promise<Pokemon | null>;
    savePokemon(pokemon: Pokemon): Promise<void>;
}
