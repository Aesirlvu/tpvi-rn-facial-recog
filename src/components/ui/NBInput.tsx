import React from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { COLORS, BORDER_WIDTH, TYPOGRAPHY } from '../../theme/neobrutalism';

interface NBInputProps extends TextInputProps {
    label?: string;
    error?: string;
}

export const NBInput: React.FC<NBInputProps> = ({ label, error, style, ...props }) => {
    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TextInput
                style={[
                    styles.input,
                    error ? styles.inputError : null,
                    style
                ]}
                placeholderTextColor="#666"
                {...props}
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    label: {
        ...TYPOGRAPHY.subtitle,
        fontSize: 16,
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    input: {
        backgroundColor: COLORS.base0,
        borderWidth: BORDER_WIDTH,
        borderColor: COLORS.base900,
        padding: 16,
        fontSize: 16,
        color: COLORS.base900,
        fontWeight: '500',
        borderRadius: 0, // Sharp corners
    },
    inputError: {
        borderColor: COLORS.error,
    },
    errorText: {
        color: COLORS.error,
        marginTop: 4,
        fontWeight: 'bold',
    }
});
