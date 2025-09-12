import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
    FlatList,
    ScrollView,
    RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ProductService } from '../services/productService';
import { Product, RootStackParamList } from '../types';

type ProductManagementScreenNavigationProp = StackNavigationProp<RootStackParamList, 'ProductManagement'>;

const ProductManagement: React.FC = () => {
    const navigation = useNavigation<ProductManagementScreenNavigationProp>();
    const [products, setProducts] = useState<Product[]>(ProductService.getAllProducts());
    const [refreshing, setRefreshing] = useState(false);

    const loadProducts = () => {
        setProducts(ProductService.getAllProducts());
    };

    const handleRefresh = () => {
        setRefreshing(true);
        loadProducts();
        setTimeout(() => setRefreshing(false), 1000);
    };

    const handleScanNew = () => {
        navigation.navigate('ProductScanner');
    };

    const handleEditProduct = (product: Product) => {
        navigation.navigate('ProductScanner', { existingProduct: product });
    };

    const handleDeleteProduct = (product: Product) => {
        Alert.alert(
            'Confirmar Eliminación',
            `¿Está seguro que desea eliminar el producto "${product.name}"?`,
            [
                {
                    text: 'Cancelar',
                    style: 'cancel',
                },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: () => {
                        const success = ProductService.deleteProduct(product.id);
                        if (success) {
                            Alert.alert('Éxito', 'Producto eliminado correctamente');
                            loadProducts();
                        } else {
                            Alert.alert('Error', 'No se pudo eliminar el producto');
                        }
                    },
                },
            ]
        );
    };

    const renderProductItem = ({ item }: { item: Product }) => (
        <View style={styles.productCard}>
            <View style={styles.productInfo}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productBarcode}>Código: {item.barcode}</Text>
                {item.description && (
                    <Text style={styles.productDescription} numberOfLines={2}>
                        {item.description}
                    </Text>
                )}
                {item.price && (
                    <Text style={styles.productPrice}>
                        ${item.price.toFixed(2)}
                    </Text>
                )}
            </View>
            <View style={styles.productActions}>
                <TouchableOpacity
                    style={[styles.actionButton, styles.editButton]}
                    onPress={() => handleEditProduct(item)}
                >
                    <Text style={styles.editButtonText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => handleDeleteProduct(item)}
                >
                    <Text style={styles.deleteButtonText}>Eliminar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderEmptyState = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No hay productos</Text>
            <Text style={styles.emptyDescription}>
                Agregue su primer producto escaneando un código de barras
            </Text>
            <TouchableOpacity
                style={styles.emptyButton}
                onPress={handleScanNew}
            >
                <Text style={styles.emptyButtonText}>Escanear Producto</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Gestión de Productos</Text>
                <TouchableOpacity style={styles.scanButton} onPress={handleScanNew}>
                    <Text style={styles.scanButtonText}>+ Escanear Nuevo</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={products}
                renderItem={renderProductItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.productsList}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        colors={['#007AFF']}
                    />
                }
                ListEmptyComponent={renderEmptyState}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        backgroundColor: '#fff',
        padding: 20,
        paddingTop: 60,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    scanButton: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        padding: 12,
        alignItems: 'center',
    },
    scanButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    productsList: {
        padding: 16,
        flexGrow: 1,
    },
    productCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    productInfo: {
        flex: 1,
        marginRight: 12,
    },
    productName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    productBarcode: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    productDescription: {
        fontSize: 14,
        color: '#888',
        marginBottom: 4,
    },
    productPrice: {
        fontSize: 16,
        fontWeight: '600',
        color: '#007AFF',
    },
    productActions: {
        justifyContent: 'center',
        gap: 8,
    },
    actionButton: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 6,
        alignItems: 'center',
        minWidth: 60,
    },
    editButton: {
        backgroundColor: '#e3f2fd',
    },
    editButtonText: {
        color: '#007AFF',
        fontSize: 14,
        fontWeight: '600',
    },
    deleteButton: {
        backgroundColor: '#ffebee',
    },
    deleteButtonText: {
        color: '#f44336',
        fontSize: 14,
        fontWeight: '600',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingTop: 80,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
        textAlign: 'center',
    },
    emptyDescription: {
        fontSize: 16,
        color: '#666',
        marginBottom: 30,
        textAlign: 'center',
        lineHeight: 24,
    },
    emptyButton: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
        paddingHorizontal: 30,
    },
    emptyButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default ProductManagement;