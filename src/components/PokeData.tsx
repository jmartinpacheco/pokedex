import { View, Text } from 'react-native';
import { ContainerStyles, TextStyles } from '../../src/constants/styles';
import { Pokemon } from '../models/PokemonModel';

/* 
    Componente información general del pokemon
*/
export const PokeData = ({ pokemon }: { pokemon: Pokemon }) => {
    return (
        <View style={[ContainerStyles.statsRow]}>
            <View style={ContainerStyles.statFrame}>
                <Text style={TextStyles.statValue}>{pokemon.experience}</Text>
                <Text style={TextStyles.statLabel}>Experience</Text>
            </View>
            <View style={ContainerStyles.statFrame}>
                <Text style={TextStyles.statValue}>{pokemon.height}</Text>
                <Text style={TextStyles.statLabel}>Height</Text>
            </View>
            <View style={ContainerStyles.statFrame}>
                <Text style={TextStyles.statValue}>{pokemon.weight}</Text>
                <Text style={TextStyles.statLabel}>Weight</Text>
            </View>
        </View>
    );
};
