import React from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { COLORS, BORDER_WIDTH, TYPOGRAPHY } from '../../theme/neobrutalism';
import { NBButton } from './NBButton';

interface NBModalProps {
    visible: boolean;
    title: string;
    message?: string;
    onConfirm: () => void;
    onCancel: () => void;
    confirmText?: string;
    cancelText?: string;
    variant?: 'danger' | 'info';
}

export const NBModal: React.FC<NBModalProps> = ({
    visible,
    title,
    message,
    onConfirm,
    onCancel,
    confirmText = 'CONFIRMAR',
    cancelText = 'CANCELAR',
    variant = 'danger'
}) => {
    return (
        <Modal
            transparent
            visible={visible}
            animationType="fade"
            onRequestClose={onCancel}
        >
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <Text style={styles.title}>{title}</Text>
                    {message && <Text style={styles.message}>{message}</Text>}

                    <View style={styles.actions}>
                        <NBButton
                            title={confirmText}
                            onPress={onConfirm}
                            variant={variant === 'danger' ? 'danger' : 'primary'}
                            style={styles.confirmButton}
                        />
                        <NBButton
                            title={cancelText}
                            onPress={onCancel}
                            variant="secondary"
                            style={styles.cancelButton}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContainer: {
        backgroundColor: COLORS.base0,
        borderWidth: BORDER_WIDTH,
        borderColor: COLORS.base900,
        padding: 24,
        width: '100%',
        maxWidth: 400,
        shadowColor: COLORS.base900,
        shadowOffset: { width: 8, height: 8 },
        shadowOpacity: 1,
        shadowRadius: 0,
    },
    title: {
        ...TYPOGRAPHY.title,
        fontSize: 24,
        textAlign: 'center',
        marginBottom: 16,
    },
    message: {
        ...TYPOGRAPHY.body,
        textAlign: 'center',
        marginBottom: 24,
    },
    actions: {
        gap: 12,
    },
    confirmButton: {
        width: '100%',
    },
    cancelButton: {
        width: '100%',
    }
});
