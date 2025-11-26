import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, StyleProp } from 'react-native';
import { COLORS, BORDER_WIDTH, TYPOGRAPHY } from '../../theme/neobrutalism';

interface NBButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'danger';
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    disabled?: boolean;
}

export const NBButton: React.FC<NBButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    style,
    textStyle,
    disabled
}) => {
    const [isPressed, setIsPressed] = useState(false);

    const getBackgroundColor = () => {
        if (disabled) return COLORS.base0;
        switch (variant) {
            case 'primary': return COLORS.primary;
            case 'secondary': return COLORS.secondary;
            case 'danger': return COLORS.primary; // Red for danger too
            default: return COLORS.primary;
        }
    };

    const getTextColor = () => {
        if (disabled) return '#666'; // Dark gray
        switch (variant) {
            case 'primary': return COLORS.primaryForeground;
            case 'secondary': return COLORS.secondaryForeground;
            case 'danger': return COLORS.primaryForeground;
            default: return COLORS.primaryForeground;
        }
    };

    const dynamicStyles = {
        backgroundColor: getBackgroundColor(),
        transform: [{ translateY: isPressed ? 4 : 0 }, { translateX: isPressed ? 4 : 0 }],
        // Remove shadow when pressed to simulate "pressing down"
        shadowOffset: isPressed ? { width: 0, height: 0 } : { width: 4, height: 4 },
    };

    return (
        <TouchableOpacity
            activeOpacity={1}
            onPressIn={() => !disabled && setIsPressed(true)}
            onPressOut={() => !disabled && setIsPressed(false)}
            onPress={onPress}
            disabled={disabled}
            style={[
                styles.button,
                dynamicStyles,
                disabled && styles.disabled,
                style
            ]}
        >
            <Text style={[
                styles.text,
                { color: getTextColor() },
                textStyle
            ]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        borderWidth: BORDER_WIDTH,
        borderColor: COLORS.base900,
        paddingVertical: 16,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: COLORS.base900,
        shadowOpacity: 1,
        shadowRadius: 0,
        marginBottom: 8, // Space for shadow
        marginRight: 8, // Space for shadow
    },
    disabled: {
        borderColor: '#666',
        shadowColor: 'transparent',
    },
    text: {
        ...TYPOGRAPHY.button,
    }
});
