import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../src/types';

type CuilInputScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CuilInput'>;

const CuilInputScreen: React.FC = () => {
    const navigation = useNavigation<CuilInputScreenNavigationProp>();
    const [cuil, setCuil] = useState('');

    const handleContinue = () => {
        if (!cuil.trim()) {
            Alert.alert('Error', 'Please enter your CUIL');
            return;
        }

        // Basic CUIL validation (should be 11 digits)
        if (cuil.length !== 11 || !/^\d+$/.test(cuil)) {
            Alert.alert('Error', 'CUIL must be 11 digits');
            return;
        }

        navigation.navigate('CameraRegister', { cuil });
    };

    const handleBack = () => {
        navigation.goBack();
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.content}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                        <Text style={styles.backButtonText}>← Back</Text>
                    </TouchableOpacity>
                    <Text style={styles.title}>Enter CUIL</Text>
                </View>

                <View style={styles.form}>
                    <Text style={styles.label}>CUIL</Text>
                    <TextInput
                        style={styles.input}
                        value={cuil}
                        onChangeText={setCuil}
                        placeholder="Enter your 11-digit CUIL"
                        keyboardType="numeric"
                        maxLength={11}
                        autoFocus
                    />
                    <Text style={styles.helperText}>
                        Enter your 11-digit CUIL number
                    </Text>
                </View>

                <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
                    <Text style={styles.continueButtonText}>Continue</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 40,
    },
    backButton: {
        marginRight: 15,
    },
    backButtonText: {
        color: '#007AFF',
        fontSize: 16,
        fontWeight: '600',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    form: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 15,
        fontSize: 16,
        backgroundColor: '#f9f9f9',
    },
    helperText: {
        fontSize: 14,
        color: '#666',
        marginTop: 8,
    },
    continueButton: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
    },
    continueButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default CuilInputScreen;