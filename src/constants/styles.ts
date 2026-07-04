import { ViewStyle, TextStyle, ImageStyle } from 'react-native';

export const ContainerStyles = {
    container: {
        flex: 1,
        backgroundColor: '#B9EBE9',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    } as ViewStyle,
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    } as ViewStyle,
    list: {
        width: '100%',
        marginTop: 20,
    } as ViewStyle,
    row: {
        justifyContent: 'space-between',
    } as ViewStyle,
    card: {
        flex: 1 / 3,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E8FFFE',
        backgroundColor: '#E8FFFE',
        borderRadius: 8,
        paddingVertical: 8,
        margin: 4,
    } as ViewStyle,
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: 16,
        gap: 8,
    } as ViewStyle,
    statFrame: {
        flex: 1,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E8FFFE',
        backgroundColor: '#E8FFFE',
        borderRadius: 8,
        paddingVertical: 12,
    } as ViewStyle,
    typesColumn: {
        flexDirection: 'row',
        marginTop: 16,
        alignItems: 'center',
        gap: 8,
    } as ViewStyle,
};

export const TextStyles = {
    title: {
        fontSize: 24,
        color: '#107A94',
        fontWeight: 'bold',
        textAlign: 'center',
    } as TextStyle,
    cardName: {
        fontSize: 16,
        textAlign: 'center',
        color: '#107A94',
    } as TextStyle,
    subtitle: {
        fontSize: 12,
        color: '#000',
    } as TextStyle,
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
    } as TextStyle,
    statLabel: {
        fontSize: 12,
        color: '#107A94',
    } as TextStyle,
    error: {
        color: '#107A94',
    } as TextStyle,
};

export const ImageStyles = {
    list: {
        width: 64,
        height: 64,
    } as ImageStyle,
    detail: {
        width: 168,
        height: 168,
    } as ImageStyle,
    type: {
        width: 32,
        height: 32,
        marginVertical: 4,
    } as ImageStyle,
};
