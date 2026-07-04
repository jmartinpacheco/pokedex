import { View, Text, StyleSheet } from 'react-native';
import { ContainerStyles, TextStyles, ImageStyles } from '../../src/constants/styles';
import { Image } from 'expo-image';
import { TypesPoke } from '../models/TypePokemonModel';

/* 
    Componente lista tipos de pokemon
*/
export const PokeTypes = ({ types }: { types: TypesPoke[] }) => {
    return (
        <View style={ContainerStyles.typesColumn}>
            {types.map((type) => (
                <View style={styles.typeColumn} key={type.name}>
                    <Image style={ImageStyles.type} source={{ uri: type.image }} contentFit="contain" />
                    <Text style={TextStyles.subtitle}>{type.name}</Text>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    typeColumn: {
        flexDirection: 'column',
        alignItems: 'center',
    },
});
