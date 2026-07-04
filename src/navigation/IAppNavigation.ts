/**
 * Puerto de navegación
 */
export interface IAppNavigation {
    goToPokemonDetail(pokemonId: number): void;
    goBack(): void;
}
