import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { StorageService } from '../src/services/storage';
import { Note } from '../src/types/note';
import { COLORS, TYPOGRAPHY, COMMON_STYLES, BORDER_WIDTH } from '../src/theme/neobrutalism';
import { NBCard } from '../src/components/ui/NBCard';
import { NBButton } from '../src/components/ui/NBButton';
import { NBModal } from '../src/components/ui/NBModal';

export default function NotesListScreen() {
    const router = useRouter();
    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectionMode, setSelectionMode] = useState(false);
    const [selectedNotes, setSelectedNotes] = useState<Set<string>>(new Set());
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const loadNotes = async () => {
        setLoading(true);
        const data = await StorageService.getNotes();
        setNotes(data);
        setLoading(false);
    };

    useFocusEffect(
        useCallback(() => {
            loadNotes();
            // Reset selection mode when returning to screen
            setSelectionMode(false);
            setSelectedNotes(new Set());
        }, [])
    );

    const toggleNoteSelection = (noteId: string) => {
        const newSelected = new Set(selectedNotes);
        if (newSelected.has(noteId)) {
            newSelected.delete(noteId);
        } else {
            newSelected.add(noteId);
        }
        setSelectedNotes(newSelected);
    };

    const selectAll = () => {
        if (selectedNotes.size === notes.length) {
            setSelectedNotes(new Set());
        } else {
            setSelectedNotes(new Set(notes.map(n => n.id)));
        }
    };

    const handleDeleteSelected = async () => {
        for (const noteId of selectedNotes) {
            await StorageService.deleteNote(noteId);
        }
        setShowDeleteModal(false);
        setSelectionMode(false);
        setSelectedNotes(new Set());
        loadNotes();
    };

    const renderItem = ({ item }: { item: Note }) => (
        <TouchableOpacity
            onPress={() => {
                if (selectionMode) {
                    toggleNoteSelection(item.id);
                } else {
                    router.push(`/note/${item.id}`);
                }
            }}
            onLongPress={() => {
                if (!selectionMode) {
                    setSelectionMode(true);
                    setSelectedNotes(new Set([item.id]));
                }
            }}
            activeOpacity={0.9}
            style={styles.cardWrapper}
        >
            <NBCard
                title={item.title}
                subtitle={new Date(item.date).toLocaleDateString()}
                imageUri={item.imageUri}
            />
            {selectionMode && (
                <View style={styles.checkboxContainer}>
                    <View style={[
                        styles.checkbox,
                        selectedNotes.has(item.id) && styles.checkboxSelected
                    ]}>
                        {selectedNotes.has(item.id) && (
                            <Text style={styles.checkmark}>✓</Text>
                        )}
                    </View>
                </View>
            )}
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>MIS NOTAS</Text>
                {!selectionMode && notes.length > 0 && (
                    <TouchableOpacity onPress={() => setSelectionMode(true)}>
                        <Text style={styles.selectButton}>SELECCIONAR</Text>
                    </TouchableOpacity>
                )}
            </View>

            {selectionMode && (
                <View style={styles.selectionBar}>
                    <TouchableOpacity onPress={selectAll}>
                        <Text style={styles.selectionText}>
                            {selectedNotes.size === notes.length ? 'DESELECCIONAR TODO' : 'SELECCIONAR TODO'}
                        </Text>
                    </TouchableOpacity>
                    <Text style={styles.selectionCount}>
                        {selectedNotes.size} seleccionada{selectedNotes.size !== 1 ? 's' : ''}
                    </Text>
                    <View style={styles.selectionActions}>
                        <NBButton
                            title="CANCELAR"
                            onPress={() => {
                                setSelectionMode(false);
                                setSelectedNotes(new Set());
                            }}
                            variant="secondary"
                            style={styles.selectionButton}
                        />
                        <NBButton
                            title={`ELIMINAR (${selectedNotes.size})`}
                            onPress={() => setShowDeleteModal(true)}
                            variant="danger"
                            disabled={selectedNotes.size === 0}
                            style={styles.selectionButton}
                        />
                    </View>
                </View>
            )}

            {loading ? (
                <ActivityIndicator size="large" color={COLORS.base900} style={styles.loader} />
            ) : notes.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <View style={styles.emptyCard}>
                        <Text style={styles.emptyIcon}>📂</Text>
                        <Text style={styles.emptyTitle}>SIN NOTAS</Text>
                        <Text style={styles.emptySubtext}>NO HAY NADA POR AQUÍ</Text>
                        <NBButton
                            title="Agregar"
                            onPress={() => router.push('/create')}
                            style={styles.emptyButton}
                        />
                    </View>
                </View>
            ) : (
                <FlatList
                    data={notes}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.listContent}
                />
            )}

            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push('/create')}
                activeOpacity={0.9}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>

            <NBModal
                visible={showDeleteModal}
                title="¿ELIMINAR NOTAS?"
                message={`SE ELIMINARÁN ${selectedNotes.size} NOTA${selectedNotes.size !== 1 ? 'S' : ''}. ESTA ACCIÓN NO SE PUEDE DESHACER.`}
                onConfirm={handleDeleteSelected}
                onCancel={() => setShowDeleteModal(false)}
                confirmText="ELIMINAR"
                cancelText="CANCELAR"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...COMMON_STYLES.container,
        backgroundColor: '#F5F5F5',
    },
    header: {
        padding: 24,
        backgroundColor: COLORS.base900,
        borderBottomWidth: 3,
        borderBottomColor: COLORS.base900,
    },
    headerTitle: {
        ...TYPOGRAPHY.title,
        color: COLORS.base0,
        flex: 1,
    },
    selectButton: {
        ...TYPOGRAPHY.button,
        fontSize: 14,
        color: COLORS.secondary,
    },
    selectionBar: {
        backgroundColor: COLORS.base900,
        padding: 16,
        borderBottomWidth: 3,
        borderBottomColor: COLORS.secondary,
        gap: 12,
    },
    selectionText: {
        ...TYPOGRAPHY.button,
        fontSize: 14,
        color: COLORS.secondary,
    },
    selectionCount: {
        ...TYPOGRAPHY.body,
        color: COLORS.base0,
        fontWeight: 'bold',
    },
    selectionActions: {
        flexDirection: 'row',
        gap: 12,
    },
    selectionButton: {
        flex: 1,
    },
    cardWrapper: {
        position: 'relative',
        marginBottom: 16,
    },
    checkboxContainer: {
        position: 'absolute',
        top: 12,
        right: 12,
        zIndex: 10,
    },
    checkbox: {
        width: 32,
        height: 32,
        borderWidth: BORDER_WIDTH,
        borderColor: COLORS.base900,
        backgroundColor: COLORS.base0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxSelected: {
        backgroundColor: COLORS.primary,
    },
    checkmark: {
        color: COLORS.base0,
        fontSize: 20,
        fontWeight: 'bold',
    },
    loader: {
        marginTop: 50,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    emptyCard: {
        backgroundColor: COLORS.secondary,
        borderWidth: BORDER_WIDTH,
        borderColor: COLORS.base900,
        padding: 32,
        alignItems: 'center',
        shadowColor: COLORS.base900,
        shadowOffset: { width: 8, height: 8 },
        shadowOpacity: 1,
        shadowRadius: 0,
        width: '100%',
        maxWidth: 350,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyTitle: {
        ...TYPOGRAPHY.title,
        fontSize: 32,
        marginBottom: 8,
        textAlign: 'center',
    },
    emptySubtext: {
        ...TYPOGRAPHY.body,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 24,
        textAlign: 'center',
    },
    emptyButton: {
        width: '100%',
        backgroundColor: COLORS.base900,
    },
    listContent: {
        padding: 20,
    },
    columnWrapper: {
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    fab: {
        position: 'absolute',
        right: 24,
        bottom: 32,
        width: 64,
        height: 64,
        backgroundColor: COLORS.primary,
        borderWidth: 3,
        borderColor: COLORS.base900,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.base900,
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 0,
    },
    fabText: {
        fontSize: 40,
        fontWeight: 'bold',
        color: COLORS.primaryForeground,
        lineHeight: 44,
    },
});
