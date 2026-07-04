import { Pokemon } from '../models/PokemonModel';

export interface IPokemonDataSource {
    getById(id: number): Promise<Pokemon | null>;
    save(pokemon: Pokemon): Promise<void>;
}
