import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
    const navigation = useNavigation<HomeScreenNavigationProp>();

    const handleRegister = () => {
        navigation.navigate('CuilInput');
    };

    const handleRecognize = () => {
        navigation.navigate('FacialRecognition');
    };

    const handleProductManagement = () => {
        navigation.navigate('ProductManagement');
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Facial Recognition App</Text>
                <Text style={styles.subtitle}>Choose an option to continue</Text>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
                        <Text style={styles.registerButtonText}>Register</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.loginButton} onPress={handleRecognize}>
                        <Text style={styles.loginButtonText}>Reconocer</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.productButton} onPress={handleProductManagement}>
                        <Text style={styles.productButtonText}>Gestión de Productos</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        padding: 20,
    },
    content: {
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 40,
        textAlign: 'center',
    },
    buttonContainer: {
        width: '100%',
        gap: 20,
    },
    registerButton: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
        width: '100%',
    },
    registerButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    loginButton: {
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
        width: '100%',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    loginButtonText: {
        color: '#333',
        fontSize: 16,
        fontWeight: '600',
    },
    productButton: {
        backgroundColor: '#4CAF50',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
        width: '100%',
    },
    productButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default HomeScreen;