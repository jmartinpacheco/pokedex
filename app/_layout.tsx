import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
    return (
        <SafeAreaProvider initialMetrics={initialWindowMetrics}>
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="index" options={{ title: 'Pokédex' }} />
                <Stack.Screen name="pokemon/[id]" options={{ title: 'Detalle' }} />
            </Stack>
            <StatusBar style="auto" />
        </SafeAreaProvider>
    );
}
