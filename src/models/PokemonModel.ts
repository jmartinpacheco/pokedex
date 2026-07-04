import { TypesPoke } from './TypePokemonModel';
import { AbilitiesPoke } from './AbilityPokemonModel';
import { StatsPoke } from './StatPokemonModel';

export interface Pokemon {
    id: number;
    name: string;
    image: string;

    height: number;
    weight: number;
    experience: number;

    abilities: AbilitiesPoke[];
    types: TypesPoke[];
    stats: StatsPoke[];
}
