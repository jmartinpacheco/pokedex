export default ({ config }: any): any => ({
    ...config,
    plugins: [...(config?.plugins || []), 'expo-sqlite'],
    extra: {
        ...(config?.extra || {}),
        apiUrl: 'https://pokeapi.co/api/v2/',
    },
});
