import { View, Text } from 'react-native';
import { ContainerStyles, TextStyles } from '../../src/constants/styles';
import { StatsPoke } from '../models/StatPokemonModel';

/* 
    Componente lista estadisticas del pokemon
*/
export const PokeStats = ({ stats }: { stats: StatsPoke[] }) => {
    return (
        <View style={ContainerStyles.statsRow}>
            {stats.map((stat) => (
                <View key={stat.name} style={ContainerStyles.statFrame}>
                    <Text style={TextStyles.statValue}>{stat.value}</Text>
                    <Text style={TextStyles.statLabel}>{stat.name}</Text>
                </View>
            ))}
        </View>
    );
};
