import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import { Camera as ExpoCamera, CameraView } from 'expo-camera';
import { CameraProps } from '../types';

const Camera: React.FC<CameraProps> = ({ onCapture, style }) => {
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const [isReady, setIsReady] = useState(false);
    const cameraRef = useRef<CameraView>(null);

    useEffect(() => {
        requestCameraPermission();
    }, []);

    const requestCameraPermission = async () => {
        try {
            const { status } = await ExpoCamera.requestCameraPermissionsAsync();
            setHasPermission(status === 'granted');
        } catch (error) {
            console.error('Error requesting camera permission:', error);
            setHasPermission(false);
        }
    };

    const takePicture = async () => {
        if (!cameraRef.current || !isReady) {
            Alert.alert('Camera not ready', 'Please wait for the camera to initialize.');
            return;
        }

        try {
            const photo = await cameraRef.current.takePictureAsync({
                quality: 0.7,
                base64: false,
                exif: false,
            });

            if (photo?.uri) {
                onCapture(photo.uri);
            }
        } catch (error) {
            console.error('Error taking picture:', error);
            Alert.alert('Error', 'Failed to take picture. Please try again.');
        }
    };

    const handleCameraReady = () => {
        setIsReady(true);
    };

    const handleMountError = (error: any) => {
        console.error('Camera mount error:', error);
        Alert.alert('Camera Error', 'Unable to access camera. Please check permissions.');
    };

    if (hasPermission === null) {
        return (
            <View style={[styles.container, style]}>
                <Text style={styles.permissionText}>Requesting camera permission...</Text>
            </View>
        );
    }

    if (hasPermission === false) {
        return (
            <View style={[styles.container, style]}>
                <Text style={styles.permissionText}>
                    Camera permission denied. Please enable camera access in settings.
                </Text>
                <TouchableOpacity style={styles.retryButton} onPress={requestCameraPermission}>
                    <Text style={styles.retryText}>Retry</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={[styles.container, style]}>
            <CameraView
                ref={cameraRef}
                style={styles.camera}
                onCameraReady={handleCameraReady}
                onMountError={handleMountError}
            >
                <View style={styles.overlay}>
                    <View style={styles.controls}>
                        <TouchableOpacity
                            style={styles.captureButton}
                            onPress={takePicture}
                            disabled={!isReady}
                        >
                            <View style={styles.captureButtonInner} />
                        </TouchableOpacity>
                    </View>
                </View>
            </CameraView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    camera: {
        flex: 1,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    controls: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 40,
    },
    captureButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    captureButtonInner: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#fff',
    },
    permissionText: {
        color: '#fff',
        fontSize: 16,
        textAlign: 'center',
        padding: 20,
    },
    retryButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
        marginTop: 20,
    },
    retryText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default Camera;