import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { ContainerStyles, TextStyles } from '../src/constants/styles';
import { usePokemonViewModel } from '../src/hooks/usePokemonViewModel';
import { useExpoRouterNavigation } from '../src/navigation/useExpoRouterNavigation';
import { PokeItem } from '../src/components/PokeItem';

export default function HomeScreen() {
    const navigation = useExpoRouterNavigation();
    const { pokemons, handleDetailPokemon, isLoading, error } = usePokemonViewModel(navigation);

    return (
        <View style={ContainerStyles.container}>
            {isLoading && <ActivityIndicator />}
            {error && <Text style={TextStyles.error}>{error.message}</Text>}
            <View style={ContainerStyles.row}>
                <Text style={TextStyles.title}>Pokédex</Text>
            </View>
            <FlatList
                style={ContainerStyles.list}
                data={pokemons}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={ContainerStyles.row}
                renderItem={({ item }) => <PokeItem pokemon={item} handleDetailPokemon={handleDetailPokemon} />}
                ListEmptyComponent={
                    <View style={ContainerStyles.emptyContainer}>
                        <Text style={TextStyles.cardName}>Not Pokemons</Text>
                    </View>
                }
            />
        </View>
    );
}
