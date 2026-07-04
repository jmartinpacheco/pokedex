import { View, Text, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ContainerStyles, TextStyles, ImageStyles } from '../../src/constants/styles';
import { usePokemonDetailViewModel } from '../../src/hooks/usePokemonDetailViewModel';
import { useExpoRouterNavigation } from '../../src/navigation/useExpoRouterNavigation';
import { PokeTypes } from '../../src/components/PokeTypes';
import { PokeStats } from '../../src/components/PokeStats';
import { PokeAbilities } from '../../src/components/PokeAbilities';
import { PokeData } from '../../src/components/PokeData';

export default function PokemonDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const navigation = useExpoRouterNavigation();
    const { pokemon, isLoading, error, handleClosePokemonDetail } = usePokemonDetailViewModel(Number(id), navigation);

    return (
        <View style={[ContainerStyles.container]}>
            {isLoading && <ActivityIndicator />}
            {error && <Text style={TextStyles.error}>{error.message}</Text>}
            {pokemon && (
                <>
                    <Image style={ImageStyles.detail} source={{ uri: pokemon.image }} contentFit="cover" />
                    <Text style={TextStyles.title}>
                        #{pokemon.id} - {pokemon.name.toUpperCase()}
                    </Text>

                    <PokeTypes types={pokemon.types} />
                    <PokeData pokemon={pokemon} />

                    <PokeAbilities abilities={pokemon.abilities} />
                    <PokeStats stats={pokemon.stats} />

                    <TouchableOpacity style={styles.closeButton} onPress={handleClosePokemonDetail}>
                        <View>
                            <Ionicons name="close-circle-outline" size={40} color="#107A94" />
                        </View>
                    </TouchableOpacity>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    closeButton: {
        backgroundColor: 'white',
        marginTop: 16,
        height: 42,
        borderRadius: 30,
        width: 42,
        alignItems: 'center',
    },
});
