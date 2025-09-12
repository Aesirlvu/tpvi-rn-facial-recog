import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';

import {
  HomeScreen,
  CuilInputScreen,
  CameraRegisterScreen,
  FacialRecognitionScreen,
  ProductManagementScreen,
  ProductScannerScreen,
} from './src/screens';

import { RootStackParamList } from './src/types';

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="CuilInput" component={CuilInputScreen} />
        <Stack.Screen name="CameraRegister" component={CameraRegisterScreen} />
        <Stack.Screen name="FacialRecognition" component={FacialRecognitionScreen} />
        <Stack.Screen name="ProductManagement" component={ProductManagementScreen} />
        <Stack.Screen name="ProductScanner" component={ProductScannerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
