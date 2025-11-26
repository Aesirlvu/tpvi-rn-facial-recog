import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { StorageService } from '../src/services/storage';
import { Note } from '../src/types/note';
import Camera from '../src/components/Camera';
import { COLORS, TYPOGRAPHY, COMMON_STYLES, BORDER_WIDTH } from '../src/theme/neobrutalism';
import { NBInput } from '../src/components/ui/NBInput';
import { NBButton } from '../src/components/ui/NBButton';

export default function CreateNoteScreen() {
    const router = useRouter();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [imageUri, setImageUri] = useState<string | null>(null);
    const [showCamera, setShowCamera] = useState(false);

    const handleSave = async () => {
        if (!title || !imageUri) {
            Alert.alert('ERROR', 'POR FAVOR COMPLETA EL TÍTULO Y AGREGA UNA IMAGEN.');
            return;
        }

        const newNote: Note = {
            id: Date.now().toString(),
            title,
            description,
            imageUri,
            date: new Date().toISOString(),
        };

        await StorageService.saveNote(newNote);
        router.replace('/');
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
            <Text style={styles.headerTitle}>NUEVA NOTA</Text>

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
                    <NBButton
                        title="ELIMINAR IMAGEN"
                        onPress={() => setImageUri(null)}
                        variant="danger"
                        style={{ marginTop: 12, width: '100%' }}
                    />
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
                title="GUARDAR NOTA"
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
    saveButton: {
        marginTop: 24,
        backgroundColor: COLORS.accentGreen, // Green for save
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
