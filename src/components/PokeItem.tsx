import { View, Text, TouchableOpacity } from 'react-native';
import { ContainerStyles, TextStyles, ImageStyles } from '../../src/constants/styles';
import { Image } from 'expo-image';
import { Pokemon } from '../models/PokemonModel';

/* 
    Componente para mostrar la información simple de un pokemon
*/
export const PokeItem = ({
    pokemon,
    handleDetailPokemon,
}: {
    pokemon: Pokemon;
    handleDetailPokemon: (pokemonId: number) => void;
}) => {
    return (
        <TouchableOpacity style={ContainerStyles.card} onPress={() => handleDetailPokemon(pokemon.id)}>
            <View>
                <Image
                    style={ImageStyles.list}
                    source={{ uri: pokemon.image }}
                    contentFit="cover"
                    onError={(e) => console.error('[Evidence] image load error:', pokemon, e)}
                />
                <Text style={TextStyles.cardName}>{pokemon.name}</Text>
            </View>
        </TouchableOpacity>
    );
};
