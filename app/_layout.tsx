import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { AuthProvider, useAuth } from '../src/context/auth';
import { COLORS, TYPOGRAPHY } from '../src/theme/neobrutalism';

function RootLayoutNav() {
    const { isAuthenticated, isLoading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (isLoading) return;

        const inAuthGroup = segments[0] === 'login';

        if (!isAuthenticated && !inAuthGroup) {
            router.replace('/login');
        } else if (isAuthenticated && inAuthGroup) {
            router.replace('/');
        }
    }, [isAuthenticated, segments, isLoading]);

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: COLORS.base900,
                },
                headerTintColor: COLORS.base0,
                headerTitleStyle: {
                    fontWeight: 'bold',
                    fontSize: TYPOGRAPHY.subtitle.fontSize,
                },
                headerShadowVisible: true,
            }}
        >
            <Stack.Screen name="index" options={{ headerShown: false, title: 'Mis Notas' }} />
            <Stack.Screen name="login" options={{ headerShown: false }} />
            <Stack.Screen name="create" options={{ title: 'Nueva Nota' }} />
            <Stack.Screen name="note/[id]" options={{ title: 'Detalle' }} />
            <Stack.Screen name="edit/[id]" options={{ title: 'Editar Nota' }} />
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <AuthProvider>
            <RootLayoutNav />
        </AuthProvider>
    );
}
