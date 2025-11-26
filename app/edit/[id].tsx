import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { StorageService } from '../../src/services/storage';
import { Note } from '../../src/types/note';
import Camera from '../../src/components/Camera';
import { COLORS, TYPOGRAPHY, COMMON_STYLES, BORDER_WIDTH } from '../../src/theme/neobrutalism';
import { NBInput } from '../../src/components/ui/NBInput';
import { NBButton } from '../../src/components/ui/NBButton';

export default function EditNoteScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [imageUri, setImageUri] = useState<string | null>(null);
    const [showCamera, setShowCamera] = useState(false);
    const [originalNote, setOriginalNote] = useState<Note | null>(null);

    useEffect(() => {
        loadNote();
    }, [id]);

    const loadNote = async () => {
        if (!id) return;
        setLoading(true);
        const notes = await StorageService.getNotes();
        const foundNote = notes.find((n) => n.id === id);
        if (foundNote) {
            setOriginalNote(foundNote);
            setTitle(foundNote.title);
            setDescription(foundNote.description);
            setImageUri(foundNote.imageUri);
        }
        setLoading(false);
    };

    const handleSave = async () => {
        if (!title || !imageUri || !originalNote) {
            Alert.alert('ERROR', 'POR FAVOR COMPLETA EL TÍTULO Y AGREGA UNA IMAGEN.');
            return;
        }

        const updatedNote: Note = {
            ...originalNote,
            title,
            description,
            imageUri,
            date: new Date().toISOString(),
        };

        await StorageService.updateNote(updatedNote);
        router.replace(`/note/${id}`);
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            setImageUri(result.assets[0].uri);
        }
    };

    const handleCameraCapture = (uri: string) => {
        setImageUri(uri);
        setShowCamera(false);
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color={COLORS.base900} />
            </View>
        );
    }

    if (!originalNote) {
        return (
            <View style={styles.centerContainer}>
                <Text style={TYPOGRAPHY.subtitle}>NOTA NO ENCONTRADA</Text>
            </View>
        );
    }

    if (showCamera) {
        return (
            <View style={{ flex: 1 }}>
                <Camera onCapture={handleCameraCapture} style={{ flex: 1 }} />
                <TouchableOpacity
                    style={styles.closeCameraButton}
                    onPress={() => setShowCamera(false)}
                >
                    <Text style={styles.closeCameraText}>CANCELAR</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.headerTitle}>EDITAR NOTA</Text>

            <NBInput
                label="TÍTULO"
                value={title}
                onChangeText={setTitle}
                placeholder="TÍTULO DE LA NOTA"
            />

            <NBInput
                label="DESCRIPCIÓN"
                value={description}
                onChangeText={setDescription}
                placeholder="DESCRIPCIÓN (OPCIONAL)"
                multiline
                numberOfLines={4}
                style={{ height: 100, textAlignVertical: 'top' }}
            />

            <Text style={styles.label}>IMAGEN</Text>
            {imageUri ? (
                <View style={styles.imagePreviewContainer}>
                    <Image source={{ uri: imageUri }} style={styles.imagePreview} />
                    <View style={styles.imageActions}>
                        <NBButton
                            title="CAMBIAR (CÁMARA)"
                            onPress={() => setShowCamera(true)}
                            style={{ flex: 1 }}
                        />
                        <NBButton
                            title="CAMBIAR (GALERÍA)"
                            onPress={pickImage}
                            variant="secondary"
                            style={{ flex: 1 }}
                        />
                    </View>
                </View>
            ) : (
                <View style={styles.imageButtons}>
                    <NBButton
                        title="TOMAR FOTO"
                        onPress={() => setShowCamera(true)}
                        style={{ flex: 1 }}
                    />
                    <NBButton
                        title="GALERÍA"
                        onPress={pickImage}
                        variant="secondary"
                        style={{ flex: 1 }}
                    />
                </View>
            )}

            <NBButton
                title="GUARDAR CAMBIOS"
                onPress={handleSave}
                style={styles.saveButton}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        ...COMMON_STYLES.container,
        padding: 24,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        ...TYPOGRAPHY.title,
        marginBottom: 32,
    },
    label: {
        ...TYPOGRAPHY.subtitle,
        fontSize: 16,
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    imageButtons: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    imagePreviewContainer: {
        marginBottom: 24,
        borderWidth: BORDER_WIDTH,
        borderColor: COLORS.base900,
        padding: 12,
        backgroundColor: COLORS.base0,
        shadowColor: COLORS.base900,
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 0,
    },
    imagePreview: {
        width: '100%',
        height: 200,
        borderWidth: BORDER_WIDTH,
        borderColor: COLORS.base900,
        resizeMode: 'cover',
    },
    imageActions: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 12,
    },
    saveButton: {
        marginTop: 24,
        backgroundColor: COLORS.accentGreen,
    },
    closeCameraButton: {
        position: 'absolute',
        top: 40,
        left: 20,
        backgroundColor: COLORS.base900,
        padding: 12,
        borderWidth: 2,
        borderColor: COLORS.base0,
    },
    closeCameraText: {
        color: COLORS.base0,
        fontWeight: 'bold',
    },
});
