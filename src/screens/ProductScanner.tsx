import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import BarcodeScanner from '../components/BarcodeScanner';
import { ProductService } from '../services/productService';
import { Product, ProductFormData, RootStackParamList } from '../types';

type ProductScannerScreenNavigationProp = StackNavigationProp<RootStackParamList, 'ProductScanner'>;
type ProductScannerScreenRouteProp = RouteProp<RootStackParamList, 'ProductScanner'>;

const ProductScanner: React.FC = () => {
    const navigation = useNavigation<ProductScannerScreenNavigationProp>();
    const route = useRoute<ProductScannerScreenRouteProp>();
    const { existingProduct } = route.params || {};

    const [showScanner, setShowScanner] = useState(!existingProduct);
    const [showForm, setShowForm] = useState(!!existingProduct);
    const [scannedBarcode, setScannedBarcode] = useState(existingProduct?.barcode || '');
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState<ProductFormData>({
        name: existingProduct?.name || '',
        description: existingProduct?.description || '',
        price: existingProduct?.price?.toString() || '',
    });

    const handleBarcodeScanned = async (barcode: string) => {
        setScannedBarcode(barcode);

        const existing = ProductService.getProductByBarcode(barcode);

        if (existing) {
            Alert.alert(
                'Producto Existente',
                `Ya existe un producto con este código: ${existing.name}`,
                [
                    { text: 'Editar', onPress: () => handleEditExisting(existing) },
                    { text: 'Escanear Otro', onPress: () => setShowScanner(true) },
                    { text: 'Cancelar', onPress: () => navigation.goBack() },
                ]
            );
        } else {
            setShowScanner(false);
            setShowForm(true);
            setFormData({
                name: '',
                description: '',
                price: '',
            });
        }
    };

    const handleEditExisting = (product: Product) => {
        setFormData({
            name: product.name,
            description: product.description || '',
            price: product.price?.toString() || '',
        });
        setShowScanner(false);
        setShowForm(true);
    };

    const handleSaveProduct = async () => {
        const errors = ProductService.validateProductFormData(formData);

        if (errors.length > 0) {
            Alert.alert('Error de Validación', errors.join('\n'));
            return;
        }

        setIsLoading(true);

        try {
            let result: Product | null;

            if (existingProduct) {
                result = ProductService.updateProduct(existingProduct.id, formData);
                if (result) {
                    Alert.alert('Éxito', 'Producto actualizado correctamente');
                } else {
                    Alert.alert('Error', 'No se pudo actualizar el producto');
                }
            } else {
                result = ProductService.createProduct(scannedBarcode, formData);
                Alert.alert('Éxito', 'Producto agregado correctamente');
            }

            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Ocurrió un error al guardar el producto');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancelScan = () => {
        setShowScanner(false);
        navigation.goBack();
    };

    const handleScanNew = () => {
        setShowScanner(true);
        setShowForm(false);
        setScannedBarcode('');
    };

    if (showScanner) {
        return (
            <BarcodeScanner
                onBarcodeScanned={handleBarcodeScanned}
                onCancel={handleCancelScan}
            />
        );
    }

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView style={styles.container}>
                <View style={styles.content}>
                    <Text style={styles.title}>
                        {existingProduct ? 'Editar Producto' : 'Agregar Nuevo Producto'}
                    </Text>

                    {scannedBarcode && (
                        <View style={styles.barcodeContainer}>
                            <Text style={styles.barcodeLabel}>Código de Barras:</Text>
                            <Text style={styles.barcodeValue}>{scannedBarcode}</Text>
                            {!existingProduct && (
                                <TouchableOpacity
                                    style={styles.rescanButton}
                                    onPress={handleScanNew}
                                >
                                    <Text style={styles.rescanButtonText}>Escanear Otro</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    )}

                    <View style={styles.formContainer}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Nombre del Producto *</Text>
                            <TextInput
                                style={styles.input}
                                value={formData.name}
                                onChangeText={(text) => setFormData({ ...formData, name: text })}
                                placeholder="Ingrese el nombre del producto"
                                editable={!isLoading}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Descripción</Text>
                            <TextInput
                                style={[styles.input, styles.textArea]}
                                value={formData.description}
                                onChangeText={(text) => setFormData({ ...formData, description: text })}
                                placeholder="Ingrese la descripción del producto"
                                multiline
                                numberOfLines={3}
                                editable={!isLoading}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Precio</Text>
                            <TextInput
                                style={styles.input}
                                value={formData.price}
                                onChangeText={(text) => setFormData({ ...formData, price: text })}
                                placeholder="0.00"
                                keyboardType="decimal-pad"
                                editable={!isLoading}
                            />
                        </View>
                    </View>

                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[styles.saveButton, isLoading && styles.disabledButton]}
                            onPress={handleSaveProduct}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <ActivityIndicator color="#fff" size="small" />
                            ) : (
                                <Text style={styles.saveButtonText}>
                                    {existingProduct ? 'Actualizar' : 'Guardar'} Producto
                                </Text>
                            )}
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => navigation.goBack()}
                            disabled={isLoading}
                        >
                            <Text style={styles.cancelButtonText}>Cancelar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
        textAlign: 'center',
    },
    barcodeContainer: {
        backgroundColor: '#e3f2fd',
        padding: 15,
        borderRadius: 8,
        marginBottom: 20,
        alignItems: 'center',
    },
    barcodeLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 5,
    },
    barcodeValue: {
        fontSize: 18,
        fontWeight: '600',
        color: '#007AFF',
        marginBottom: 10,
    },
    rescanButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 6,
    },
    rescanButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    formContainer: {
        marginBottom: 30,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        color: '#333',
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    buttonContainer: {
        gap: 15,
    },
    saveButton: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    cancelButton: {
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    cancelButtonText: {
        color: '#333',
        fontSize: 16,
        fontWeight: '600',
    },
    disabledButton: {
        backgroundColor: '#ccc',
    },
});

export default ProductScanner;