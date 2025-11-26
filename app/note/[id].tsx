import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StorageService } from '../../src/services/storage';
import { Note } from '../../src/types/note';
import { COLORS, TYPOGRAPHY, COMMON_STYLES, BORDER_WIDTH } from '../../src/theme/neobrutalism';
import { NBButton } from '../../src/components/ui/NBButton';
import { NBModal } from '../../src/components/ui/NBModal';

export default function NoteDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const [note, setNote] = useState<Note | null>(null);
    const [loading, setLoading] = useState(true);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    useEffect(() => {
        loadNote();
    }, [id]);

    const loadNote = async () => {
        if (!id) return;
        setLoading(true);
        const notes = await StorageService.getNotes();
        const foundNote = notes.find((n) => n.id === id);
        setNote(foundNote || null);
        setLoading(false);
    };

    const handleDelete = async () => {
        if (note) {
            await StorageService.deleteNote(note.id);
            setShowDeleteModal(false);
            router.replace('/');
        }
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color={COLORS.base900} />
            </View>
        );
    }

    if (!note) {
        return (
            <View style={styles.centerContainer}>
                <Text style={TYPOGRAPHY.subtitle}>NOTA NO ENCONTRADA</Text>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Image source={{ uri: note.imageUri }} style={styles.image} />

            <View style={styles.content}>
                <Text style={styles.title}>{note.title}</Text>
                <Text style={styles.date}>{new Date(note.date).toLocaleString()}</Text>

                <View style={styles.descriptionContainer}>
                    <Text style={styles.description}>{note.description}</Text>
                </View>
            </View>

            <View style={styles.actions}>
                <NBButton
                    title="EDITAR"
                    onPress={() => router.push(`/edit/${note.id}`)}
                    variant="secondary"
                    style={{ flex: 1 }}
                />
                <NBButton
                    title="ELIMINAR"
                    onPress={() => setShowDeleteModal(true)}
                    variant="danger"
                    style={{ flex: 1 }}
                />
            </View>

            <NBModal
                visible={showDeleteModal}
                title="¿ELIMINAR NOTA?"
                message="ESTA ACCIÓN NO SE PUEDE DESHACER."
                onConfirm={handleDelete}
                onCancel={() => setShowDeleteModal(false)}
                confirmText="ELIMINAR"
                cancelText="CANCELAR"
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        ...COMMON_STYLES.container,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: 300,
        borderBottomWidth: BORDER_WIDTH,
        borderBottomColor: COLORS.base900,
        resizeMode: 'cover',
    },
    content: {
        padding: 24,
    },
    title: {
        ...TYPOGRAPHY.title,
        marginBottom: 8,
    },
    date: {
        ...TYPOGRAPHY.body,
        fontSize: 14,
        color: '#666',
        marginBottom: 24,
        fontWeight: 'bold',
    },
    descriptionContainer: {
        borderWidth: BORDER_WIDTH,
        borderColor: COLORS.base900,
        padding: 16,
        backgroundColor: '#F0F0F0',
        shadowColor: COLORS.base900,
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 0,
    },
    description: {
        ...TYPOGRAPHY.body,
        lineHeight: 24,
    },
    actions: {
        flexDirection: 'row',
        padding: 24,
        gap: 16,
    },
});
