import { View, Text, StyleSheet } from 'react-native';
import { TextStyles } from '../../src/constants/styles';
import { AbilitiesPoke } from '../models/AbilityPokemonModel';

/* 
    Componente lista habilidades del pokemon
*/
export const PokeAbilities = ({ abilities }: { abilities: AbilitiesPoke[] }) => {
    return (
        <View style={styles.abilitiesContainer}>
            <Text style={TextStyles.statValue}>Abilities:</Text>
            {abilities.map((ability) => (
                <View key={ability.name}>
                    <Text style={TextStyles.statLabel}>{ability.name}</Text>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    abilitiesContainer: {
        justifyContent: 'space-between',
        width: '100%',
        marginTop: 16,
    },
});
