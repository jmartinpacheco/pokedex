import { getDatabase } from './db';
import { Pokemon } from '../models/PokemonModel';
import { IPokemonDataSource } from './IPokemonDataSource';

interface PokemonRow {
    id: number;
    name: string;
    image: string;
    height: number;
    weight: number;
    experience: number;
    abilities: string;
    types: string;
    stats: string;
}

const rowToPokemon = (row: PokemonRow): Pokemon => ({
    id: row.id,
    name: row.name,
    image: row.image,
    height: row.height,
    weight: row.weight,
    experience: row.experience,
    abilities: JSON.parse(row.abilities),
    types: JSON.parse(row.types),
    stats: JSON.parse(row.stats),
});

/**
 * Datos local (SQLite) para pokemons.
 */
export const pokemonLocalDataSource: IPokemonDataSource = {
    getById: async (id: number): Promise<Pokemon | null> => {
        const db = await getDatabase();
        const row = await db.getFirstAsync<PokemonRow>('SELECT * FROM pokemons WHERE id = ?', id);
        return row ? rowToPokemon(row) : null;
    },

    save: async (pokemon: Pokemon): Promise<void> => {
        const db = await getDatabase();
        await db.runAsync(
            `INSERT OR REPLACE INTO pokemons (id, name, image, height, weight, experience, abilities, types, stats)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            pokemon.id,
            pokemon.name,
            pokemon.image,
            pokemon.height,
            pokemon.weight,
            pokemon.experience,
            JSON.stringify(pokemon.abilities),
            JSON.stringify(pokemon.types),
            JSON.stringify(pokemon.stats),
        );
    },
};
