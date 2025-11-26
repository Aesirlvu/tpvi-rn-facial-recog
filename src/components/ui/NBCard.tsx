import React from 'react';
import { View, Text, Image, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { COLORS, BORDER_WIDTH, TYPOGRAPHY } from '../../theme/neobrutalism';

interface NBCardProps {
    title: string;
    subtitle?: string;
    imageUri?: string;
    onPress?: () => void;
    style?: StyleProp<ViewStyle>;
}

export const NBCard: React.FC<NBCardProps> = ({ title, subtitle, imageUri, onPress, style }) => {
    return (
        <View style={[styles.card, style]}>
            {imageUri && (
                <Image source={{ uri: imageUri }} style={styles.image} />
            )}
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.base0,
        borderWidth: BORDER_WIDTH,
        borderColor: COLORS.base900,
        shadowColor: COLORS.base900,
        shadowOffset: { width: 6, height: 6 },
        shadowOpacity: 1,
        shadowRadius: 0,
        width: '100%',
    },
    image: {
        width: '100%',
        height: 150,
        borderBottomWidth: BORDER_WIDTH,
        borderBottomColor: COLORS.base900,
        resizeMode: 'cover',
    },
    content: {
        padding: 20,
    },
    title: {
        ...TYPOGRAPHY.subtitle,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    subtitle: {
        ...TYPOGRAPHY.body,
        fontSize: 14,
        color: '#333',
    }
});
