import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../src/context/auth';
import { COLORS, TYPOGRAPHY, COMMON_STYLES } from '../src/theme/neobrutalism';
import { NBButton } from '../src/components/ui/NBButton';
import { NBInput } from '../src/components/ui/NBInput';

export default function LoginScreen() {
    const { login } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        if (username.trim() && password.trim()) {
            await login();
        } else {
            Alert.alert('Error', 'Por favor ingresa usuario y contraseña.');
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>PHOTO NOTES</Text>
                <Text style={styles.subtitle}>LOGIN</Text>

                <View style={styles.form}>
                    <NBInput
                        label="USUARIO"
                        value={username}
                        onChangeText={setUsername}
                        placeholder="INGRESA TU USUARIO"
                        autoCapitalize="none"
                    />

                    <NBInput
                        label="CONTRASEÑA"
                        value={password}
                        onChangeText={setPassword}
                        placeholder="INGRESA TU CONTRASEÑA"
                        secureTextEntry
                    />

                    <NBButton
                        title="INGRESAR"
                        onPress={handleLogin}
                        style={styles.button}
                    />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...COMMON_STYLES.container,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: COLORS.secondary, // Yellow background for high impact
    },
    content: {
        backgroundColor: COLORS.base0,
        borderWidth: 3,
        borderColor: COLORS.base900,
        padding: 32,
        shadowColor: COLORS.base900,
        shadowOffset: { width: 8, height: 8 },
        shadowOpacity: 1,
        shadowRadius: 0,
    },
    title: {
        ...TYPOGRAPHY.title,
        fontSize: 32,
        textAlign: 'center',
        marginBottom: 8,
        color: COLORS.primary,
    },
    subtitle: {
        ...TYPOGRAPHY.subtitle,
        textAlign: 'center',
        marginBottom: 32,
    },
    form: {
        gap: 16,
    },
    button: {
        marginTop: 16,
    }
});
