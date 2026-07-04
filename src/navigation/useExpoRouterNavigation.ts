import { useRouter } from 'expo-router';
import { ROUTES } from '../constants/routes';
import { IAppNavigation } from './IAppNavigation';

export const useExpoRouterNavigation = (): IAppNavigation => {
    const router = useRouter();

    return {
        goToPokemonDetail: (pokemonId: number) =>
            router.push({
                pathname: ROUTES.PATHS.POKEMON_DETAIL,
                params: { id: pokemonId },
            }),
        goBack: () => router.back(),
    };
};
