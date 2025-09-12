import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Alert, ActivityIndicator } from 'react-native';
import { CameraView, Camera } from 'expo-camera';
import { BarcodeScannerProps } from '../types';

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onBarcodeScanned, onCancel, style }) => {
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const [isReady, setIsReady] = useState(false);
    const [isScanning, setIsScanning] = useState(true);
    const cameraRef = useRef<CameraView>(null);

    useEffect(() => {
        requestCameraPermission();
    }, []);

    const requestCameraPermission = async () => {
        try {
            const { status } = await Camera.requestCameraPermissionsAsync();
            setHasPermission(status === 'granted');
        } catch (error) {
            console.error('Error requesting camera permission:', error);
            setHasPermission(false);
        }
    };

    const handleBarcodeScanned = (scanningResult: any) => {
        if (!isScanning) return;

        setIsScanning(false);
        const { data } = scanningResult;

        if (data && data.trim()) {
            onBarcodeScanned(data.trim());
        } else {
            Alert.alert('Error', 'Código no válido. Por favor intente nuevamente.');
            setIsScanning(true);
        }
    };

    const handleCameraReady = () => {
        setIsReady(true);
    };

    const handleMountError = (error: any) => {
        console.error('Camera mount error:', error);
        Alert.alert('Error de Cámara', 'No se pudo acceder a la cámara. Por favor verifique los permisos.');
    };

    const handleRetry = () => {
        setIsScanning(true);
    };

    if (hasPermission === null) {
        return (
            <View style={[styles.container, style]}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Text style={styles.permissionText}>Solicitando permiso de cámara...</Text>
            </View>
        );
    }

    if (hasPermission === false) {
        return (
            <View style={[styles.container, style]}>
                <Text style={styles.permissionText}>
                    Permiso de cámara denegado. Por favor habilite el acceso a la cámara en la configuración.
                </Text>
                <TouchableOpacity style={styles.retryButton} onPress={requestCameraPermission}>
                    <Text style={styles.retryText}>Reintentar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
                    <Text style={styles.cancelText}>Cancelar</Text>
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
                onBarcodeScanned={isScanning ? handleBarcodeScanned : undefined}
                barcodeScannerSettings={{
                    barcodeTypes: ["qr", "ean13", "code128", "upc_a", "ean8", "code39", "upc_e"],
                }}
                facing="back"
            >
                <View style={styles.overlay}>
                    {/* Escaneo frame */}
                    <View style={styles.scannerFrame}>
                        <View style={styles.cornerTopLeft} />
                        <View style={styles.cornerTopRight} />
                        <View style={styles.cornerBottomLeft} />
                        <View style={styles.cornerBottomRight} />
                    </View>

                    {/* Instructions */}
                    <View style={styles.instructionsContainer}>
                        <Text style={styles.instructionsText}>
                            {isScanning ? 'Apunte el código hacia el marco' : 'Código detectado'}
                        </Text>
                    </View>

                    {/* Controls */}
                    <View style={styles.controls}>
                        {!isScanning && (
                            <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
                                <Text style={styles.retryText}>Escanear Otro</Text>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
                            <Text style={styles.cancelText}>Cancelar</Text>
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
    scannerFrame: {
        position: 'absolute',
        top: '30%',
        left: '15%',
        width: '70%',
        height: '30%',
        borderWidth: 2,
        borderColor: 'rgba(0, 122, 255, 0.3)',
        backgroundColor: 'rgba(0, 122, 255, 0.1)',
    },
    cornerTopLeft: {
        position: 'absolute',
        top: -2,
        left: -2,
        width: 20,
        height: 20,
        borderTopWidth: 3,
        borderLeftWidth: 3,
        borderColor: '#007AFF',
    },
    cornerTopRight: {
        position: 'absolute',
        top: -2,
        right: -2,
        width: 20,
        height: 20,
        borderTopWidth: 3,
        borderRightWidth: 3,
        borderColor: '#007AFF',
    },
    cornerBottomLeft: {
        position: 'absolute',
        bottom: -2,
        left: -2,
        width: 20,
        height: 20,
        borderBottomWidth: 3,
        borderLeftWidth: 3,
        borderColor: '#007AFF',
    },
    cornerBottomRight: {
        position: 'absolute',
        bottom: -2,
        right: -2,
        width: 20,
        height: 20,
        borderBottomWidth: 3,
        borderRightWidth: 3,
        borderColor: '#007AFF',
    },
    instructionsContainer: {
        position: 'absolute',
        top: '65%',
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    instructionsText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
    },
    controls: {
        position: 'absolute',
        bottom: 40,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        paddingHorizontal: 20,
    },
    retryButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        flex: 1,
    },
    cancelButton: {
        backgroundColor: '#FF3B30',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        flex: 1,
    },
    retryText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    cancelText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    permissionText: {
        color: '#fff',
        fontSize: 16,
        textAlign: 'center',
        padding: 20,
        marginBottom: 20,
    },
});

export default BarcodeScanner;