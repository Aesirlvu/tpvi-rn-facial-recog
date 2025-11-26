import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
    Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Camera from '../../src/components/Camera';
import { FacialRecognitionAPI } from '../../src/services/api';
import { RootStackParamList } from '../../src/types';

type FacialRecognitionScreenNavigationProp = StackNavigationProp<RootStackParamList, 'FacialRecognition'>;

const { width, height } = Dimensions.get('window');

const FacialRecognitionScreen: React.FC = () => {
    const navigation = useNavigation<FacialRecognitionScreenNavigationProp>();
    const [isProcessing, setIsProcessing] = useState(false);

    const handleCapture = async (imageUri: string) => {
        setIsProcessing(true);

        try {
            const response = await FacialRecognitionAPI.recognizeFace(imageUri);

            if (response.success && response.data) {
                Alert.alert(
                    'Reconocimiento Exitoso',
                    `Usuario reconocido: ${response.data.cuil}`,
                    [
                        {
                            text: 'OK',
                            onPress: () => navigation.navigate('Home'),
                        },
                    ]
                );
            } else {
                Alert.alert('Error', response.error || 'No se pudo reconocer el rostro. Intente nuevamente.');
            }
        } catch (error) {
            Alert.alert('Error', 'Error al procesar la imagen. Intente nuevamente.');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleBack = () => {
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <Text style={styles.backButtonText}>← Volver</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Reconocimiento Facial</Text>
            </View>

            <View style={styles.cameraContainer}>
                <Camera
                    onCapture={handleCapture}
                    style={styles.camera}
                />
                <View style={styles.overlay}>
                    <View style={styles.faceGuide}>
                        <View style={styles.faceOutline} />
                    </View>
                    <Text style={styles.instructions}>
                        Posicione su rostro dentro de la guía y toque capturar
                    </Text>
                    {isProcessing && (
                        <View style={styles.processingOverlay}>
                            <Text style={styles.processingText}>Procesando...</Text>
                        </View>
                    )}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 50,
        paddingHorizontal: 20,
        paddingBottom: 20,
        backgroundColor: '#000',
    },
    backButton: {
        marginRight: 15,
    },
    backButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    title: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        flex: 1,
    },
    cameraContainer: {
        flex: 1,
        position: 'relative',
    },
    camera: {
        flex: 1,
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    faceGuide: {
        width: 250,
        height: 300,
        justifyContent: 'center',
        alignItems: 'center',
    },
    faceOutline: {
        width: 200,
        height: 250,
        borderWidth: 3,
        borderColor: '#fff',
        borderRadius: 100,
        borderStyle: 'dashed',
    },
    instructions: {
        color: '#fff',
        fontSize: 16,
        textAlign: 'center',
        marginTop: 30,
        paddingHorizontal: 20,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        padding: 10,
        borderRadius: 8,
    },
    processingOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    processingText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
});

export default FacialRecognitionScreen;