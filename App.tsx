import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';

// Import screens
import {
  HomeScreen,
  CuilInputScreen,
  CameraRegisterScreen,
  FacialRecognitionScreen,
} from './app/screens';

// Navigation types
import { RootStackParamList } from './src/types';

// Create stack navigator
const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false, // We'll handle headers in individual screens
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="CuilInput" component={CuilInputScreen} />
        <Stack.Screen name="CameraRegister" component={CameraRegisterScreen} />
        <Stack.Screen name="FacialRecognition" component={FacialRecognitionScreen} />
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
